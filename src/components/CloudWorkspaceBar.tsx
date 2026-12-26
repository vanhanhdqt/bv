import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Cloud,
  Copy,
  Lock,
  LogIn,
  LogOut,
  Plus,
  Printer,
  Save,
  Trash2
} from 'lucide-react';
import {
  AuditProjectDraft,
  AuditProjectRecord,
  BLUEPRINT_LIMITS,
  getEffectiveRiskTier
} from '../data/auditProjectTypes';
import { VN_RISK_TIER_META } from '../data/vnComplianceData';
import { useFirebaseAuth } from './FirebaseProvider';

interface CloudWorkspaceBarProps {
  draft: AuditProjectDraft;
  projects: AuditProjectRecord[];
  activeProjectId: string | null;
  hasUnsavedChanges: boolean;
  isBusy: boolean;
  isLocked: boolean;
  notice: string;
  errorMsg: string;
  onUpdateDraft: (patch: Partial<AuditProjectDraft>) => void;
  onSelectProject: (project: AuditProjectRecord) => void;
  onNewProject: () => void;
  onDuplicateProject: () => void;
  onSaveProject: () => void;
  onFinalizeProject: () => void;
  onDeleteProject: (id: string) => void;
  onOpenReport: () => void;
}

const STATUS_BADGE: Record<AuditProjectDraft['status'], string> = {
  draft: 'Bản nháp',
  in_review: 'Đang rà soát',
  completed: 'Đã khóa'
};

