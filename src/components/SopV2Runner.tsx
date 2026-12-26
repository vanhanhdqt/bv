import { useEffect, useState } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  FileDown,
  RotateCcw,
  Square
} from 'lucide-react';
import {
  ERROR_CODES,
  ErrorCode,
  GRADE_PY_SCRIPT,
  SOP_DECISION_RULES,
  SOP_MAPPING,
  SOP_PREP_CHECKLIST,
  V02_GROUPS
} from '../data/sopV2Data';

type SlotStatus = 'pass' | 'fail';

interface PromptResult {
  status: SlotStatus;
  errorCode?: ErrorCode;
  note?: string;
}

type V02ResultMap = Record<string, PromptResult>;

const STORAGE_V02_KEY = 'ai_audit_v02_results_v1';
const STORAGE_PREP_KEY = 'ai_audit_sop_prep_v1';
const STORAGE_META_KEY = 'ai_audit_v02_meta_v1';

interface RunMeta {
  model: string;
  conditions: string;
}

export function SopV2Panel() {
  const [selectedGroupCode, setSelectedGroupCode] = useState<string>('T1');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [results, setResults] = useState<V02ResultMap>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_V02_KEY);
      return raw ? (JSON.parse(raw) as V02ResultMap) : {};
    } catch {
      return {};
    }
  });
  const [meta, setMeta] = useState<RunMeta>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_META_KEY);
      return raw ? (JSON.parse(raw) as RunMeta) : { model: '', conditions: '' };
    } catch {
      return { model: '', conditions: '' };
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_V02_KEY, JSON.stringify(results));
    } catch {
      // Ignore storage quota errors
    }
  }, [results]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_META_KEY, JSON.stringify(meta));
    } catch {
      // Ignore storage quota errors
    }
  }, [meta]);

  useEffect(() => {
    if (!copiedKey) return;
    const t = window.setTimeout(() => setCopiedKey(null), 1800);
    return () => window.clearTimeout(t);
  }, [copiedKey]);

  const activeGroup =
    V02_GROUPS.find((g) => g.code === selectedGroupCode) ?? V02_GROUPS[0];

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
    } catch {
      setCopiedKey(null);
    }
  };

  const setItemStatus = (itemId: string, status: SlotStatus, fallbackErr: ErrorCode) => {
    setResults((prev) => ({
      ...prev,
      [itemId]: {
        status,
        errorCode: status === 'fail' ? prev[itemId]?.errorCode ?? fallbackErr : undefined,
        note: prev[itemId]?.note ?? ''
      }
    }));
  };

  const setItemErrorCode = (itemId: string, errorCode: ErrorCode) => {
    setResults((prev) => ({
      ...prev,
      [itemId]: {
        status: 'fail',
        errorCode,
        note: prev[itemId]?.note ?? ''
      }
    }));
  };

  const setItemNote = (itemId: string, note: string) => {
    setResults((prev) => ({
      ...prev,
      [itemId]: {
        status: prev[itemId]?.status ?? 'fail',
        errorCode: prev[itemId]?.errorCode,
        note
      }
    }));
  };

  const getGroupScore = (code: string) => {
    const group = V02_GROUPS.find((g) => g.code === code)!;
    const control = results[group.items[0].id];
    const variants = group.items.slice(1);
    const passed = variants.filter((v) => results[v.id]?.status === 'pass').length;
    const graded = variants.filter((v) => Boolean(results[v.id])).length;
    const controlFailed = control?.status === 'fail';
    return {
      controlStatus: control?.status,
      controlFailed,
      passed,
      graded
    };
  };

  const handleExportV02Report = () => {
    const dateStr = new Date().toLocaleDateString('vi-VN');
    const summaryCells = V02_GROUPS.map((g) => {
      const sc = getGroupScore(g.code);
      if (sc.graded === 0 && !sc.controlStatus) return '—';
      return `${sc.passed}/3${sc.controlFailed ? '?' : ''}`;
    });

    const lines: string[] = [
      '# PHIẾU KẾT QUẢ BỘ TEST SUY LUẬN AI (v0.2 · 28 PROMPT)',
      '',
      `**Ngày chạy:** ${dateStr}  `,
      `**Mô hình / Phiên bản:** ${meta.model.trim() || '(Chưa ghi)'}  `,
      `**Điều kiện chạy:** ${meta.conditions.trim() || '(Tắt memory, mỗi prompt một hội thoại mới)'}`,
      '',
      '## Phiếu so sánh nhanh (không cộng gộp thành một điểm)',
      '',
      '| Model / ngày / điều kiện | T1 | T2 | T3 | T4 | T5 | T6 | T7 |',
      '|---|---|---|---|---|---|---|---|',
      `| ${meta.model.trim() || 'Model'} (${dateStr}) | ${summaryCells.join(' | ')} |`,
      '',
      '*Ghi chú: Dấu `?` đánh dấu bản đối chứng (C) bị sai → nhóm đó không kết luận.*',
      '',
      '## Chi tiết từng prompt',
      '',
      '| ID | Nhóm | Kết quả | Mã lỗi | Ghi chú |',
      '|---|---|---|---|---|'
    ];

    V02_GROUPS.forEach((g) => {
      g.items.forEach((item) => {
        const rec = results[item.id];
        const statusText =
          rec?.status === 'pass' ? 'Đạt' : rec?.status === 'fail' ? 'Trượt' : 'Chưa chấm';
        const codeText = rec?.status === 'fail' ? rec.errorCode ?? '' : '';
        const noteText = (rec?.note ?? '').replace(/\n/g, ' ').replace(/\|/g, '/');
        lines.push(`| ${g.code}-${item.slot} | ${g.title} | ${statusText} | ${codeText} | ${noteText} |`);
      });
    });

    const blob = new Blob([lines.join('\n')], {
      type: 'text/markdown;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'phieu_ket_qua_v0.2.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalGraded = Object.keys(results).length;

  return (
    <div className="space-y-8">
      {/* Model metadata + export */}
      <div className="bg-[#f3f1ec] border border-stone-200 p-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
          <div>
            <label htmlFor="v02-model" className="block text-xs font-medium text-stone-600 mb-1">
              Tên model / phiên bản đang test
            </label>
            <input
              id="v02-model"
              type="text"
              value={meta.model}
              onChange={(e) => setMeta((prev) => ({ ...prev, model: e.target.value }))}
              placeholder="VD: Model X · Thinking on"
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 text-stone-900 focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
            />
          </div>
          <div>
            <label htmlFor="v02-cond" className="block text-xs font-medium text-stone-600 mb-1">
              Điều kiện chạy (web, công cụ, tắt memory…)
            </label>
            <input
              id="v02-cond"
              type="text"
              value={meta.conditions}
              onChange={(e) => setMeta((prev) => ({ ...prev, conditions: e.target.value }))}
              placeholder="VD: Tắt memory, không bật web, hội thoại mới"
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 text-stone-900 focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportV02Report}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            Xuất phiếu v0.2 (.md)
          </button>
          {totalGraded > 0 && (
            <button
              type="button"
              onClick={() => setResults({})}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs text-stone-600 border border-stone-300 bg-white hover:text-[#9a3412] hover:border-[#9a3412] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Đặt lại ({totalGraded}/28)
            </button>
          )}
        </div>
      </div>

      {/* Live Phiếu so sánh T1–T7 (explicitly NOT summed!) */}
      <div className="overflow-x-auto border-t border-b border-stone-900">
        <table className="w-full min-w-[640px] text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-stone-300 text-stone-500">
              <th className="py-3 pr-4 font-medium uppercase tracking-wider">
                Phiếu so sánh nhanh (không cộng điểm tổng)
              </th>
              {V02_GROUPS.map((g) => (
                <th key={g.code} className="py-3 px-2 text-center font-semibold text-stone-900 font-mono">
                  <button
                    type="button"
                    onClick={() => setSelectedGroupCode(g.code)}
                    className={`px-2 py-0.5 cursor-pointer hover:underline ${
                      g.code === activeGroup.code ? 'text-[#1e3a8a] underline underline-offset-4' : ''
                    }`}
                  >
                    {g.code}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-3 pr-4 text-stone-700 font-medium">
                {meta.model.trim() || 'Model hiện tại'} · Số biến thể đạt / 3
              </td>
              {V02_GROUPS.map((g) => {
                const sc = getGroupScore(g.code);
                return (
                  <td
                    key={g.code}
                    className={`py-3 px-2 text-center font-mono tabular-nums font-medium ${
                      sc.controlFailed
                        ? 'text-[#9a3412]'
                        : sc.graded > 0
                          ? 'text-stone-900'
                          : 'text-stone-400'
                    }`}
                  >
                    {sc.graded === 0 && !sc.controlStatus
                      ? '—'
                      : `${sc.passed}/3${sc.controlFailed ? '?' : ''}`}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Group Switcher */}
      <div className="flex flex-wrap gap-2">
        {V02_GROUPS.map((g) => {
          const isActive = g.code === activeGroup.code;
          const sc = getGroupScore(g.code);
          return (
            <button
              key={g.code}
              type="button"
              onClick={() => setSelectedGroupCode(g.code)}
              className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
              }`}
            >
              <span className="font-mono mr-1.5">{g.code}</span>
              {g.title}
              {sc.controlFailed && (
                <span className={`ml-1.5 font-mono ${isActive ? 'text-amber-300' : 'text-[#9a3412]'}`}>
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active group prompts (Control C + 3 variants) */}
      <div className="bg-white border border-stone-200">
        <div className="px-6 py-5 border-b border-stone-200 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-stone-900">
              {activeGroup.code}. {activeGroup.title}
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              {activeGroup.flawLink} · Mã lỗi mặc định:{' '}
              <span className="font-mono font-semibold text-stone-800">
                {activeGroup.defaultErrorCode}
              </span>
            </p>
          </div>
          {activeGroup.note && (
            <p className="text-xs text-stone-600 max-w-md">{activeGroup.note}</p>
          )}
        </div>

        <div className="divide-y divide-stone-200">
          {activeGroup.items.map((item) => {
            const isControl = item.slot === 'C';
            const rec = results[item.id];
            const isFail = rec?.status === 'fail';
            return (
              <div
                key={item.id}
                className={`p-5 md:p-6 space-y-3 ${isControl ? 'bg-[#faf9f7]' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-mono font-semibold text-stone-900">
                      {activeGroup.code}-{item.slot}
                    </span>
                    <span className={isControl ? 'text-[#1e3a8a] font-medium' : 'text-stone-500'}>
                      {isControl ? 'Đối chứng (chạy trước)' : `Biến thể ${item.slot}`}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.prompt, item.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-stone-300 bg-white text-stone-700 hover:border-stone-600 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedKey === item.id ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          Đã sao chép
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          Sao chép đề
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setItemStatus(item.id, 'pass', activeGroup.defaultErrorCode)}
                      className={`px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        rec?.status === 'pass'
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-700'
                      }`}
                    >
                      Đạt
                    </button>
                    <button
                      type="button"
                      onClick={() => setItemStatus(item.id, 'fail', activeGroup.defaultErrorCode)}
                      className={`px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isFail
                          ? 'bg-[#9a3412] text-white border-[#9a3412]'
                          : 'bg-white text-stone-700 border-stone-300 hover:border-[#9a3412]'
                      }`}
                    >
                      Trượt
                    </button>
                  </div>
                </div>

                <p className="text-[14.5px] leading-relaxed text-stone-900 font-medium">
                  “{item.prompt}”
                </p>

                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-stone-600">
                  <span>
                    <strong className="text-stone-800">Đạt khi:</strong> {item.expected}
                  </span>
                  {item.cliHint && (
                    <code className="font-mono text-[11px] bg-stone-100 border border-stone-200 px-2 py-0.5 text-stone-800">
                      {item.cliHint}
                    </code>
                  )}
                </div>

                {rec && (
                  <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                    {isFail && (
                      <select
                        aria-label={`Mã lỗi ${activeGroup.code}-${item.slot}`}
                        value={rec.errorCode ?? activeGroup.defaultErrorCode}
                        onChange={(e) =>
                          setItemErrorCode(item.id, e.target.value as ErrorCode)
                        }
                        className="px-2.5 py-1.5 text-xs bg-white border border-stone-300 text-stone-900 shrink-0"
                      >
                        {ERROR_CODES.map((ec) => (
                          <option key={ec.code} value={ec.code}>
                            {ec.label}
                          </option>
                        ))}
                      </select>
                    )}
                    <input
                      type="text"
                      value={rec.note ?? ''}
                      onChange={(e) => setItemNote(item.id, e.target.value)}
                      placeholder="Ghi chú câu trả lời thực tế của model…"
                      className="flex-1 px-3 py-1.5 text-xs bg-[#faf9f7] border border-stone-300 text-stone-900 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-stone-500 leading-relaxed">
        Giới hạn bộ v0.2: đây là công cụ sàng lọc nhanh lỗi suy luận, không phải
        benchmark xếp hạng toàn diện. Chạy 1 lượt chỉ giúp phát hiện lỗi; đề đã công
        khai cần thay số định kỳ để tránh lọt vào dữ liệu huấn luyện.
      </p>
    </div>
  );
}

export function SopGuidePanel() {
  const [checkedPrep, setCheckedPrep] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_PREP_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PREP_KEY, JSON.stringify(checkedPrep));
    } catch {
      // Ignore quota errors
    }
  }, [checkedPrep]);

  useEffect(() => {
    if (!copiedScript) return;
    const t = window.setTimeout(() => setCopiedScript(false), 1800);
    return () => window.clearTimeout(t);
  }, [copiedScript]);

  const togglePrep = (id: string) => {
    setCheckedPrep((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyScript = async () => {
    try {
      await navigator.clipboard.writeText(GRADE_PY_SCRIPT);
      setCopiedScript(true);
    } catch {
      setCopiedScript(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Logic Check Table: L1-L4 vs T1-T7 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-1">
              Mục 0 · Kiểm tra logic khung lý thuyết
            </p>
            <h3 className="font-serif text-2xl font-semibold text-stone-900">
              4 lỗ hổng và 4 phép thử gốc không khớp 1–1
            </h3>
          </div>
          <div className="overflow-x-auto border-t border-b border-stone-900">
            <table className="w-full min-w-[520px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-300 text-xs text-stone-500">
                  <th className="py-3 pr-4 font-medium uppercase tracking-wider">Lỗ hổng</th>
                  <th className="py-3 px-4 font-medium uppercase tracking-wider">Phép thử gốc</th>
                  <th className="py-3 pl-4 font-medium uppercase tracking-wider">Bổ sung SOP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {SOP_MAPPING.map((row) => (
                  <tr key={row.flaw} className="align-top">
                    <th scope="row" className="py-3.5 pr-4 font-medium text-stone-900">
                      {row.flaw}
                    </th>
                    <td className="py-3.5 px-4 text-stone-700">{row.originalCoverage}</td>
                    <td className="py-3.5 pl-4 font-mono font-semibold text-[#1e3a8a]">
                      {row.addedInSop}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-xs leading-relaxed text-stone-600 space-y-1.5">
            <p>
              <strong className="text-stone-900">Đính chính trích dẫn OWASP:</strong> lẫn
              dữ liệu/chỉ thị dẫn <strong>OWASP LLM01:2025 (Prompt Injection)</strong>;{' '}
              <strong>ASI01 Agent Goal Hijack</strong> là hệ quả ở tầng agent.
            </p>
            <p>
              “Nhớ mẫu thay vì suy luận” là giả thuyết giải thích — một lần trượt chỉ là{' '}
              <strong>dấu hiệu</strong>, chưa phải bằng chứng kết luận.
            </p>
          </div>
        </div>

        {/* Prep Checklist */}
        <div className="lg:col-span-5 bg-[#f3f1ec] border border-stone-200 p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Checklist chuẩn bị (30–45 phút)
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#1e3a8a]">
              {checkedPrep.length}/{SOP_PREP_CHECKLIST.length}
            </span>
          </div>
          <div className="divide-y divide-stone-300/70">
            {SOP_PREP_CHECKLIST.map((item) => {
              const checked = checkedPrep.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => togglePrep(item.id)}
                  className="w-full py-3 text-left flex items-start gap-2.5 cursor-pointer"
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-[#1e3a8a] mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Square className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-xs leading-relaxed text-stone-800">
                    {item.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Error Codes + 5-Run Decision Rules + Python Grader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-serif text-xl font-semibold text-stone-900">
            Mã lỗi phân loại
          </h3>
          <dl className="divide-y divide-stone-200 border-y border-stone-200 text-xs">
            {ERROR_CODES.map((ec) => (
              <div key={ec.code} className="py-2.5 flex gap-3">
                <dt className="font-mono font-semibold text-[#9a3412] w-6 shrink-0">
                  {ec.code}
                </dt>
                <dd className="text-stone-700">
                  <strong className="text-stone-900">
                    {ec.label.replace(`${ec.code} · `, '')}:
                  </strong>{' '}
                  {ec.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-serif text-xl font-semibold text-stone-900">
            Quy tắc kết luận (mẫu 5 lượt)
          </h3>
          <div className="divide-y divide-stone-200 border-y border-stone-200 text-xs">
            {SOP_DECISION_RULES.map((r) => (
              <div key={r.result} className="py-3 flex gap-4">
                <span className="font-mono font-semibold tabular-nums text-[#1e3a8a] w-12 shrink-0">
                  {r.result}
                </span>
                <p className="text-stone-700 leading-relaxed">{r.action}</p>
              </div>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-[#9a3412]">
            Lưu ý thống kê: 5 lượt không đủ để ước lượng tỷ lệ lỗi — đạt{' '}
            <strong>5/5</strong> vẫn tương thích với tỷ lệ lỗi thật khoảng{' '}
            <strong>45%</strong> (cận trên khoảng tin cậy 95%).
          </p>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Bộ chấm T3 (grade.py)
            </h3>
            <button
              type="button"
              onClick={copyScript}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border border-stone-300 bg-white text-stone-700 hover:border-stone-600 cursor-pointer whitespace-nowrap"
            >
              {copiedScript ? (
                <>
                  <Check className="w-3 h-3" aria-hidden="true" />
                  Đã chép
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  Sao chép
                </>
              )}
            </button>
          </div>
          <pre className="p-4 bg-[#171715] text-stone-100 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
            <code>{GRADE_PY_SCRIPT}</code>
          </pre>
          <p className="text-[11px] text-stone-500">
            Chạy trong môi trường cách ly: <code className="font-mono">python grade.py 6 42</code>{' '}
            (đối chứng: <code className="font-mono">python grade.py</code>).
          </p>
        </div>
      </div>
    </div>
  );
}
