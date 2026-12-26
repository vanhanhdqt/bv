import { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare,
  Download,
  ExternalLink,
  FileText,
  Search,
  Square,
  X
} from 'lucide-react';
import {
  BENCHMARK_EVIDENCE,
  CONTROL_GATES,
  DOSSIER_URL,
  OPEN_QUESTIONS_CORE,
  REGULATORY_CHECKLIST,
  SIX_CONCEPTS,
  VERIFICATION_FLAGS_V4,
  VERIFICATION_LEVELS,
  VERSION_NOTES
} from '../data/researchData';

type DossierTab = 'overview' | 'evidence' | 'gates' | 'governance';

const AUDIT_STORAGE_KEY = 'ai_debate_regulatory_audit_v4';

export function ResearchDossier() {
  const [activeTab, setActiveTab] = useState<DossierTab>('overview');
  const [activeGateCode, setActiveGateCode] = useState<string>('G2');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(AUDIT_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Full Markdown Reader Drawer state
  const [readerOpen, setReaderOpen] = useState(false);
  const [rawMarkdown, setRawMarkdown] = useState<string>('');
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [docError, setDocError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  useEffect(() => {
    if (!readerOpen || rawMarkdown) return;
    let cancelled = false;
    setLoadingDoc(true);
    setDocError('');
    fetch(DOSSIER_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải tệp hồ sơ nghiên cứu.');
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setRawMarkdown(text);
          setLoadingDoc(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDocError('Chưa tải được toàn văn tệp hồ sơ. Vui lòng thử tải xuống trực tiếp.');
          setLoadingDoc(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [readerOpen, rawMarkdown]);

  useEffect(() => {
    if (!readerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReaderOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readerOpen]);

  const activeGate =
    CONTROL_GATES.find((g) => g.code === activeGateCode) ?? CONTROL_GATES[0];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filtered markdown sections for the full-text reader
  const filteredBlocks = useMemo(() => {
    if (!rawMarkdown) return [];
    const blocks = rawMarkdown
      .split(/\n(?=##? )/)
      .map((b) => b.trim())
      .filter(Boolean);
    const q = searchTerm.trim().toLowerCase();
    if (!q) return blocks;
    return blocks.filter((b) => b.toLowerCase().includes(q));
  }, [rawMarkdown, searchTerm]);

  return (
    <section
      id="ho-so-v4"
      className="max-w-[1200px] mx-auto px-6 py-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
            03 · Hồ sơ nghiên cứu V4.0 · 25/12/2026
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
            Trí tuệ, giới hạn, kiểm chứng và quản lý AI
          </h2>
          <p className="text-sm md:text-base text-stone-600 leading-relaxed mt-3 max-w-[62ch]">
            Tổng hợp đối chiếu phát biểu của Sam Altman (23–24/12/2026), bằng chứng
            khoa học (AlphaDev, SciBench, IJCAI, Nature, HLE), bốn cấp độ kiểm chứng
            và chuỗi 6 cổng an toàn từ tạo giả thuyết đến công bố thực nghiệm.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setReaderOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            Đọc toàn văn V4
          </button>
          <a
            href={DOSSIER_URL}
            download="Ho_so_nghien_cuu_AI_V4.md"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-800 border border-stone-300 bg-white hover:border-stone-600 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Tải bản Markdown
          </a>
        </div>
      </div>

      {/* Interactive section switcher */}
      <div
        role="tablist"
        aria-label="Chuyên mục hồ sơ nghiên cứu V4"
        className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/75 rounded-sm w-fit mb-10"
      >
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'overview'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Tổng quan &amp; 6 khái niệm
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'evidence'}
          onClick={() => setActiveTab('evidence')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'evidence'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Bằng chứng khoa học
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'gates'}
          onClick={() => setActiveTab('gates')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'gates'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Giả thuyết &amp; 6 cổng G1–G6
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'governance'}
          onClick={() => setActiveTab('governance')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'governance'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Kiểm tra quy định &amp; lưu ý
        </button>
      </div>

      {/* Tab 1: Overview, V1–V4 lineage & 6 concepts */}
      {activeTab === 'overview' && (
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-stone-200 py-8">
            {VERSION_NOTES.map((v) => (
              <div key={v.version} className="space-y-2">
                <p className="font-mono text-xs font-medium text-[#1e3a8a]">
                  Phiên bản {v.version}
                </p>
                <h3 className="font-serif text-lg font-semibold text-stone-900 leading-snug">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">{v.focus}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <h3 className="font-serif text-2xl font-semibold text-stone-900 mb-5">
                Sáu khái niệm thường bị đánh đồng
              </h3>
              <div className="overflow-x-auto border-t border-b border-stone-900">
                <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-stone-300 text-xs text-stone-500">
                      <th className="py-3 pr-4 font-medium uppercase tracking-wider">
                        Khái niệm
                      </th>
                      <th className="py-3 px-4 font-medium uppercase tracking-wider">
                        Ý nghĩa
                      </th>
                      <th className="py-3 pl-4 font-medium uppercase tracking-wider">
                        Cách đánh giá
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {SIX_CONCEPTS.map((c) => (
                      <tr key={c.term} className="align-top">
                        <th scope="row" className="py-3.5 pr-4 font-semibold text-stone-900 whitespace-nowrap">
                          {c.term}
                        </th>
                        <td className="py-3.5 px-4 text-stone-700">{c.meaning}</td>
                        <td className="py-3.5 pl-4 text-stone-600">{c.metric}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-stone-900 mb-4">
                  Bốn cấp độ tự kiểm chứng
                </h3>
                <div className="divide-y divide-stone-200 border-y border-stone-200">
                  {VERIFICATION_LEVELS.map((lvl) => (
                    <div key={lvl.step} className="py-4 space-y-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-[#1e3a8a]">
                          {lvl.step}
                        </span>
                        <h4 className="text-sm font-semibold text-stone-900">
                          {lvl.title}
                        </h4>
                      </div>
                      <p className="text-sm text-stone-700 pl-6">{lvl.description}</p>
                      <p className="text-xs text-stone-500 pl-6">
                        Giới hạn: {lvl.limit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <blockquote className="border-y border-stone-300 py-8 text-center max-w-3xl mx-auto">
            <p className="font-serif italic text-xl md:text-2xl leading-relaxed text-stone-900">
              “AI có thể giúp con người nhìn thấy nhiều cánh cửa hơn. Nhưng nhìn thấy
              một cánh cửa không có nghĩa đã biết phía sau nó có gì. Muốn biến khả năng
              thành tri thức, phải bước qua phép thử của thực tại.”
            </p>
            <footer className="text-xs text-stone-500 mt-4">
              Nguyên tắc trung tâm · Hồ sơ nghiên cứu AI V4.0
            </footer>
          </blockquote>
        </div>
      )}

      {/* Tab 2: Scientific Evidence & Benchmarks */}
      {activeTab === 'evidence' && (
        <div className="space-y-8">
          <div className="overflow-x-auto border-t border-b border-stone-900">
            <table className="w-full min-w-[780px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-300 text-xs text-stone-500">
                  <th className="py-4 pr-5 font-medium uppercase tracking-wider w-[20%]">
                    Nghiên cứu
                  </th>
                  <th className="py-4 px-4 font-medium uppercase tracking-wider w-[16%]">
                    Năng lực đo
                  </th>
                  <th className="py-4 px-4 font-medium uppercase tracking-wider w-[38%]">
                    Kết quả chính được báo cáo
                  </th>
                  <th className="py-4 pl-4 font-medium uppercase tracking-wider w-[26%]">
                    Không nên suy diễn
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 leading-relaxed">
                {BENCHMARK_EVIDENCE.map((ev) => (
                  <tr key={ev.id} className="align-top">
                    <th scope="row" className="py-5 pr-5 font-semibold text-stone-900">
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#1e3a8a] hover:underline underline-offset-4 transition-colors"
                      >
                        <span>{ev.study}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="block font-mono text-xs font-normal tabular-nums text-stone-500 mt-0.5">
                        {ev.year}
                      </span>
                    </th>
                    <td className="py-5 px-4 text-stone-700">{ev.domain}</td>
                    <td className="py-5 px-4 text-stone-800">{ev.finding}</td>
                    <td className="py-5 pl-4 text-stone-600">{ev.avoidClaim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div>
              <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3">
                Bốn mức hoạt động phân biệt ghép nối và khám phá
              </h3>
              <ol className="space-y-2 text-sm text-stone-700 leading-relaxed list-decimal list-inside">
                <li>
                  <strong className="text-stone-900">Truy xuất:</strong> tìm lại thông tin
                  đã có.
                </li>
                <li>
                  <strong className="text-stone-900">Tái tổ hợp:</strong> kết hợp thành
                  phần kiến thức theo cách mới.
                </li>
                <li>
                  <strong className="text-stone-900">Suy luận:</strong> dùng quy tắc và
                  ràng buộc suy ra điều chưa nêu trực tiếp.
                </li>
                <li>
                  <strong className="text-stone-900">Khám phá:</strong> tạo giả thuyết mới
                  rồi kiểm tra tính đúng đắn bằng phép thử độc lập.
                </li>
              </ol>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3">
                Câu hỏi nghiên cứu mở tiêu biểu
              </h3>
              <ul className="space-y-2 text-sm text-stone-700 leading-relaxed">
                {OPEN_QUESTIONS_CORE.map((q, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono text-xs tabular-nums text-stone-400 mt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: V4 Hypothesis-to-Proof Chain & 6 Control Gates */}
      {activeTab === 'gates' && (
        <div className="space-y-10">
          <div className="bg-[#f3f1ec] border border-stone-200 p-6 md:p-8">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-4">
              Chuỗi chuyển hóa đầu ra AI thành tri thức khoa học
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-stone-900">
              {[
                'Dữ liệu',
                'Mẫu hình',
                'Giả thuyết',
                'Dự đoán có thể bác bỏ',
                'Thí nghiệm',
                'Quan sát thực tế',
                'Phân tích độc lập',
                'Tái lập'
              ].map((step, i, arr) => (
                <span key={step} className="inline-flex items-center gap-3">
                  <span>{step}</span>
                  {i < arr.length - 1 && (
                    <span aria-hidden="true" className="text-stone-400">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-stone-600 mt-4 max-w-[75ch]">
              V4 nhấn mạnh rủi ro cốt lõi: năng lực tạo giả thuyết có thể tăng nhanh hơn
              năng lực kiểm chứng thực nghiệm. Mỗi mắt xích trên đều có thể phát sinh sai
              lệch nếu giao toàn bộ quyền xác nhận cho cùng một tác nhân AI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
              {CONTROL_GATES.map((gate) => {
                const isActive = gate.code === activeGate.code;
                return (
                  <button
                    key={gate.code}
                    type="button"
                    onClick={() => setActiveGateCode(gate.code)}
                    className={`text-left p-4 border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1e3a8a] text-white border-[#1e3a8a]'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-stone-500'
                    }`}
                  >
                    <span
                      className={`block font-mono text-xs tabular-nums mb-1 ${
                        isActive ? 'text-blue-200' : 'text-stone-500'
                      }`}
                    >
                      Cổng {gate.code}
                    </span>
                    <span className="font-serif text-base font-semibold">
                      {gate.stage}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 border border-stone-200 bg-white p-6 md:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-200">
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  Cổng {activeGate.code} · {activeGate.stage}
                </h3>
                <span className="text-xs font-medium text-[#1e3a8a]">
                  Chủ thể: {activeGate.owner}
                </span>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-1">
                  Điều kiện để đi tiếp
                </p>
                <p className="text-base font-medium text-stone-900">
                  {activeGate.condition}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-stone-700">
                {activeGate.detail}
              </p>

              <div className="pt-4 border-t border-stone-200 text-xs text-stone-500">
                Nguyên tắc bất biến của V4: tách biệt hoàn toàn giữa tác nhân đề xuất giả
                thuyết và quy trình xác nhận bằng phép đo độc lập.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Regulatory Capture Interactive Checklist & Verification Flags */}
      {activeTab === 'governance' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  10 câu hỏi kiểm tra đề xuất quản lý AI
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Đánh dấu các tiêu chí đã được làm rõ trong một dự luật hoặc tiêu chuẩn bạn
                  đang theo dõi.
                </p>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1e3a8a] whitespace-nowrap shrink-0">
                {checkedIds.length}/{REGULATORY_CHECKLIST.length} đạt
              </span>
            </div>

            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {REGULATORY_CHECKLIST.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className="w-full py-3.5 text-left flex items-start gap-3 hover:bg-stone-100/70 transition-colors cursor-pointer"
                  >
                    {checked ? (
                      <CheckSquare
                        className="w-4 h-4 text-[#1e3a8a] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="w-4 h-4 text-stone-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          checked ? 'text-stone-900' : 'text-stone-800'
                        }`}
                      >
                        {item.question}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">{item.purpose}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="text-xs font-medium text-stone-500 hover:text-stone-900 cursor-pointer"
              >
                Đặt lại bảng kiểm tra
              </button>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#f3f1ec] border border-stone-200 p-6 space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#9a3412]">
              Lưu ý xác minh · Mục 21.5 &amp; Mục 42
            </p>
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Điểm cần kiểm chứng trước khi trích dẫn như sự thật
            </h3>
            <ul className="space-y-3 text-sm leading-relaxed text-stone-700">
              {VERIFICATION_FLAGS_V4.map((flag, i) => (
                <li key={i} className="pb-3 border-b border-stone-300/70 last:border-b-0 last:pb-0">
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Full-Text Markdown Reader Modal */}
      {readerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Toàn văn Hồ sơ nghiên cứu AI V4"
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-[2px] flex justify-end"
          onClick={() => setReaderOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-[#faf9f7] h-full flex flex-col border-l border-stone-300 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4 bg-white">
              <div className="min-w-0">
                <p className="font-serif text-lg font-semibold text-stone-900 truncate">
                  Toàn văn Hồ sơ nghiên cứu AI — V4.0
                </p>
                <p className="text-xs text-stone-500">
                  Bản gốc Markdown · 25/12/2026
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={DOSSIER_URL}
                  download="Ho_so_nghien_cuu_AI_V4.md"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 border border-stone-300 hover:border-stone-600 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Tải .md
                </a>
                <button
                  type="button"
                  onClick={() => setReaderOpen(false)}
                  aria-label="Đóng trình đọc"
                  className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-sm cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="px-6 py-3 border-b border-stone-200 bg-[#f3f1ec] flex items-center gap-3">
              <Search className="w-4 h-4 text-stone-500 shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm trong toàn văn (ví dụ: AlphaDev, HLE, G1, model collapse, Anthropic)..."
                className="w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none"
              />
              {rawMarkdown && (
                <span className="font-mono text-xs tabular-nums text-stone-500 whitespace-nowrap shrink-0">
                  {filteredBlocks.length} mục
                </span>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8">
              {loadingDoc && (
                <p className="text-sm text-stone-600">Đang tải toàn văn hồ sơ…</p>
              )}
              {docError && (
                <p className="text-sm text-[#9a3412]">{docError}</p>
              )}
              {!loadingDoc && !docError && filteredBlocks.length === 0 && (
                <p className="text-sm text-stone-600">
                  Không tìm thấy mục nào khớp với từ khóa “{searchTerm}”.
                </p>
              )}
              {!loadingDoc && !docError && (
                <div className="space-y-8 max-w-[72ch]">
                  {filteredBlocks.map((block, idx) => {
                    const lines = block.split('\n');
                    const firstLine = lines[0];
                    const isHeading = /^##? /.test(firstLine);
                    const headingText = firstLine.replace(/^##? /, '');
                    const body = isHeading ? lines.slice(1).join('\n').trim() : block;
                    return (
                      <article key={idx} className="pb-6 border-b border-stone-200 last:border-b-0">
                        {isHeading && (
                          <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3 leading-snug">
                            {headingText}
                          </h3>
                        )}
                        <div className="whitespace-pre-wrap text-[14.5px] leading-[1.78] text-stone-800 font-sans">
                          {body}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