export function CloudWorkspaceBar({
  draft,
  projects,
  activeProjectId,
  hasUnsavedChanges,
  isBusy,
  isLocked,
  notice,
  errorMsg,
  onUpdateDraft,
  onSelectProject,
  onNewProject,
  onDuplicateProject,
  onSaveProject,
  onFinalizeProject,
  onDeleteProject,
  onOpenReport
}: CloudWorkspaceBarProps) {
  const { user, authReady, authBusy, authError, signInWithGoogle, signOutAccount } =
    useFirebaseAuth();
  const [metaOpen, setMetaOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmFinalize, setConfirmFinalize] = useState(false);

  const tier = getEffectiveRiskTier(draft);
  const tierMeta = VN_RISK_TIER_META[tier];

  return (
    <div className="bg-white border border-stone-200 divide-y divide-stone-200">
      {/* Row 1: Auth + Project Picker + Primary Actions */}
      <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          {!user ? (
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              Đăng nhập Google lưu Cloud
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-stone-700">
                <Cloud className="w-3.5 h-3.5 text-[#1e3a8a]" aria-hidden="true" />
                <span className="font-medium truncate max-w-[180px]" title={user.email ?? ''}>
                  {user.email}
                </span>
              </span>
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signOutAccount()}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-stone-500 hover:text-stone-900 border border-stone-200 cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3 h-3" aria-hidden="true" />
                Thoát
              </button>
            </div>
          )}

          {user && (
            <div className="flex items-center gap-2">
              <select
                aria-label="Chọn dự án kiểm toán"
                value={activeProjectId ?? '__new__'}
                onChange={(e) => {
                  const val = e.target.value;
                  setConfirmDelete(false);
                  setConfirmFinalize(false);
                  if (val === '__new__') {
                    onNewProject();
                    return;
                  }
                  const found = projects.find((p) => p.id === val);
                  if (found) onSelectProject(found);
                }}
                className="px-2.5 py-1.5 text-xs bg-[#faf9f7] border border-stone-300 text-stone-900 max-w-[230px] focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
              >
                <option value="__new__">+ Dự án chưa lưu ({draft.projectName.slice(0, 28)})</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.projectName} · {p.versionTag} ({STATUS_BADGE[p.status]})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  setConfirmDelete(false);
                  setConfirmFinalize(false);
                  onNewProject();
                }}
                title="Tạo dự án kiểm toán mới"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-stone-300 bg-white text-stone-700 hover:border-stone-600 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Mới
              </button>
            </div>
          )}

          <span className={`text-xs font-medium ${tierMeta.colorClass}`}>
            {tierMeta.shortLabel}
          </span>
          <span className="text-xs text-stone-500">
            · {STATUS_BADGE[draft.status]}
            {hasUnsavedChanges && user && !isLocked ? ' · Chưa lưu' : ''}
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {user && !isLocked && (
            <button
              type="button"
              disabled={isBusy || (Boolean(activeProjectId) && !hasUnsavedChanges)}
              onClick={onSaveProject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              {activeProjectId ? 'Lưu cập nhật' : 'Lưu lên Cloud'}
            </button>
          )}

          {user && activeProjectId && !isLocked && !confirmFinalize && (
            <button
              type="button"
              disabled={isBusy || hasUnsavedChanges}
              onClick={() => setConfirmFinalize(true)}
              title={hasUnsavedChanges ? 'Hãy lưu thay đổi trước khi khóa hồ sơ' : 'Khóa báo cáo chính thức'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs border border-stone-300 bg-white text-stone-700 hover:border-[#9a3412] hover:text-[#9a3412] disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Khóa &amp; hoàn tất
            </button>
          )}

          {user && activeProjectId && isLocked && (
            <button
              type="button"
              disabled={isBusy}
              onClick={onDuplicateProject}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs border border-[#1e3a8a] text-[#1e3a8a] bg-[#f4f6fb] hover:bg-[#e7ecf6] cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              Nhân bản bản mới
            </button>
          )}

          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Xuất PDF / In
          </button>

          <button
            type="button"
            onClick={() => setMetaOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-stone-300 bg-white text-stone-700 hover:border-stone-600 cursor-pointer whitespace-nowrap"
          >
            Hồ sơ
            {metaOpen ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Inline confirmation banners */}
      {confirmFinalize && (
        <div className="px-4 py-3 bg-[#faf6f3] flex flex-wrap items-center justify-between gap-3 text-xs">
          <p className="text-[#9a3412]">
            Sau khi <strong>khóa &amp; hoàn tất</strong>, hồ sơ này sẽ không thể chỉnh sửa để
            đảm bảo tính toàn vẹn của báo cáo (bạn vẫn có thể nhân bản sang phiên bản mới).
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setConfirmFinalize(false);
                onFinalizeProject();
              }}
              className="px-3 py-1 bg-[#9a3412] text-white font-medium cursor-pointer"
            >
              Xác nhận khóa
            </button>
            <button
              type="button"
              onClick={() => setConfirmFinalize(false)}
              className="px-2.5 py-1 border border-stone-300 bg-white text-stone-700 cursor-pointer"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      {(notice || errorMsg || authError) && (
        <div
          className={`px-4 py-2 text-xs ${
            errorMsg || authError
              ? 'bg-[#faf6f3] text-[#9a3412]'
              : 'bg-[#f4f6fb] text-[#1e3a8a]'
          }`}
        >
          {errorMsg || authError || notice}
        </div>
      )}

      {/* Row 2: Collapsible Project Metadata Editor */}
      {metaOpen && (
        <div className="p-4 bg-[#faf9f7] space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label htmlFor="audit-proj-name" className="block font-medium text-stone-600 mb-1">
                Tên hệ thống AI
              </label>
              <input
                id="audit-proj-name"
                type="text"
                maxLength={BLUEPRINT_LIMITS.projectName}
                disabled={isLocked}
                value={draft.projectName}
                onChange={(e) => onUpdateDraft({ projectName: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
              />
            </div>
            <div>
              <label htmlFor="audit-client-org" className="block font-medium text-stone-600 mb-1">
                Tổ chức / Khách hàng
              </label>
              <input
                id="audit-client-org"
                type="text"
                maxLength={BLUEPRINT_LIMITS.clientOrg}
                disabled={isLocked}
                value={draft.clientOrg}
                onChange={(e) => onUpdateDraft({ clientOrg: e.target.value })}
                placeholder="VD: Công ty ABC"
                className="w-full px-3 py-2 bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
              />
            </div>
            <div>
              <label htmlFor="audit-model-ver" className="block font-medium text-stone-600 mb-1">
                Mô hình / Phiên bản kiểm toán
              </label>
              <div className="grid grid-cols-3 gap-2">
                <input
                  id="audit-model-ver"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.modelName}
                  disabled={isLocked}
                  value={draft.modelName}
                  onChange={(e) => onUpdateDraft({ modelName: e.target.value })}
                  placeholder="VD: LLM v2"
                  className="col-span-2 px-3 py-2 bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
                />
                <input
                  type="text"
                  aria-label="Phiên bản hồ sơ"
                  maxLength={BLUEPRINT_LIMITS.versionTag}
                  disabled={isLocked}
                  value={draft.versionTag}
                  onChange={(e) => onUpdateDraft({ versionTag: e.target.value })}
                  placeholder="v1.0"
                  className="px-2.5 py-2 font-mono bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label htmlFor="audit-auditor-name" className="block font-medium text-stone-600 mb-1">
                Kiểm toán viên phụ trách
              </label>
              <input
                id="audit-auditor-name"
                type="text"
                maxLength={BLUEPRINT_LIMITS.auditorName}
                disabled={isLocked}
                value={draft.auditorName}
                onChange={(e) => onUpdateDraft({ auditorName: e.target.value })}
                placeholder="Họ tên hiển thị ở chữ ký báo cáo"
                className="w-full px-3 py-2 bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="audit-purpose" className="block font-medium text-stone-600 mb-1">
                Mục đích sử dụng hệ thống AI
              </label>
              <input
                id="audit-purpose"
                type="text"
                maxLength={BLUEPRINT_LIMITS.systemPurpose}
                disabled={isLocked}
                value={draft.systemPurpose}
                onChange={(e) => onUpdateDraft({ systemPurpose: e.target.value })}
                placeholder="VD: Trợ lý hỗ trợ CSKH tra cứu hợp đồng nội bộ, không tự phê duyệt hoàn tiền..."
                className="w-full px-3 py-2 bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-xs">
            <div className="flex-1">
              <label htmlFor="audit-exec-notes" className="block font-medium text-stone-600 mb-1">
                Nhận định &amp; ghi chú điều hành (đưa vào báo cáo PDF)
              </label>
              <textarea
                id="audit-exec-notes"
                rows={2}
                maxLength={BLUEPRINT_LIMITS.executiveNotes}
                disabled={isLocked}
                value={draft.executiveNotes}
                onChange={(e) => onUpdateDraft({ executiveNotes: e.target.value })}
                placeholder="Tóm tắt phát hiện chính, giới hạn phạm vi hoặc kế hoạch khắc phục 30 ngày..."
                className="w-full px-3 py-2 bg-white border border-stone-300 text-stone-900 disabled:bg-stone-100"
              />
            </div>

            {user && activeProjectId && (
              <div className="shrink-0">
                {!confirmDelete ? (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-stone-500 hover:text-[#9a3412] border border-stone-200 bg-white cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Xóa dự án này
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDelete(false);
                        onDeleteProject(activeProjectId);
                      }}
                      className="px-3 py-2 bg-[#9a3412] text-white font-medium cursor-pointer"
                    >
                      Xóa vĩnh viễn
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2.5 py-2 border border-stone-300 bg-white text-stone-700 cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
