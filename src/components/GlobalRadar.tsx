import { useMemo, useState } from 'react';
import { ExternalLink, ShieldAlert, TrendingDown, Globe } from 'lucide-react';
import {
  FAILURE_NODES,
  FAILURE_SIGNALS,
  MACRO_SIGNALS,
  RADAR_ACTORS,
  RadarCategory,
  RadarLens,
  SECURITY_NODES,
  SECURITY_SIGNALS
} from '../data/radarData';

const CATEGORY_TABS: { id: RadarCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (10)' },
  { id: 'models', label: 'Mô hình & Agent' },
  { id: 'infra', label: 'Hạ tầng & Chip' },
  { id: 'open', label: 'Mã nguồn mở' },
  { id: 'policy', label: 'Quản lý & An toàn' }
];

const LENS_TABS: { id: RadarLens; label: string; sub: string }[] = [
  { id: 'bigtech', label: 'Big Tech toàn cầu', sub: '10 đầu tàu' },
  { id: 'security', label: 'Chuyên bảo mật AI', sub: 'OWASP Agentic' },
  { id: 'failure', label: 'Chuyên lo hỏng AI', sub: '6 cơ chế suy giảm' }
];

export function GlobalRadar() {
  const [lens, setLens] = useState<RadarLens>('bigtech');

  // Lens 1: Big Tech state
  const [category, setCategory] = useState<RadarCategory>('all');
  const [selectedBigTechId, setSelectedBigTechId] = useState<string>('openai');

  // Lens 2: Security state
  const [selectedSecId, setSelectedSecId] = useState<string>('asi01');

  // Lens 3: Failure modes state
  const [selectedFailId, setSelectedFailId] = useState<string>('model-collapse');

  const visibleActors = useMemo(() => {
    if (category === 'all') return RADAR_ACTORS;
    return RADAR_ACTORS.filter((a) => a.category === category);
  }, [category]);

  const activeActor =
    visibleActors.find((a) => a.id === selectedBigTechId) ??
    RADAR_ACTORS.find((a) => a.id === selectedBigTechId) ??
    visibleActors[0];

  const activeSec =
    SECURITY_NODES.find((s) => s.id === selectedSecId) ?? SECURITY_NODES[0];

  const activeFail =
    FAILURE_NODES.find((f) => f.id === selectedFailId) ?? FAILURE_NODES[0];

  const handleCategoryChange = (next: RadarCategory) => {
    setCategory(next);
    if (next !== 'all') {
      const firstMatch = RADAR_ACTORS.find((a) => a.category === next);
      if (firstMatch) setSelectedBigTechId(firstMatch.id);
    }
  };

  const activeSignals =
    lens === 'bigtech'
      ? MACRO_SIGNALS
      : lens === 'security'
        ? SECURITY_SIGNALS
        : FAILURE_SIGNALS;

  const headingText =
    lens === 'bigtech'
      ? 'Đúc kết cục diện AI thế giới từ 10 đầu tàu công nghệ & pháp lý'
      : lens === 'security'
        ? 'Radar bảo mật: 8 lỗ hổng trọng yếu khi AI chuyển sang tác nhân tự chủ'
        : 'Radar lo hỏng AI: 6 cơ chế suy giảm âm thầm và lệch mục tiêu';

  return (
    <section
      id="radar-ai"
      className="bg-[#f3f1ec] border-y border-stone-200 py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
              02 · Trung tâm Radar AI · Cập nhật 25/12/2026
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
              {headingText}
            </h2>
          </div>

          {/* Primary Radar Lens Switcher */}
          <div
            role="tablist"
            aria-label="Chọn hệ radar chuyên biệt"
            className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/85 rounded-sm self-start lg:self-auto"
          >
            {LENS_TABS.map((tab) => {
              const active = lens === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setLens(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? tab.id === 'bigtech'
                        ? 'bg-white text-[#1e3a8a] shadow-sm'
                        : 'bg-white text-[#9a3412] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab.id === 'bigtech' && <Globe className="w-3.5 h-3.5" aria-hidden="true" />}
                  {tab.id === 'security' && <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />}
                  {tab.id === 'failure' && <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional sub-filter for Big Tech lens */}
        {lens === 'bigtech' && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-xs text-stone-500 mr-1">Lọc mảng:</span>
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-3 py-1 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === tab.id
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-[#faf9f7] text-stone-700 border-stone-300 hover:border-stone-500'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* 4 Key Signals Strip (adapts per lens) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-7 border-y border-stone-300/80 mb-10">
          {activeSignals.map((sig) => (
            <div key={`${lens}-${sig.index}`} className="space-y-1.5">
              <p
                className={`font-mono text-xs tabular-nums ${
                  lens === 'bigtech' ? 'text-[#1e3a8a]' : 'text-[#9a3412]'
                }`}
              >
                Tín hiệu {sig.index}
              </p>
              <h3 className="font-serif text-base font-semibold text-stone-900 leading-snug">
                {sig.title}
              </h3>
              <p className="text-xs leading-relaxed text-stone-600">
                {sig.detail}
              </p>
            </div>
          ))}
        </div>

        {/* LENS 1: BIG TECH GLOBAL */}
        {lens === 'bigtech' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#faf9f7] border border-stone-200 p-4 md:p-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-3">
                <span className="font-medium text-stone-800">
                  Bản đồ định vị chiến lược (chọn từng điểm để xem đúc kết)
                </span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                    Công nghệ / Hạ tầng
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9a3412]" />
                    Điểm nóng chính sách
                  </span>
                </div>
              </div>

              <div className="flex-1 flex items-center">
                <svg
                  viewBox="0 0 600 360"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Bản đồ radar chiến lược AI toàn cầu 2026"
                >
                  <circle cx="300" cy="180" r="148" fill="none" stroke="#e7e5e4" strokeWidth="1" />
                  <circle cx="300" cy="180" r="98" fill="none" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="300" cy="180" r="48" fill="none" stroke="#e7e5e4" strokeWidth="1" />
                  <line x1="36" y1="180" x2="564" y2="180" stroke="#d6d3d1" strokeWidth="1" />
                  <line x1="300" y1="26" x2="300" y2="334" stroke="#d6d3d1" strokeWidth="1" />

                  <text x="300" y="16" textAnchor="middle" fontSize="10" className="fill-stone-500 uppercase tracking-wider font-sans">
                    Tác nhân tự chủ · Quản trị &amp; Hệ sinh thái
                  </text>
                  <text x="300" y="350" textAnchor="middle" fontSize="10" className="fill-stone-500 uppercase tracking-wider font-sans">
                    Hạ tầng · Chip · Năng lượng &amp; Thiết bị
                  </text>
                  <text x="14" y="174" textAnchor="start" fontSize="10" className="fill-stone-500 font-sans">
                    Nền tảng đóng
                  </text>
                  <text x="586" y="174" textAnchor="end" fontSize="10" className="fill-stone-500 font-sans">
                    Mở / Biên
                  </text>

                  {RADAR_ACTORS.map((actor) => {
                    const isVisible = category === 'all' || actor.category === category;
                    const isSelected = actor.id === activeActor.id;
                    const fill = actor.isPolicyAlert ? '#9a3412' : '#1e3a8a';
                    return (
                      <g
                        key={actor.id}
                        onClick={() => setSelectedBigTechId(actor.id)}
                        className={`cursor-pointer transition-opacity duration-200 ${
                          isVisible ? 'opacity-100' : 'opacity-20'
                        }`}
                      >
                        {isSelected && (
                          <circle cx={actor.x} cy={actor.y} r="16" fill={fill} fillOpacity="0.14" stroke={fill} strokeWidth="1.2" />
                        )}
                        <circle cx={actor.x} cy={actor.y} r={isSelected ? 7.5 : 5.5} fill={fill} stroke="#faf9f7" strokeWidth="2" />
                        <text
                          x={actor.x}
                          y={actor.y + 21}
                          textAnchor="middle"
                          fontSize={isSelected ? '11.5' : '10.5'}
                          className={
                            isSelected
                              ? 'fill-stone-950 font-semibold font-sans'
                              : 'fill-stone-700 font-medium font-sans'
                          }
                        >
                          {actor.name === 'DeepSeek · Qwen · ByteDance' ? 'DeepSeek / Qwen' : actor.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="pt-3 mt-2 border-t border-stone-200 flex flex-wrap gap-2">
                {visibleActors.map((actor) => (
                  <button
                    key={actor.id}
                    type="button"
                    onClick={() => setSelectedBigTechId(actor.id)}
                    className={`px-2.5 py-1 text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      actor.id === activeActor.id
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                    }`}
                  >
                    {actor.name}
                  </button>
                ))}
              </div>
            </div>

            <article className="lg:col-span-5 bg-white border border-stone-200 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-semibold text-stone-900">{activeActor.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeActor.region}</span>
                  <span aria-hidden="true">·</span>
                  <span className={activeActor.isPolicyAlert ? 'text-[#9a3412] font-medium' : 'text-[#1e3a8a] font-medium'}>
                    {activeActor.categoryLabel}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-stone-900 leading-snug">
                  {activeActor.headline}
                </h3>
                <p className="text-sm leading-relaxed text-stone-700">{activeActor.summary}</p>
                <div className="pt-4 border-t border-stone-200">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
                    Động thái đáng chú ý nhất
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-stone-700">
                    {activeActor.keyMoves.map((m, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-stone-400 mt-0.5 shrink-0">0{i + 1}</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="pt-5 border-t border-stone-200 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#1e3a8a] mb-1">
                    Liên hệ trực tiếp với cuộc tranh luận &amp; Hồ sơ V4
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600">{activeActor.linkToDebate}</p>
                </div>
                <a
                  href={activeActor.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-[#1e3a8a] hover:underline underline-offset-4 transition-colors"
                >
                  <span>Nguồn đối chiếu: {activeActor.sourceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        )}

        {/* LENS 2: DEDICATED AI SECURITY RADAR */}
        {lens === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#faf9f7] border border-stone-200 p-4 md:p-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-3">
                <span className="font-medium text-stone-800">
                  Bản đồ bề mặt tấn công tác nhân AI (tham chiếu OWASP Agentic Top 10)
                </span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9a3412]" />
                    Rủi ro cao nhất
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                    Nghiêm trọng / Cao
                  </span>
                </div>
              </div>

              <div className="flex-1 flex items-center">
                <svg
                  viewBox="0 0 600 360"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Radar chuyên bảo mật AI theo khung OWASP Agentic"
                >
                  <circle cx="300" cy="180" r="148" fill="none" stroke="#e7e5e4" strokeWidth="1" />
                  <circle cx="300" cy="180" r="98" fill="none" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="300" cy="180" r="48" fill="none" stroke="#e7e5e4" strokeWidth="1" />
                  <line x1="36" y1="180" x2="564" y2="180" stroke="#d6d3d1" strokeWidth="1" />
                  <line x1="300" y1="26" x2="300" y2="334" stroke="#d6d3d1" strokeWidth="1" />

                  <text x="300" y="16" textAnchor="middle" fontSize="10" className="fill-stone-500 uppercase tracking-wider font-sans">
                    Chuỗi cung ứng · Đa tác nhân
                  </text>
                  <text x="300" y="350" textAnchor="middle" fontSize="10" className="fill-stone-500 uppercase tracking-wider font-sans">
                    Tác nhân đơn · Môi trường chạy cục bộ
                  </text>
                  <text x="14" y="174" textAnchor="start" fontSize="10" className="fill-stone-500 font-sans">
                    Đầu vào / Dữ liệu
                  </text>
                  <text x="586" y="174" textAnchor="end" fontSize="10" className="fill-stone-500 font-sans">
                    Hạ tầng / Thực thi
                  </text>

                  {SECURITY_NODES.map((node) => {
                    const isSelected = node.id === activeSec.id;
                    const fill = node.severity === 'Cao nhất' ? '#9a3412' : '#1e3a8a';
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedSecId(node.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle cx={node.x} cy={node.y} r="16" fill={fill} fillOpacity="0.14" stroke={fill} strokeWidth="1.2" />
                        )}
                        <circle cx={node.x} cy={node.y} r={isSelected ? 7.5 : 5.5} fill={fill} stroke="#faf9f7" strokeWidth="2" />
                        <text
                          x={node.x}
                          y={node.y + 21}
                          textAnchor="middle"
                          fontSize={isSelected ? '11' : '10.2'}
                          className={
                            isSelected
                              ? 'fill-stone-950 font-semibold font-sans'
                              : 'fill-stone-700 font-medium font-sans'
                          }
                        >
                          {node.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="pt-3 mt-2 border-t border-stone-200 flex flex-wrap gap-2">
                {SECURITY_NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedSecId(node.id)}
                    className={`px-2.5 py-1 text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      node.id === activeSec.id
                        ? 'bg-[#9a3412] text-white border-[#9a3412]'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                    }`}
                  >
                    <span className="font-mono mr-1.5">{node.code}</span>
                    {node.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <article className="lg:col-span-5 bg-white border border-stone-200 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-mono font-semibold text-stone-900">{activeSec.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSec.surface}</span>
                  <span aria-hidden="true">·</span>
                  <span className={activeSec.severity === 'Cao nhất' ? 'text-[#9a3412] font-medium' : 'text-[#1e3a8a] font-medium'}>
                    Mức độ: {activeSec.severity}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-stone-900 leading-snug">
                  {activeSec.name}
                </h3>

                <p className="text-sm leading-relaxed text-stone-700">{activeSec.mechanism}</p>

                <div className="py-3 px-4 bg-[#f3f1ec] border border-stone-200 text-xs leading-relaxed text-stone-700">
                  <span className="font-semibold text-stone-900 block mb-1">Tình huống thực tế điển hình</span>
                  {activeSec.example}
                </div>

                <div className="pt-2 border-t border-stone-200">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
                    Biện pháp chặn ở tầng kiến trúc
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-stone-700">
                    {activeSec.defenses.map((d, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-stone-400 mt-0.5 shrink-0">0{i + 1}</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-stone-200 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#9a3412] mb-1">
                    Liên hệ với cuộc tranh luận &amp; Hồ sơ V4
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600">{activeSec.linkToDebate}</p>
                </div>
                <a
                  href={activeSec.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-[#1e3a8a] hover:underline underline-offset-4 transition-colors"
                >
                  <span>Tham chiếu: {activeSec.sourceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        )}

        {/* LENS 3: DEDICATED AI FAILURE & DEGRADATION RADAR */}
        {lens === 'failure' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#faf9f7] border border-stone-200 p-4 md:p-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-3">
                <span className="font-medium text-stone-800">
                  Bản đồ 6 cơ chế hỏng ngầm &amp; suy giảm độ tin cậy (chọn từng điểm)
                </span>
                <span className="text-[#9a3412] font-medium">
                  Trọng tâm: lỗi âm thầm khó phát hiện
                </span>
              </div>

              <div className="flex-1 flex items-center">
                <svg
                  viewBox="0 0 600 360"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Radar chuyên lo hỏng AI gồm 6 cơ chế suy giảm hệ thống"
                >
                  <circle cx="300" cy="180" r="148" fill="none" stroke="#e7e5e4" strokeWidth="1" />
                  <circle cx="300" cy="180" r="98" fill="none" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="300" cy="180" r="48" fill="none" stroke="#e7e5e4" strokeWidth="1" />
                  <line x1="36" y1="180" x2="564" y2="180" stroke="#d6d3d1" strokeWidth="1" />
                  <line x1="300" y1="26" x2="300" y2="334" stroke="#d6d3d1" strokeWidth="1" />

                  {/* Subtle dependency arrows showing how failure modes reinforce each other */}
                  <line x1="472" y1="122" x2="184" y2="112" stroke="#9a3412" strokeOpacity="0.22" strokeDasharray="4 4" strokeWidth="1.2" />
                  <line x1="184" y1="112" x2="446" y2="250" stroke="#9a3412" strokeOpacity="0.22" strokeDasharray="4 4" strokeWidth="1.2" />
                  <line x1="344" y1="266" x2="472" y2="122" stroke="#9a3412" strokeOpacity="0.22" strokeDasharray="4 4" strokeWidth="1.2" />

                  <text x="300" y="16" textAnchor="middle" fontSize="10" className="fill-stone-500 uppercase tracking-wider font-sans">
                    Lỗi ngầm · Khó nhận biết ngay
                  </text>
                  <text x="300" y="350" textAnchor="middle" fontSize="10" className="fill-stone-500 uppercase tracking-wider font-sans">
                    Biểu hiện rõ · Hỏng qua tương tác &amp; lặp
                  </text>
                  <text x="14" y="174" textAnchor="start" fontSize="10" className="fill-stone-500 font-sans">
                    Nội tại mô hình
                  </text>
                  <text x="586" y="174" textAnchor="end" fontSize="10" className="fill-stone-500 font-sans">
                    Vòng lặp dữ liệu
                  </text>

                  {FAILURE_NODES.map((node) => {
                    const isSelected = node.id === activeFail.id;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedFailId(node.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle cx={node.x} cy={node.y} r="17" fill="#9a3412" fillOpacity="0.14" stroke="#9a3412" strokeWidth="1.2" />
                        )}
                        <circle cx={node.x} cy={node.y} r={isSelected ? 7.5 : 5.5} fill="#9a3412" stroke="#faf9f7" strokeWidth="2" />
                        <text
                          x={node.x}
                          y={node.y + 21}
                          textAnchor="middle"
                          fontSize={isSelected ? '11.2' : '10.2'}
                          className={
                            isSelected
                              ? 'fill-stone-950 font-semibold font-sans'
                              : 'fill-stone-700 font-medium font-sans'
                          }
                        >
                          {node.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="pt-3 mt-2 border-t border-stone-200 flex flex-wrap gap-2">
                {FAILURE_NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedFailId(node.id)}
                    className={`px-2.5 py-1 text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      node.id === activeFail.id
                        ? 'bg-[#9a3412] text-white border-[#9a3412]'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                    }`}
                  >
                    {node.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <article className="lg:col-span-5 bg-white border border-stone-200 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-semibold text-stone-900">{activeFail.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9a3412] font-medium">{activeFail.riskTag}</span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-stone-900 leading-snug">
                  {activeFail.name}
                </h3>

                <p className="text-sm leading-relaxed text-stone-700">{activeFail.mechanism}</p>

                <div className="pt-4 border-t border-stone-200">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
                    Dấu hiệu cảnh báo sớm
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-stone-700">
                    {activeFail.warningSigns.map((w, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-stone-400 mt-0.5 shrink-0">0{i + 1}</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-3 px-4 bg-[#f3f1ec] border border-stone-200 text-xs leading-relaxed text-stone-700">
                  <span className="font-semibold text-stone-900 block mb-1">Cách phòng vệ &amp; kiểm chứng</span>
                  {activeFail.mitigation}
                </div>
              </div>

              <div className="pt-5 border-t border-stone-200 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#9a3412] mb-1">
                    Liên hệ trực tiếp với cuộc tranh luận &amp; Hồ sơ V4
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600">{activeFail.linkToDebate}</p>
                </div>
                {activeFail.sourceUrl.startsWith('#') ? (
                  <a
                    href={activeFail.sourceUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-[#1e3a8a] hover:underline underline-offset-4 transition-colors"
                  >
                    <span>Xem trực tiếp: {activeFail.sourceLabel}</span>
                  </a>
                ) : (
                  <a
                    href={activeFail.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-[#1e3a8a] hover:underline underline-offset-4 transition-colors"
                  >
                    <span>Nguồn nghiên cứu: {activeFail.sourceLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </div>
        )}

        <p className="text-xs text-stone-500 mt-6 leading-relaxed">
          Ghi chú phương pháp: Đường nét đứt trên Radar lo hỏng AI minh họa mối liên hệ
          tương tác giữa các kiểu lỗi (ví dụ vòng lặp xác nhận đẩy nhanh model collapse,
          tự tin sai che lấp lách hàm thưởng). Dữ liệu tổng hợp đến 25/12/2026 nhằm mục
          đích phân tích cấu trúc, không thay thế kiểm toán an toàn chuyên biệt.
        </p>
      </div>
    </section>
  );
}
