import { CheckSquare, RotateCcw, Scale, Square } from 'lucide-react';
import { AuditProjectDraft, DpiaStatus } from '../data/auditProjectTypes';
import {
  RISK_CRITERIA,
  VN_COMPLIANCE_CONTROLS,
  VN_LEGAL_REFERENCES,
  VN_RISK_TIER_META,
  computeRiskTier
} from '../data/vnComplianceData';

interface VnCompliancePanelProps {
  draft: AuditProjectDraft;
  isLocked: boolean;
  onUpdate: (patch: Partial<AuditProjectDraft>) => void;
  onJumpToOwasp: () => void;
}

export function VnCompliancePanel({
  draft,
  isLocked,
  onUpdate,
  onJumpToOwasp
}: VnCompliancePanelProps) {
  const tier = computeRiskTier(draft.riskAnswers);
  const tierMeta = VN_RISK_TIER_META[tier];

  const toggleRiskCriterion = (id: string) => {
    if (isLocked) return;
    const exists = draft.riskAnswers.includes(id);
    const next = exists
      ? draft.riskAnswers.filter((x) => x !== id)
      : [...draft.riskAnswers, id];
    onUpdate({ riskAnswers: next });
  };

  const toggleVnControl = (id: string) => {
    if (isLocked) return;
    const exists = draft.vnCheckedIds.includes(id);
    const next = exists
      ? draft.vnCheckedIds.filter((x) => x !== id)
      : [...draft.vnCheckedIds, id];
    onUpdate({ vnCheckedIds: next });
  };

  const mandatoryControls = VN_COMPLIANCE_CONTROLS.filter((c) => c.priority === 'Bắt buộc');
  const mandatoryDone = mandatoryControls.filter((c) => draft.vnCheckedIds.includes(c.id)).length;

  return (
    <div className="space-y-8">
      {/* Legal Framework Reference Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {VN_LEGAL_REFERENCES.map((ref) => (
          <div key={ref.code} className="bg-[#faf9f7] border border-stone-200 p-4 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-[#1e3a8a]">{ref.code}</p>
            <h4 className="font-serif text-sm font-semibold text-stone-900 leading-snug">
              {ref.name}
            </h4>
            <p className="text-[11px] text-stone-500">Hiệu lực: {ref.effective}</p>
            <p className="text-xs leading-relaxed text-stone-600">{ref.summary}</p>
          </div>
        ))}
      </div>

      {/* Step 1: AI Risk Classification Wizard + Live Tier Verdict */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-200">
            <h3 className="font-serif text-xl font-semibold text-stone-900 inline-flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#1e3a8a]" aria-hidden="true" />
              1. Phân loại rủi ro hệ thống AI (Luật 134/2025)
            </h3>
            {!isLocked && draft.riskAnswers.length > 0 && (
              <button
                type="button"
                onClick={() => onUpdate({ riskAnswers: [] })}
                className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-[#9a3412] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Xóa chọn
              </button>
            )}
          </div>
          <p className="text-xs text-stone-600">
            Chọn tất cả đặc điểm áp dụng cho hệ thống <strong>{draft.projectName || 'hiện tại'}</strong>.
          </p>

          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {RISK_CRITERIA.map((c) => {
              const checked = draft.riskAnswers.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => toggleRiskCriterion(c.id)}
                  className="w-full text-left py-3 px-2 flex items-start gap-3 hover:bg-stone-100/70 disabled:opacity-75 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {checked ? (
                    <CheckSquare
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        c.tier === 'prohibited' || c.tier === 'high'
                          ? 'text-[#9a3412]'
                          : 'text-[#1e3a8a]'
                      }`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Square className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs text-stone-500">
                      <span
                        className={`font-medium ${
                          c.tier === 'prohibited' || c.tier === 'high'
                            ? 'text-[#9a3412]'
                            : 'text-[#1e3a8a]'
                        }`}
                      >
                        {c.tier === 'prohibited'
                          ? 'Diện cấm'
                          : c.tier === 'high'
                            ? 'Rủi ro cao'
                            : 'Rủi ro giới hạn'}
                      </span>{' '}
                      · {c.legalRef}
                    </p>
                    <p className="text-sm font-semibold text-stone-900 leading-snug">{c.label}</p>
                    <p className="text-xs text-stone-600 leading-relaxed">{c.explanation}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Verdict & DPIA / TIA Dossier Flags */}
        <div className="lg:col-span-5 space-y-5">
          <div className={`p-5 border ${tierMeta.bgClass} ${tierMeta.borderClass} space-y-3`}>
            <p className="text-[11px] font-medium uppercase tracking-widest text-stone-500">
              Kết quả phân loại sơ bộ
            </p>
            <h4 className={`font-serif text-xl font-semibold ${tierMeta.colorClass}`}>
              {tierMeta.label}
            </h4>
            <p className="text-xs leading-relaxed text-stone-700">{tierMeta.summary}</p>
            <ul className="space-y-1.5 pt-2 border-t border-stone-200/80 text-xs text-stone-800 list-disc list-inside">
              {tierMeta.obligations.map((ob, i) => (
                <li key={i}>{ob}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-stone-200 p-5 space-y-4">
            <h4 className="font-serif text-lg font-semibold text-stone-900">
              Hồ sơ DPIA / TIA (BVDLCN 91/2025)
            </h4>

            <div className="space-y-2.5 text-xs">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={isLocked}
                  checked={draft.sensitivePdp}
                  onChange={() => onUpdate({ sensitivePdp: !draft.sensitivePdp })}
                  className="mt-0.5 accent-[#1e3a8a]"
                />
                <span>
                  <strong className="text-stone-900">Có xử lý dữ liệu cá nhân nhạy cảm</strong>
                  <span className="block text-stone-500 mt-0.5">
                    Sinh trắc học, tài khoản ngân hàng, sức khỏe, ảnh giấy tờ tùy thân, theo dõi hành vi.
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={isLocked}
                  checked={draft.crossBorderTransfer}
                  onChange={() => {
                    const next = !draft.crossBorderTransfer;
                    onUpdate({ crossBorderTransfer: next, tiaRequired: next });
                  }}
                  className="mt-0.5 accent-[#9a3412]"
                />
                <span>
                  <strong className="text-stone-900">Có chuyển dữ liệu cá nhân ra ngoài Việt Nam</strong>
                  <span className="block text-stone-500 mt-0.5">
                    Bao gồm gọi API LLM/Cloud đặt máy chủ ngoài lãnh thổ — bắt buộc hồ sơ TIA (nộp A05 trong 60 ngày).
                  </span>
                </span>
              </label>
            </div>

            <div className="pt-3 border-t border-stone-200 space-y-1.5">
              <label htmlFor="dpia-status-select" className="block text-xs font-semibold text-stone-800">
                Trạng thái hồ sơ DPIA hiện tại
              </label>
              <select
                id="dpia-status-select"
                disabled={isLocked}
                value={draft.dpiaStatus}
                onChange={(e) => onUpdate({ dpiaStatus: e.target.value as DpiaStatus })}
                className="w-full px-3 py-2 text-xs bg-[#faf9f7] border border-stone-300 text-stone-900 focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
              >
                <option value="not_started">Chưa lập hồ sơ</option>
                <option value="in_progress">Đang hoàn thiện / rà soát DPO</option>
                <option value="ready">Đã hoàn chỉnh / đã nộp A05</option>
              </select>
            </div>

            {(draft.crossBorderTransfer || draft.sensitivePdp) && (
              <p className="text-[11.5px] leading-relaxed text-[#9a3412] bg-[#faf6f3] border border-[#e7cfc4] p-3">
                Lưu ý NĐ 330/2026/NĐ-CP: vi phạm nghiêm trọng về chuyển dữ liệu xuyên biên giới
                có thể bị phạt tới 5% doanh thu năm. Bảo đảm ký DPA và ẩn danh hóa PII trước khi gọi API ngoài.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Step 2: 12-Item VN 2026 <-> OWASP Mapping Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              2. Bảng ánh xạ kiểm soát VN 2026 ↔ OWASP LLM &amp; Agentic
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Hoàn thành{' '}
              <strong className="font-mono tabular-nums text-[#1e3a8a]">
                {draft.vnCheckedIds.length}/{VN_COMPLIANCE_CONTROLS.length}
              </strong>{' '}
              hạng mục · Bắt buộc:{' '}
              <strong className="font-mono tabular-nums text-[#9a3412]">
                {mandatoryDone}/{mandatoryControls.length}
              </strong>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onJumpToOwasp}
              className="text-xs font-medium text-[#1e3a8a] hover:underline cursor-pointer"
            >
              Mở checklist OWASP (12) →
            </button>
            {!isLocked && draft.vnCheckedIds.length > 0 && (
              <button
                type="button"
                onClick={() => onUpdate({ vnCheckedIds: [] })}
                className="text-xs text-stone-500 hover:text-[#9a3412] cursor-pointer"
              >
                Đặt lại
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto border border-stone-200 bg-white">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f3f1ec] border-b border-stone-200 text-stone-600">
                <th className="py-3 px-3 font-semibold w-10">Đạt</th>
                <th className="py-3 px-3 font-semibold whitespace-nowrap">Mã &amp; Căn cứ</th>
                <th className="py-3 px-3 font-semibold min-w-[240px]">Yêu cầu tuân thủ &amp; bằng chứng</th>
                <th className="py-3 px-3 font-semibold whitespace-nowrap">Ánh xạ OWASP</th>
                <th className="py-3 px-3 font-semibold whitespace-nowrap">Ưu tiên</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {VN_COMPLIANCE_CONTROLS.map((item) => {
                const checked = draft.vnCheckedIds.includes(item.id);
                const linkedDone = item.linkedOwaspIds.filter((oid) =>
                  draft.owaspCheckedIds.includes(oid)
                ).length;
                const linkedTotal = item.linkedOwaspIds.length;
                return (
                  <tr
                    key={item.id}
                    className={checked ? 'bg-[#f4f6fb]/60' : 'hover:bg-stone-50'}
                  >
                    <td className="py-3.5 px-3 align-top">
                      <button
                        type="button"
                        disabled={isLocked}
                        onClick={() => toggleVnControl(item.id)}
                        aria-label={`Đánh dấu ${item.code}`}
                        className="cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-[#1e3a8a]" aria-hidden="true" />
                        ) : (
                          <Square className="w-4 h-4 text-stone-400" aria-hidden="true" />
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 px-3 align-top whitespace-nowrap">
                      <p className="font-mono font-semibold text-stone-900">{item.code}</p>
                      <p className="text-[11px] text-stone-500 mt-0.5">{item.legalRef}</p>
                    </td>
                    <td className="py-3.5 px-3 align-top space-y-1">
                      <p className="font-semibold text-stone-900 leading-snug">{item.title}</p>
                      <p className="text-stone-600 leading-relaxed">{item.requirement}</p>
                      <p className="text-[11px] text-stone-500">
                        <strong className="text-stone-700">Bằng chứng gợi ý:</strong>{' '}
                        {item.evidenceHint}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 align-top whitespace-nowrap">
                      <p className="font-mono text-[#1e3a8a] font-medium">
                        {item.owaspCodes.join(' · ')}
                      </p>
                      <p className="text-[11px] text-stone-500 mt-0.5 font-mono tabular-nums">
                        OWASP đạt: {linkedDone}/{linkedTotal}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 align-top whitespace-nowrap">
                      <span
                        className={`font-medium ${
                          item.priority === 'Bắt buộc' ? 'text-[#9a3412]' : 'text-stone-700'
                        }`}
                      >
                        {item.priority}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-[11.5px] leading-relaxed text-stone-500">
          Lưu ý pháp lý: bảng ánh xạ phục vụ rà soát kỹ thuật &amp; chuẩn bị hồ sơ tuân thủ nội
          bộ, không thay thế ý kiến tư vấn pháp lý chính thức hoặc chứng nhận đánh giá sự phù
          hợp từ cơ quan có thẩm quyền.
        </p>
      </div>
    </div>
  );
}
