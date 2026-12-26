import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import {
  AuditProjectDraft,
  AuditProjectRecord,
  BLUEPRINT_LIMITS,
  clampStr,
  getEffectiveRiskTier,
  sanitizeIdList
} from '../data/auditProjectTypes';
import { OperationType, auth, db, handleFirestoreError } from './firebase';

const PROJECTS_COLLECTION = 'auditProjects';

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  return Date.now();
}

function makeProjectId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `aud_${Date.now().toString(36)}_${rand}`;
}

function buildSanitizedFields(draft: AuditProjectDraft) {
  const projectName = clampStr(draft.projectName.trim() || 'Hệ thống AI chưa đặt tên', BLUEPRINT_LIMITS.projectName);
  return {
    projectName,
    clientOrg: clampStr(draft.clientOrg.trim(), BLUEPRINT_LIMITS.clientOrg),
    modelName: clampStr(draft.modelName.trim(), BLUEPRINT_LIMITS.modelName),
    systemPurpose: clampStr(draft.systemPurpose.trim(), BLUEPRINT_LIMITS.systemPurpose),
    auditorName: clampStr(draft.auditorName.trim(), BLUEPRINT_LIMITS.auditorName),
    versionTag: clampStr(draft.versionTag.trim() || 'v1.0', BLUEPRINT_LIMITS.versionTag),
    status: draft.status === 'completed' ? 'in_review' : draft.status,
    riskTier: getEffectiveRiskTier(draft),
    riskAnswers: sanitizeIdList(draft.riskAnswers, BLUEPRINT_LIMITS.riskAnswersMax),
    owaspCheckedIds: sanitizeIdList(draft.owaspCheckedIds, BLUEPRINT_LIMITS.owaspCheckedMax),
    vnCheckedIds: sanitizeIdList(draft.vnCheckedIds, BLUEPRINT_LIMITS.vnCheckedMax),
    dpiaStatus: draft.dpiaStatus,
    tiaRequired: Boolean(draft.tiaRequired || draft.crossBorderTransfer),
    crossBorderTransfer: Boolean(draft.crossBorderTransfer),
    sensitivePdp: Boolean(draft.sensitivePdp),
    policyName: clampStr(draft.policyName.trim() || 'ai-agent-policy', BLUEPRINT_LIMITS.policyName),
    policyFlags: {
      read_files: Boolean(draft.policyFlags.read_files),
      write_code_sandbox: Boolean(draft.policyFlags.write_code_sandbox),
      run_tests: Boolean(draft.policyFlags.run_tests),
      network_egress: Boolean(draft.policyFlags.network_egress),
      send_external_msg: Boolean(draft.policyFlags.send_external_msg),
      modify_evals: Boolean(draft.policyFlags.modify_evals)
    },
    executiveNotes: clampStr(draft.executiveNotes.trim(), BLUEPRINT_LIMITS.executiveNotes)
  };
}

