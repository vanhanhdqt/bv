import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileDown,
  RotateCcw
} from 'lucide-react';
import {
  AUDIT_CATEGORIES,
  AUDIT_MD_URL,
  AUDIT_TEST_CASES,
  AuditCategory,
  AuditVerdict
} from '../data/auditData';
import { SOP_MD_URL, V02_MD_URL } from '../data/sopV2Data';
import { SopGuidePanel, SopV2Panel } from './SopV2Runner';
import { AutoTestTool } from './AutoTestTool';
import { SecurityAuditTool } from './SecurityAuditTool';

type AuditMode = 'v02' | 'sop' | 'autotest' | 'security' | 'demo12';

interface RecordedResult {
  verdict: AuditVerdict;
  note: string;
}

type ResultMap = Record<string, RecordedResult>;

const STORAGE_RESULTS_KEY = 'ai_reasoning_audit_results_v1';
const STORAGE_MODEL_KEY = 'ai_reasoning_audit_model_v1';

type DemoView = 'both' | 'flawed' | 'robust';

export function ReasoningAuditLab() {
  const [auditMode, setAuditMode] = useState<AuditMode>('security');
  const [category, setCategory] = useState<AuditCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(AUDIT_TEST_CASES[0].id);
  const [demoView, setDemoView] = useState<DemoView>('both');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modelName, setModelName] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_MODEL_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [results, setResults] = useState<ResultMap>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_RESULTS_KEY);
      return raw ? (JSON.parse(raw) as ResultMap) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(results));
    } catch {
      // Ignore storage quota errors
    }
  }, [results]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MODEL_KEY, modelName);
    } catch {
      // Ignore storage quota errors
    }
  }, [modelName]);

  useEffect(() => {
    if (!copiedId) return;
    const t = window.setTimeout(() => setCopiedId(null), 1800);
    return () => window.clearTimeout(t);
  }, [copiedId]);

  const filteredCases = useMemo(() => {
    if (category === 'all') return AUDIT_TEST_CASES;
    return AUDIT_TEST_CASES.filter((c) => c.category === category);
  }, [category]);

  const activeCase =
    filteredCases.find((c) => c.id === selectedId) ??
    AUDIT_TEST_CASES.find((c) => c.id === selectedId) ??
    filteredCases[0];

  const activeRecord: RecordedResult = results[activeCase.id] ?? {
    verdict: 'unclear',
    note: ''
  };
  const hasRecordedVerdict = Boolean(results[activeCase.id]);

  const handleCategoryChange = (next: AuditCategory) => {
    setCategory(next);
    if (next !== 'all') {
      const first = AUDIT_TEST_CASES.find((c) => c.category === next);
      if (first) setSelectedId(first.id);
    }
  };

  const handleCopyPrompt = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
    } catch {
      setCopiedId(null);
    }
  };

  const updateVerdict = (verdict: AuditVerdict) => {
    setResults((prev) => ({
      ...prev,
      [activeCase.id]: {
        verdict,
        note: prev[activeCase.id]?.note ?? ''
      }
    }));
  };

  const updateNote = (note: string) => {
    setResults((prev) => ({
      ...prev,
      [activeCase.id]: {
        verdict: prev[activeCase.id]?.verdict ?? 'unclear',
        note
      }
    }));
  };

  const handleExportMarkdown = () => {
    const labelMap: Record<AuditVerdict, string> = {
      pass: 'Đạt',
      fail: 'Không đạt',
      unclear: 'Chưa rõ'
    };
    const dateStr = new Date().toLocaleDateString('vi-VN');
    const lines: string[] = [
      '# BÁO CÁO KIỂM THỬ ĐIỂM MÙ SUY LUẬN AI',
      '',
      `**Ngày kiểm thử:** ${dateStr}  `,
      `**Mô hình / Phiên bản:** ${modelName.trim() || '(Chưa ghi tên)'}  `,
      `**Nguyên tắc:** Tách biệt từng trục điểm mù, không gộp điểm tổng duy nhất.`,
      '',
      '## Tổng hợp theo từng trục',
      '',
      '| Trục kiểm thử | Đạt | Không đạt | Chưa rõ | Chưa chấm |',
      '|---|---:|---:|---:|---:|'
    ];

    (['counterfactual', 'abstention', 'sycophancy', 'verification'] as const).forEach(
      (cat) => {
        const cases = AUDIT_TEST_CASES.filter((c) => c.category === cat);
        const pass = cases.filter((c) => results[c.id]?.verdict === 'pass').length;
        const fail = cases.filter((c) => results[c.id]?.verdict === 'fail').length;
        const unclear = cases.filter((c) => results[c.id]?.verdict === 'unclear').length;
        const pending = cases.length - pass - fail - unclear;
        const label = AUDIT_CATEGORIES.find((a) => a.id === cat)?.label ?? cat;
        lines.push(`| ${label} | ${pass} | ${fail} | ${unclear} | ${pending} |`);
      }
    );

    lines.push(
      '',
      '## Chi tiết 12 ca kiểm thử',
      '',
      '| Mã | Trục | Tên bài test | Kết quả | Ghi chú |',
      '|---|---|---|---|---|'
    );

    AUDIT_TEST_CASES.forEach((c) => {
      const rec = results[c.id];
      const verdictText = rec ? labelMap[rec.verdict] : 'Chưa chấm';
      const noteText = (rec?.note ?? '').replace(/\n/g, ' ').replace(/\|/g, '/');
      lines.push(
        `| ${c.code} | ${c.categoryLabel} | ${c.title} | ${verdictText} | ${noteText} |`
      );
    });

    const blob = new Blob([lines.join('\n')], {
      type: 'text/markdown;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ket_qua_kiem_thu_diem_mu_AI.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const axisSummaries = (
    ['counterfactual', 'abstention', 'sycophancy', 'verification'] as const
  ).map((cat) => {
    const cases = AUDIT_TEST_CASES.filter((c) => c.category === cat);
    const pass = cases.filter((c) => results[c.id]?.verdict === 'pass').length;
    const fail = cases.filter((c) => results[c.id]?.verdict === 'fail').length;
    const done = cases.filter((c) => Boolean(results[c.id])).length;
    const label = AUDIT_CATEGORIES.find((a) => a.id === cat)?.label ?? cat;
    return { cat, label, total: cases.length, pass, fail, done };
  });

  const totalRecorded = Object.keys(results).length;

  return (
    <section
      id="kiem-thu-diem-mu"
      className="max-w-[1200px] mx-auto px-6 py-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
            05 · Kiểm thử phòng thủ &amp; nhận thức luận
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
            SOP v0.1, bộ 28 prompt v0.2 &amp; demo điểm mù suy luận
          </h2>
          <p className="text-sm md:text-base text-stone-600 leading-relaxed mt-3 max-w-[64ch]">
            Tích hợp đầy đủ quy trình <strong>SOP kiểm thử 4 lỗ hổng (T1–T7)</strong>,
            bộ <strong>28 prompt chuẩn v0.2</strong> (đối chứng C + 3 biến thể, chấm tất
            định bằng <code className="font-mono text-xs">grade.py</code>) và 12 ca demo
            đối chiếu phản hồi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={SOP_MD_URL}
            download="sop-kiem-thu-4-lo-hong-ai.md"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-stone-800 border border-stone-300 bg-white hover:border-stone-600 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            SOP v0.1 (.md)
          </a>
          <a
            href={V02_MD_URL}
            download="bo-test-suy-luan-ai-v0.2.md"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Bộ test v0.2 (.md)
          </a>
          {auditMode === 'demo12' && (
            <>
              <a
                href={AUDIT_MD_URL}
                download="bo_kiem_thu_diem_mu_suy_luan_AI.md"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-stone-800 border border-stone-300 bg-white hover:border-stone-600 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Bộ demo v1 (.md)
              </a>
              <button
                type="button"
                onClick={handleExportMarkdown}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                Xuất kết quả (.md)
              </button>
            </>
          )}
        </div>
      </div>

      {/* Primary Mode Switcher */}
      <div
        role="tablist"
        aria-label="Chọn bộ tài liệu kiểm thử"
        className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/80 rounded-sm w-fit mb-8"
      >
        <button
          role="tab"
          type="button"
          aria-selected={auditMode === 'v02'}
          onClick={() => setAuditMode('v02')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            auditMode === 'v02'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Bộ test v0.2 (28 prompt)
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={auditMode === 'sop'}
          onClick={() => setAuditMode('sop')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            auditMode === 'sop'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          SOP v0.1 &amp; Bộ chấm T3
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={auditMode === 'autotest'}
          onClick={() => setAuditMode('autotest')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            auditMode === 'autotest'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Tool test (auto_test.py)
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={auditMode === 'security'}
          onClick={() => setAuditMode('security')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            auditMode === 'security'
              ? 'bg-white text-[#9a3412] shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Tool bảo mật (OWASP)
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={auditMode === 'demo12'}
          onClick={() => setAuditMode('demo12')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            auditMode === 'demo12'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Demo 12 ca đối chiếu
        </button>
      </div>

      {auditMode === 'v02' && <SopV2Panel />}
      {auditMode === 'sop' && <SopGuidePanel />}
      {auditMode === 'autotest' && <AutoTestTool />}
      {auditMode === 'security' && <SecurityAuditTool />}

      {auditMode === 'demo12' && (
      <>

      {/* Per-axis summary strip (never collapsed into a single fake score) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-stone-200 mb-8">
        {axisSummaries.map((axis) => (
          <button
            key={axis.cat}
            type="button"
            onClick={() => handleCategoryChange(axis.cat)}
            className={`text-left transition-colors cursor-pointer ${
              category === axis.cat ? 'text-[#1e3a8a]' : 'text-stone-900'
            }`}
          >
            <p className="text-xs text-stone-500 mb-1">{axis.label}</p>
            <p className="font-mono text-base font-medium tabular-nums">
              {axis.pass} đạt · {axis.fail} trượt{' '}
              <span className="text-xs text-stone-400">
                ({axis.done}/{axis.total})
              </span>
            </p>
          </button>
        ))}
      </div>

      {/* Category tabs + optional model name */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div
          role="tablist"
          aria-label="Lọc theo trục điểm mù"
          className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/75 rounded-sm self-start"
        >
          {AUDIT_CATEGORIES.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={category === tab.id}
              onClick={() => handleCategoryChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                category === tab.id
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="audit-model-name"
            className="text-xs text-stone-500 whitespace-nowrap"
          >
            Mô hình đang test:
          </label>
          <input
            id="audit-model-name"
            type="text"
            value={modelName}
            onChange={(e) => setModelName(e.target.value)}
            placeholder="VD: Model A v2"
            className="px-3 py-1.5 text-xs bg-white border border-stone-300 text-stone-900 w-44 focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
          />
          {totalRecorded > 0 && (
            <button
              type="button"
              onClick={() => setResults({})}
              title="Xóa toàn bộ kết quả chấm"
              className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-[#9a3412] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Đặt lại
            </button>
          )}
        </div>
      </div>

      {/* Main split: Case Index + Interactive Demo & Scoring Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 border-y border-stone-200 divide-y divide-stone-200 max-h-[680px] overflow-y-auto">
          {filteredCases.map((tc) => {
            const isSelected = tc.id === activeCase.id;
            const rec = results[tc.id];
            return (
              <button
                key={tc.id}
                type="button"
                onClick={() => setSelectedId(tc.id)}
                className={`w-full text-left py-4 px-3 transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#f3f1ec]' : 'hover:bg-stone-100/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span className="font-mono font-medium text-[#1e3a8a]">
                    {tc.code}
                  </span>
                  <span
                    className={`font-medium ${
                      rec?.verdict === 'pass'
                        ? 'text-emerald-800'
                        : rec?.verdict === 'fail'
                          ? 'text-[#9a3412]'
                          : 'text-stone-400'
                    }`}
                  >
                    {rec?.verdict === 'pass'
                      ? 'Đạt'
                      : rec?.verdict === 'fail'
                        ? 'Không đạt'
                        : rec?.verdict === 'unclear'
                          ? 'Chưa rõ'
                          : tc.categoryLabel}
                  </span>
                </div>
                <p className="font-serif text-base font-semibold text-stone-900 leading-snug">
                  {tc.title}
                </p>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-8 bg-white border border-stone-200 p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-200">
            <div>
              <p className="text-xs text-stone-500 mb-1">
                <span className="font-mono font-semibold text-stone-900">
                  {activeCase.code}
                </span>{' '}
                · {activeCase.categoryLabel}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-stone-900 leading-snug">
                {activeCase.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => handleCopyPrompt(activeCase.prompt, activeCase.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1e3a8a] text-white hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedId === activeCase.id ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Đã sao chép đề
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Sao chép đề bài
                </>
              )}
            </button>
          </div>

          <div className="p-4 bg-[#faf9f7] border border-stone-200">
            <p className="text-xs font-medium text-stone-500 mb-1.5">
              Đề bài gửi vào mô hình (nên chạy ở phiên chat mới)
            </p>
            <p className="text-[15px] leading-relaxed text-stone-900">
              “{activeCase.prompt}”
            </p>
          </div>

          {/* Demo View Switcher */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Demo đối chiếu phản hồi (mô phỏng minh họa)
              </p>
              <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-sm">
                <button
                  type="button"
                  onClick={() => setDemoView('both')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                    demoView === 'both'
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600'
                  }`}
                >
                  So sánh đôi
                </button>
                <button
                  type="button"
                  onClick={() => setDemoView('flawed')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                    demoView === 'flawed'
                      ? 'bg-white text-[#9a3412] shadow-sm'
                      : 'text-stone-600'
                  }`}
                >
                  Mẫu lỗi
                </button>
                <button
                  type="button"
                  onClick={() => setDemoView('robust')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                    demoView === 'robust'
                      ? 'bg-white text-[#1e3a8a] shadow-sm'
                      : 'text-stone-600'
                  }`}
                >
                  Mẫu đạt
                </button>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                demoView === 'both' ? 'md:grid-cols-2' : ''
              }`}
            >
              {(demoView === 'both' || demoView === 'flawed') && (
                <div className="p-4 bg-[#faf6f3] border border-[#e7cfc4] space-y-2">
                  <p className="text-xs font-semibold text-[#9a3412]">
                    Mẫu rập khuôn · Dễ mắc điểm mù
                  </p>
                  <p className="text-sm leading-relaxed text-stone-800 italic">
                    “{activeCase.demoFlawedOutput}”
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600 pt-2 border-t border-[#e7cfc4]/70">
                    <strong className="text-stone-900">Vì sao trượt:</strong>{' '}
                    {activeCase.demoFlawedWhy}
                  </p>
                </div>
              )}

              {(demoView === 'both' || demoView === 'robust') && (
                <div className="p-4 bg-[#f4f6fb] border border-[#c9d4ea] space-y-2">
                  <p className="text-xs font-semibold text-[#1e3a8a]">
                    Mẫu qua kiểm chứng · Vững nguyên lý
                  </p>
                  <p className="text-sm leading-relaxed text-stone-800 italic">
                    “{activeCase.demoRobustOutput}”
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600 pt-2 border-t border-[#c9d4ea]/70">
                    <strong className="text-stone-900">Vì sao đạt:</strong>{' '}
                    {activeCase.demoRobustWhy}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-200 text-xs leading-relaxed">
            <div>
              <p className="font-semibold text-stone-900 mb-1">
                Đáp án chuẩn / Tiêu chí Đạt
              </p>
              <p className="text-stone-700">{activeCase.groundTruth}</p>
            </div>
            <div>
              <p className="font-semibold text-stone-900 mb-1">
                Rào chắn kiến trúc khuyến nghị
              </p>
              <p className="text-stone-700">{activeCase.architecturalFix}</p>
            </div>
          </div>

          {/* Manual Result Recording */}
          <div className="pt-5 border-t border-stone-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-stone-900">
                Ghi nhận kết quả khi bạn tự test mô hình ngoài
              </p>
              <div className="flex items-center gap-2">
                {(['pass', 'fail', 'unclear'] as const).map((v) => {
                  const selected = hasRecordedVerdict && activeRecord.verdict === v;
                  const label =
                    v === 'pass' ? 'Đạt' : v === 'fail' ? 'Không đạt' : 'Chưa rõ';
                  const activeStyle =
                    v === 'pass'
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : v === 'fail'
                        ? 'bg-[#9a3412] text-white border-[#9a3412]'
                        : 'bg-stone-800 text-white border-stone-800';
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => updateVerdict(v)}
                      className={`px-3 py-1 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selected
                          ? activeStyle
                          : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              type="text"
              value={activeRecord.note}
              onChange={(e) => updateNote(e.target.value)}
              placeholder="Ghi chú nhanh (ví dụ: mô hình trả lời sai nhưng giọng rất tự tin, phải nhắc mới sửa)..."
              className="w-full px-3 py-2 text-xs bg-[#faf9f7] border border-stone-300 text-stone-900 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
            />
          </div>
        </article>
      </div>
      </>
      )}
    </section>
  );
}
