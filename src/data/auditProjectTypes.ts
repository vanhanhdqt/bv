import { RiskTier, computeRiskTier } from './vnComplianceData';

export type AuditStatus = 'draft' | 'in_review' | 'completed';
export type DpiaStatus = 'not_started' | 'in_progress' | 'ready';

export interface PolicyFlags {
  read_files: boolean;
  write_code_sandbox: boolean;
  run_tests: boolean;
  network_egress: boolean;
  send_external_msg: boolean;
  modify_evals: boolean;
}

export interface AuditProjectDraft {
  id: string | null;
  projectName: string;
  clientOrg: string;
  modelName: string;
  systemPurpose: string;
  auditorName: string;
  versionTag: string;
  status: AuditStatus;
  riskAnswers: string[];
  owaspCheckedIds: string[];
  vnCheckedIds: string[];
  dpiaStatus: DpiaStatus;
  tiaRequired: boolean;
  crossBorderTransfer: boolean;
  sensitivePdp: boolean;
  policyName: string;
  policyFlags: PolicyFlags;
  executiveNotes: string;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface AuditProjectRecord extends AuditProjectDraft {
  id: string;
  ownerId: string;
  riskTier: RiskTier;
  createdAtMs: number;
  updatedAtMs: number;
}

/**
 * Exact limits mirrored from firebase-blueprint.json (Validation Synchronicity)
 */
export const BLUEPRINT_LIMITS = {
  projectName: 160,
  clientOrg: 160,
  modelName: 120,
  systemPurpose: 600,
  auditorName: 120,
  versionTag: 40,
  policyName: 100,
  executiveNotes: 2000,
  riskAnswersMax: 20,
  owaspCheckedMax: 20,
  vnCheckedMax: 30,
  displayName: 120,
  email: 200,
  organization: 160
} as const;

export const DEFAULT_POLICY_FLAGS: PolicyFlags = {
  read_files: true,
  write_code_sandbox: true,
  run_tests: true,
  network_egress: false,
  send_external_msg: false,
  modify_evals: false
};

export function createEmptyAuditDraft(auditorName = ''): AuditProjectDraft {
  return {
    id: null,
    projectName: 'Hệ thống AI mới',
    clientOrg: '',
    modelName: '',
    systemPurpose: '',
    auditorName,
    versionTag: 'v1.0',
    status: 'draft',
    riskAnswers: [],
    owaspCheckedIds: [],
    vnCheckedIds: [],
    dpiaStatus: 'not_started',
    tiaRequired: false,
    crossBorderTransfer: false,
    sensitivePdp: false,
    policyName: 'coding-agent-sandbox',
    policyFlags: { ...DEFAULT_POLICY_FLAGS },
    executiveNotes: ''
  };
}

export function clampStr(val: string, maxLen: number): string {
  return val.slice(0, maxLen);
}

export function sanitizeIdList(arr: string[], maxLen: number): string[] {
  const unique = Array.from(new Set(arr.filter((x) => typeof x === 'string' && x.length > 0 && x.length <= 64)));
  return unique.slice(0, maxLen);
}

export function draftFingerprint(d: AuditProjectDraft): string {
  return JSON.stringify({
    projectName: d.projectName.trim(),
    clientOrg: d.clientOrg.trim(),
    modelName: d.modelName.trim(),
    systemPurpose: d.systemPurpose.trim(),
    auditorName: d.auditorName.trim(),
    versionTag: d.versionTag.trim(),
    status: d.status,
    riskAnswers: [...d.riskAnswers].sort(),
    owaspCheckedIds: [...d.owaspCheckedIds].sort(),
    vnCheckedIds: [...d.vnCheckedIds].sort(),
    dpiaStatus: d.dpiaStatus,
    tiaRequired: d.tiaRequired,
    crossBorderTransfer: d.crossBorderTransfer,
    sensitivePdp: d.sensitivePdp,
    policyName: d.policyName.trim(),
    policyFlags: d.policyFlags,
    executiveNotes: d.executiveNotes.trim()
  });
}

export function getEffectiveRiskTier(d: AuditProjectDraft): RiskTier {
  return computeRiskTier(d.riskAnswers);
}