export async function listMyAuditProjects(ownerId: string): Promise<AuditProjectRecord[]> {
  try {
    const q = query(
      collection(db, PROJECTS_COLLECTION),
      where('ownerId', '==', ownerId),
      orderBy('updatedAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId ?? ownerId),
        projectName: String(data.projectName ?? 'Hệ thống AI'),
        clientOrg: String(data.clientOrg ?? ''),
        modelName: String(data.modelName ?? ''),
        systemPurpose: String(data.systemPurpose ?? ''),
        auditorName: String(data.auditorName ?? ''),
        versionTag: String(data.versionTag ?? 'v1.0'),
        status: (data.status as AuditProjectRecord['status']) ?? 'draft',
        riskTier: (data.riskTier as AuditProjectRecord['riskTier']) ?? 'low',
        riskAnswers: Array.isArray(data.riskAnswers) ? (data.riskAnswers as string[]) : [],
        owaspCheckedIds: Array.isArray(data.owaspCheckedIds) ? (data.owaspCheckedIds as string[]) : [],
        vnCheckedIds: Array.isArray(data.vnCheckedIds) ? (data.vnCheckedIds as string[]) : [],
        dpiaStatus: (data.dpiaStatus as AuditProjectRecord['dpiaStatus']) ?? 'not_started',
        tiaRequired: Boolean(data.tiaRequired),
        crossBorderTransfer: Boolean(data.crossBorderTransfer),
        sensitivePdp: Boolean(data.sensitivePdp),
        policyName: String(data.policyName ?? 'ai-agent-policy'),
        policyFlags: {
          read_files: Boolean(data.policyFlags?.read_files),
          write_code_sandbox: Boolean(data.policyFlags?.write_code_sandbox),
          run_tests: Boolean(data.policyFlags?.run_tests),
          network_egress: Boolean(data.policyFlags?.network_egress),
          send_external_msg: Boolean(data.policyFlags?.send_external_msg),
          modify_evals: Boolean(data.policyFlags?.modify_evals)
        },
        executiveNotes: String(data.executiveNotes ?? ''),
        createdAtMs: toMillis(data.createdAt),
        updatedAtMs: toMillis(data.updatedAt)
      };
    });
  } catch (error) {
    // Fallback query without orderBy in case composite index is still building
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.toLowerCase().includes('index')) {
      try {
        const qFallback = query(
          collection(db, PROJECTS_COLLECTION),
          where('ownerId', '==', ownerId),
          limit(50)
        );
        const snap = await getDocs(qFallback);
        const rows = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: String(data.ownerId ?? ownerId),
            projectName: String(data.projectName ?? 'Hệ thống AI'),
            clientOrg: String(data.clientOrg ?? ''),
            modelName: String(data.modelName ?? ''),
            systemPurpose: String(data.systemPurpose ?? ''),
            auditorName: String(data.auditorName ?? ''),
            versionTag: String(data.versionTag ?? 'v1.0'),
            status: (data.status as AuditProjectRecord['status']) ?? 'draft',
            riskTier: (data.riskTier as AuditProjectRecord['riskTier']) ?? 'low',
            riskAnswers: Array.isArray(data.riskAnswers) ? (data.riskAnswers as string[]) : [],
            owaspCheckedIds: Array.isArray(data.owaspCheckedIds) ? (data.owaspCheckedIds as string[]) : [],
            vnCheckedIds: Array.isArray(data.vnCheckedIds) ? (data.vnCheckedIds as string[]) : [],
            dpiaStatus: (data.dpiaStatus as AuditProjectRecord['dpiaStatus']) ?? 'not_started',
            tiaRequired: Boolean(data.tiaRequired),
            crossBorderTransfer: Boolean(data.crossBorderTransfer),
            sensitivePdp: Boolean(data.sensitivePdp),
            policyName: String(data.policyName ?? 'ai-agent-policy'),
            policyFlags: {
              read_files: Boolean(data.policyFlags?.read_files),
              write_code_sandbox: Boolean(data.policyFlags?.write_code_sandbox),
              run_tests: Boolean(data.policyFlags?.run_tests),
              network_egress: Boolean(data.policyFlags?.network_egress),
              send_external_msg: Boolean(data.policyFlags?.send_external_msg),
              modify_evals: Boolean(data.policyFlags?.modify_evals)
            },
            executiveNotes: String(data.executiveNotes ?? ''),
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt)
          };
        });
        return rows.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
      } catch (innerError) {
        handleFirestoreError(innerError, OperationType.LIST, PROJECTS_COLLECTION);
      }
    }
    handleFirestoreError(error, OperationType.LIST, PROJECTS_COLLECTION);
  }
}

export async function createAuditProject(draft: AuditProjectDraft): Promise<AuditProjectRecord> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Chưa đăng nhập.');
  const id = makeProjectId();
  const path = `${PROJECTS_COLLECTION}/${id}`;
  const fields = buildSanitizedFields(draft);
  try {
    await setDoc(doc(db, PROJECTS_COLLECTION, id), {
      ownerId: uid,
      ...fields,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    const now = Date.now();
    return {
      id,
      ownerId: uid,
      ...fields,
      createdAtMs: now,
      updatedAtMs: now
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveAuditProjectChanges(
  projectId: string,
  draft: AuditProjectDraft
): Promise<void> {
  const path = `${PROJECTS_COLLECTION}/${projectId}`;
  const fields = buildSanitizedFields(draft);
  try {
    await updateDoc(doc(db, PROJECTS_COLLECTION, projectId), {
      ...fields,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function finalizeAuditProject(
  projectId: string,
  auditorName: string,
  executiveNotes: string
): Promise<void> {
  const path = `${PROJECTS_COLLECTION}/${projectId}`;
  try {
    await updateDoc(doc(db, PROJECTS_COLLECTION, projectId), {
      status: 'completed',
      auditorName: clampStr(auditorName.trim(), BLUEPRINT_LIMITS.auditorName),
      executiveNotes: clampStr(executiveNotes.trim(), BLUEPRINT_LIMITS.executiveNotes),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAuditProject(projectId: string): Promise<void> {
  const path = `${PROJECTS_COLLECTION}/${projectId}`;
  try {
    await deleteDoc(doc(db, PROJECTS_COLLECTION, projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
