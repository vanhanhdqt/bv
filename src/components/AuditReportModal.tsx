import { FileDown, Printer, X } from 'lucide-react';
import { AuditProjectDraft, getEffectiveRiskTier } from '../data/auditProjectTypes';
import {
  OWASP_CONTROL_SHORT,
  VN_COMPLIANCE_CONTROLS,
  VN_RISK_TIER_META
} from '../data/vnComplianceData';

interface AuditReportModalProps {
  draft: AuditProjectDraft;
  onClose: () => void;
}

const STATUS_LABELS: Record<AuditProjectDraft['status'], string> = {
  draft: 'Bản nháp',
  in_review: 'Đang rà soát',
  completed: 'Đã khóa & hoàn tất'
};

const DPIA_LABELS: Record<AuditProjectDraft['dpiaStatus'], string> = {
  not_started: 'Chưa lập hồ sơ',
  in_progress: 'Đang hoàn thiện',
  ready: 'Đã hoàn chỉnh / đã nộp A05'
};

export function AuditReportModal({ draft, onClose }: AuditReportModalProps) {
  const tier = getEffectiveRiskTier(draft);
  const tierMeta = VN_RISK_TIER_META[tier];
  const dateStr = new Date().toLocaleDateString('vi-VN');

  const owaspTotal = Object.keys(OWASP_CONTROL_SHORT).length;
  const owaspDone = draft.owaspCheckedIds.length;
  const vnTotal = VN_COMPLIANCE_CONTROLS.length;
  const vnDone = draft.vnCheckedIds.length;

  const missingMandatory = VN_COMPLIANCE_CONTROLS.filter(
    (c) => c.priority === 'Bắt buộc' && !draft.vnCheckedIds.includes(c.id)
  );
  const missingOther = VN_COMPLIANCE_CONTROLS.filter(
    (c) => c.priority !== 'Bắt buộc' && !draft.vnCheckedIds.includes(c.id)
  );

  const exportMarkdown = () => {
    const lines: string[] = [
      `# BÁO CÁO KIỂM TOÁN BẢO MẬT & TUÂN THỦ AI (OWASP & LUẬT AI VN 2026)`,
      '',
      `**Tên hệ thống:** ${draft.projectName || '(Chưa đặt tên)'}  `,
      `**Tổ chức / Khách hàng:** ${draft.clientOrg || '(Chưa ghi)'}  `,
      `**Mô hình / Phiên bản:** ${draft.modelName || '(Chưa ghi)'} · ${draft.versionTag || 'v1.0'}  `,
      `**Trạng thái hồ sơ:** ${STATUS_LABELS[draft.status]}  `,
      `**Ngày xuất báo cáo:** ${dateStr}  `,
      `**Kiểm toán viên:** ${draft.auditorName || '(Chưa ghi)'}  `,
      `**Phân loại rủi ro (Luật 134/2025):** ${tierMeta.label}  `,
      `**DPIA:** ${DPIA_LABELS[draft.dpiaStatus]} | **Chuyển dữ liệu xuyên biên giới:** ${draft.crossBorderTransfer ? 'Có (Bắt buộc TIA)' : 'Không'} | **DLCN nhạy cảm:** ${draft.sensitivePdp ? 'Có' : 'Không'}  `,
      '',
      `**Tiến độ tổng quan:** OWASP ${owaspDone}/${owaspTotal} · Tuân thủ VN 2026 ${vnDone}/${vnTotal}`,
      ''
    ];
    if (draft.systemPurpose.trim()) {
      lines.push(`## Mục đích hệ thống`, '', draft.systemPurpose.trim(), '');
    }
    if (draft.executiveNotes.trim()) {
      lines.push(`## Nhận định & ghi chú điều hành`, '', draft.executiveNotes.trim(), '');
    }
    lines.push(
      '## Bảng đối chiếu tuân thủ VN 2026 & OWASP',
      '',
      '| Mã | Căn cứ | Yêu cầu | Ánh xạ OWASP | Trạng thái |',
      '|---|---|---|---|---|'
    );
    VN_COMPLIANCE_CONTROLS.forEach((c) => {
      const done = draft.vnCheckedIds.includes(c.id);
      lines.push(`| ${c.code} | ${c.legalRef} | ${c.title} | ${c.owaspCodes.join(', ')} | ${done ? 'Đạt' : 'Chưa đạt'} |`);
    });
    lines.push(
      '',
      '## Danh mục 12 kiểm soát kỹ thuật OWASP',
      '',
      '| Lớp | Mã | Hạng mục | Trạng thái |',
      '|---|---|---|---|'
    );
    Object.entries(OWASP_CONTROL_SHORT).forEach(([id, meta]) => {
      const done = draft.owaspCheckedIds.includes(id);
      lines.push(`| ${meta.layer} | ${meta.code} | ${meta.title} | ${done ? 'Đạt' : 'Chưa đạt'} |`);
    });
    lines.push(
      '',
      '---',
      '*Tuyên bố phạm vi: Báo cáo phục vụ đánh giá phòng thủ và kiểm toán nội bộ; không thay thế chứng nhận pháp lý hay dịch vụ pentest độc lập.*'
    );

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bao_cao_kiem_toan_AI_${(draft.projectName || 'he_thong').toLowerCase().replace(/[^a-z0-9]+/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activePolicyList = Object.entries(draft.policyFlags)
    .filter(([, enabled]) => enabled)
    .map(([k]) => k);

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-[2px] overflow-y-auto p-4 md:p-8 print-report-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-report-title"
    >
      {/* Floating Toolbar (hidden on print) */}
      <div className="max-w-[900px] mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 bg-[#171715] text-stone-100 px-5 py-3 print:hidden">
        <p className="text-xs font-medium">
          Xem trước báo cáo in / xuất PDF (khổ A4 chuẩn)
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-stone-600 text-stone-100 hover:bg-stone-800 cursor-pointer whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            Tải .md
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            In / Lưu PDF
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng xem trước báo cáo"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-stone-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            Đóng
          </button>
        </div>
      </div>

      {/* Printable A4 Executive Report Document */}
      <article className="max-w-[900px] mx-auto bg-white border border-stone-300 shadow-sm p-8 md:p-12 text-stone-900 space-y-8 print-report-sheet">
        {/* Letterhead */}
        <header className="border-b-2 border-stone-900 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#1e3a8a]">
              Báo cáo kiểm toán an ninh &amp; tuân thủ AI
            </p>
            <h1
              id="audit-report-title"
              className="font-serif text-2xl md:text-3xl font-semibold text-stone-900 leading-tight"
            >
              {draft.projectName || 'Hệ thống AI chưa đặt tên'}
            </h1>
            <p className="text-xs text-stone-600">
              {draft.clientOrg ? `Đơn vị: ${draft.clientOrg} · ` : ''}
              Phiên bản hồ sơ: <span className="font-mono">{draft.versionTag || 'v1.0'}</span> ·{' '}
              Trạng thái: <strong>{STATUS_LABELS[draft.status]}</strong>
            </p>
          </div>
          <div className="text-left sm:text-right text-xs text-stone-600 space-y-0.5 shrink-0">
            <p>Ngày lập: <strong className="font-mono">{dateStr}</strong></p>
            <p>Mô hình: <strong>{draft.modelName || 'Chưa khai báo'}</strong></p>
            <p>Kiểm toán viên: <strong>{draft.auditorName || 'Chưa khai báo'}</strong></p>
          </div>
        </header>

        {/* Executive Summary Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-5 pb-6 border-b border-stone-200 text-xs">
          <div>
            <p className="text-stone-500 mb-1">Phân loại rủi ro AI</p>
            <p className={`font-serif text-base font-semibold ${tierMeta.colorClass}`}>
              {tierMeta.shortLabel}
            </p>
          </div>
          <div>
            <p className="text-stone-500 mb-1">Kiểm soát OWASP</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-stone-900">
              {owaspDone}/{owaspTotal}
            </p>
          </div>
          <div>
            <p className="text-stone-500 mb-1">Tuân thủ VN 2026</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#1e3a8a]">
              {vnDone}/{vnTotal}
            </p>
          </div>
          <div>
            <p className="text-stone-500 mb-1">Hồ sơ DPIA / TIA</p>
            <p className="font-semibold text-stone-900">
              {DPIA_LABELS[draft.dpiaStatus]}
              {draft.crossBorderTransfer ? ' · Cần TIA' : ''}
            </p>
          </div>
        </section>

        {/* Scope & Risk Assessment */}
        <section className="space-y-4">
          <h2 className="font-serif text-lg font-semibold text-stone-900">
            I. Phạm vi đánh giá &amp; Phân loại rủi ro (Luật AI 134/2025)
          </h2>
          {draft.systemPurpose.trim() && (
            <p className="text-xs leading-relaxed text-stone-700">
              <strong>Mục đích hệ thống:</strong> {draft.systemPurpose.trim()}
            </p>
          )}
          <div className={`p-4 border ${tierMeta.bgClass} ${tierMeta.borderClass} text-xs space-y-2`}>
            <p className={`font-semibold ${tierMeta.colorClass}`}>{tierMeta.label}</p>
            <p className="text-stone-700 leading-relaxed">{tierMeta.summary}</p>
            <p className="text-stone-600">
              <strong>Dữ liệu cá nhân nhạy cảm:</strong> {draft.sensitivePdp ? 'Có' : 'Không'} ·{' '}
              <strong>Chuyển dữ liệu xuyên biên giới:</strong>{' '}
              {draft.crossBorderTransfer ? 'Có (yêu cầu hồ sơ TIA nộp A05)' : 'Không'} ·{' '}
              <strong>Chính sách tác nhân:</strong>{' '}
              <span className="font-mono">{draft.policyName}</span> ({activePolicyList.length > 0 ? activePolicyList.join(', ') : 'tối thiểu / chỉ chặn'})
            </p>
          </div>
          {draft.executiveNotes.trim() && (
            <div className="p-4 bg-[#faf9f7] border border-stone-200 text-xs space-y-1">
              <p className="font-semibold text-stone-900">Nhận định &amp; ghi chú điều hành</p>
              <p className="text-stone-700 leading-relaxed whitespace-pre-line">
                {draft.executiveNotes.trim()}
              </p>
            </div>
          )}
        </section>

        {/* VN 2026 Compliance Matrix */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-stone-900">
            II. Ma trận tuân thủ VN 2026 &amp; ánh xạ OWASP
          </h2>
          <table className="w-full text-left border-collapse text-[11px] border border-stone-200">
            <thead>
              <tr className="bg-[#f3f1ec] border-b border-stone-200">
                <th className="py-2 px-2.5 font-semibold">Mã</th>
                <th className="py-2 px-2.5 font-semibold">Căn cứ pháp lý</th>
                <th className="py-2 px-2.5 font-semibold">Hạng mục yêu cầu</th>
                <th className="py-2 px-2.5 font-semibold">OWASP</th>
                <th className="py-2 px-2.5 font-semibold text-right">Kết quả</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {VN_COMPLIANCE_CONTROLS.map((c) => {
                const done = draft.vnCheckedIds.includes(c.id);
                return (
                  <tr key={c.id}>
                    <td className="py-2 px-2.5 font-mono font-medium whitespace-nowrap">{c.code}</td>
                    <td className="py-2 px-2.5 text-stone-600 whitespace-nowrap">{c.legalRef}</td>
                    <td className="py-2 px-2.5 text-stone-900">{c.title}</td>
                    <td className="py-2 px-2.5 font-mono text-[#1e3a8a] whitespace-nowrap">
                      {c.owaspCodes.join(', ')}
                    </td>
                    <td
                      className={`py-2 px-2.5 font-semibold text-right whitespace-nowrap ${
                        done ? 'text-emerald-800' : 'text-[#9a3412]'
                      }`}
                    >
                      {done ? 'Đạt' : 'Chưa đạt'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* OWASP Technical Controls Grid */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-stone-900">
            III. Danh mục 12 kiểm soát kỹ thuật OWASP LLM &amp; Agentic
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-stone-200 pt-3 text-[11px]">
            {Object.entries(OWASP_CONTROL_SHORT).map(([id, meta]) => {
              const done = draft.owaspCheckedIds.includes(id);
              return (
                <div
                  key={id}
                  className="flex items-start justify-between gap-2 pb-2 border-b border-stone-100"
                >
                  <div>
                    <span className="font-mono font-medium text-[#1e3a8a] mr-1.5">{meta.code}</span>
                    <span className="text-stone-800">{meta.title}</span>
                  </div>
                  <span
                    className={`font-semibold whitespace-nowrap ${
                      done ? 'text-emerald-800' : 'text-stone-400'
                    }`}
                  >
                    {done ? 'Đạt' : 'Thiếu'}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Remediation Priorities */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-stone-900">
            IV. Khuyến nghị khắc phục ưu tiên
          </h2>
          {missingMandatory.length === 0 && missingOther.length === 0 ? (
            <p className="text-xs text-emerald-800 bg-emerald-50/70 border border-emerald-200 p-3">
              Toàn bộ 12 hạng mục tuân thủ VN 2026 đã được đánh dấu đạt. Nên tái kiểm định mỗi khi
              thay đổi mô hình, prompt hệ thống hoặc luồng dữ liệu.
            </p>
          ) : (
            <ol className="space-y-2 text-xs text-stone-700 list-decimal list-inside">
              {[...missingMandatory, ...missingOther].slice(0, 6).map((item) => (
                <li key={item.id}>
                  <strong className={item.priority === 'Bắt buộc' ? 'text-[#9a3412]' : 'text-stone-900'}>
                    [{item.priority}] {item.code}:
                  </strong>{' '}
                  {item.title} — <span className="text-stone-500">Bằng chứng cần bổ sung: {item.evidenceHint}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* Sign-Off Block */}
        <section className="pt-6 border-t border-stone-300 grid grid-cols-2 gap-12 text-xs text-center">
          <div className="space-y-14">
            <p className="font-semibold text-stone-900">Kiểm toán viên phụ trách</p>
            <p className="border-t border-stone-400 pt-2 text-stone-600">
              {draft.auditorName || '(Ký và ghi rõ họ tên)'}
            </p>
          </div>
          <div className="space-y-14">
            <p className="font-semibold text-stone-900">Đại diện đơn vị vận hành</p>
            <p className="border-t border-stone-400 pt-2 text-stone-600">
              {draft.clientOrg || '(Ký, ghi rõ họ tên & ngày xác nhận)'}
            </p>
          </div>
        </section>

        <footer className="pt-4 border-t border-stone-200 text-[10.5px] leading-relaxed text-stone-500">
          <strong>Tuyên bố phạm vi:</strong> Báo cáo này là công cụ hỗ trợ kiểm toán phòng thủ và
          lập hồ sơ tuân thủ nội bộ dựa trên khung OWASP LLM/Agentic và quy định pháp luật AI/BVDLCN
          Việt Nam hiện hành (2026); không thay thế chứng nhận pháp lý, ý kiến luật sư hoặc kiểm định
          xâm nhập (pentest) độc lập.
        </footer>
      </article>
    </div>
  );
}
