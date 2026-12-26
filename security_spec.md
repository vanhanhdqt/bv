# Security Specification — Cloud Audit Workspaces

## 1. Data Invariants
1. **Default-Deny Catch-All:** Every unmatched Firestore path is denied read and write access.
2. **Owner-Only PII Isolation (`/users/{userId}`):** Only the verified owner (`request.auth.uid == userId`) can read, create, or update their own profile. Listing `/users` is denied.
3. **Owner-Only Multi-Project Isolation (`/auditProjects/{projectId}`):** Only the verified owner (`ownerId == request.auth.uid`) can `get`, `list`, `create`, `update`, or `delete` their own audit projects.
4. **Immutable Ownership & Timestamps:** `ownerId`, `uid`, and `createdAt` cannot change on update. `createdAt` and `updatedAt` must match `request.time`.
5. **Terminal State Locking:** Once an audit project reaches `status == 'completed'`, it cannot be modified (`update` denied) so finalized executive audit reports remain tamper-evident. Users clone a completed audit into a new version to re-audit.
6. **Strict Schema & Bounds:** Every string, array, map, and document ID is validated for type, allowed keys, and maximum length to prevent shadow fields and resource-exhaustion payloads.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated create** on `/auditProjects/p1` → `PERMISSION_DENIED`.
2. **Identity spoofing:** User A creates `/auditProjects/p1` with `ownerId: "userB"` → `PERMISSION_DENIED`.
3. **Cross-tenant read/list:** User A queries `/auditProjects` without `where('ownerId', '==', 'userA')` → `PERMISSION_DENIED`.
4. **Cross-tenant update/delete:** User A modifies or deletes User B's `/auditProjects/pB` → `PERMISSION_DENIED`.
5. **Shadow field injection:** User A creates or updates with extra field `isApproved: true` → `PERMISSION_DENIED`.
6. **Unverified email write:** User A with `email_verified: false` attempts `create`/`update` → `PERMISSION_DENIED`.
7. **ID poisoning:** Create with 200-char or invalid-char `projectId` (`"bad$id!!"`) → `PERMISSION_DENIED`.
8. **Value poisoning:** Update `projectName` with a 500-char string or non-string boolean → `PERMISSION_DENIED`.
9. **Array overflow:** Update `vnCheckedIds` with 50 items or first element as number → `PERMISSION_DENIED`.
10. **Immutable field tampering:** Update `ownerId` or `createdAt` on an existing project → `PERMISSION_DENIED`.
11. **Terminal state bypass:** Update a project whose existing `status == 'completed'` back to `'draft'` → `PERMISSION_DENIED`.
12. **PII leak on `/users`:** User A attempts `get /users/userB` or `list /users` → `PERMISSION_DENIED`.

## 3. Verification Note
Rules are validated statically via `@firebase/eslint-plugin-security-rules` and audited against every invariant above before deployment via `DeployRules`.
