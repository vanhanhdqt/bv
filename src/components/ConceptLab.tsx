import { useMemo, useState } from 'react';
import { RefreshCw, RotateCcw } from 'lucide-react';
import { ROOT_SOLUTIONS, TEMPERATURE_PRESETS } from '../data/debateData';

type LabTab = 'temperature' | 'drift' | 'solutions';

function computeSoftmax(logits: number[], temperature: number): number[] {
  if (temperature <= 0.05) {
    const maxLogit = Math.max(...logits);
    const maxIdx = logits.indexOf(maxLogit);
    return logits.map((_, i) => (i === maxIdx ? 1 : 0));
  }
  const scaled = logits.map((z) => z / temperature);
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - maxVal));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

function computeEntropy(probs: number[]): number {
  return probs.reduce((acc, p) => (p > 1e-9 ? acc - p * Math.log2(p) : acc), 0);
}

interface SampleRecord {
  token: string;
  prob: number;
  temp: number;
}

const DRIFT_DATA = [
  { gen: 'Gốc', surface: 4, root: 4, note: 'Dữ liệu thực tế do con người xác minh.' },
  { gen: 'Đời 1', surface: 11, root: 6, note: 'Thêm bộ lọc đầu ra để che lỗi rõ rệt.' },
  { gen: 'Đời 2', surface: 24, root: 7, note: 'Dữ liệu tổng hợp mang theo sai lệch ngầm.' },
  { gen: 'Đời 3', surface: 43, root: 8, note: 'Vùng chưa giải mã bắt đầu tự khuếch đại.' },
  { gen: 'Đời 4', surface: 67, root: 9, note: 'Mất neo thực tế nếu không ngắt vòng lặp.' }
];

export function ConceptLab() {
  const [activeTab, setActiveTab] = useState<LabTab>('temperature');

  // Lab 1: Temperature & Softmax
  const [presetId, setPresetId] = useState<string>(TEMPERATURE_PRESETS[0].id);
  const [temperature, setTemperature] = useState<number>(0.7);
  const [samples, setSamples] = useState<SampleRecord[]>([]);

  const preset =
    TEMPERATURE_PRESETS.find((p) => p.id === presetId) ?? TEMPERATURE_PRESETS[0];

  const probs = useMemo(
    () =>
      computeSoftmax(
        preset.tokens.map((t) => t.logit),
        temperature
      ),
    [preset, temperature]
  );

  const entropy = useMemo(() => computeEntropy(probs), [probs]);

  const handleSample = () => {
    const r = Math.random();
    let cumulative = 0;
    let chosenIdx = probs.length - 1;
    for (let i = 0; i < probs.length; i++) {
      cumulative += probs[i];
      if (r <= cumulative) {
        chosenIdx = i;
        break;
      }
    }
    const chosen = preset.tokens[chosenIdx];
    setSamples((prev) =>
      [{ token: chosen.token, prob: probs[chosenIdx], temp: temperature }, ...prev].slice(
        0,
        8
      )
    );
  };

  // Lab 2: Recursive self-training drift
  const [generationIdx, setGenerationIdx] = useState<number>(2);
  const [strategy, setStrategy] = useState<'surface' | 'root'>('surface');

  // Lab 3: 3 Root engineering solutions
  const [solutionId, setSolutionId] = useState<string>(ROOT_SOLUTIONS[0].id);
  const activeSolution =
    ROOT_SOLUTIONS.find((s) => s.id === solutionId) ?? ROOT_SOLUTIONS[0];

  return (
    <section
      id="thi-nghiem"
      className="bg-[#f3f1ec] border-y border-stone-200 py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
              04 · Phòng thí nghiệm trực quan
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
              Tự kiểm chứng các cơ chế được nêu trong tranh luận
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Chọn thí nghiệm"
            className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/80 rounded-sm self-start md:self-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'temperature'}
              onClick={() => setActiveTab('temperature')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'temperature'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Xác suất &amp; temperature
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'drift'}
              onClick={() => setActiveTab('drift')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'drift'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Tự huấn luyện nhiều đời
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'solutions'}
              onClick={() => setActiveTab('solutions')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'solutions'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Ba giải pháp gốc rễ
            </button>
          </div>
        </div>

        {/* Lab 1: Softmax & Temperature Explorer */}
        {activeTab === 'temperature' && (
          <div className="bg-[#faf9f7] border border-stone-200 p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-medium text-stone-500 mb-3">
                    Chọn câu mở đầu (trích từ mạch tranh luận)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TEMPERATURE_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setPresetId(p.id);
                          setSamples([]);
                        }}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          presetId === p.id
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200">
                  <div className="flex items-baseline justify-between mb-3">
                    <label
                      htmlFor="temperature-slider"
                      className="text-sm font-medium text-stone-900"
                    >
                      Độ lệch lấy mẫu (temperature)
                    </label>
                    <span className="font-mono text-lg font-medium tabular-nums text-[#1e3a8a]">
                      {temperature.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="temperature-slider"
                    type="range"
                    min={0}
                    max={1.8}
                    step={0.05}
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="editorial-range"
                  />
                  <div className="flex justify-between text-xs text-stone-500 mt-2 font-mono tabular-nums">
                    <span>0.00 · Tất định</span>
                    <span>0.70 · Cân bằng</span>
                    <span>1.80 · Mở rộng</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200 grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-stone-500 mb-1">Độ bất định (entropy)</p>
                    <p className="font-mono text-xl font-medium tabular-nums text-stone-900">
                      {entropy.toFixed(2)} bit
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 mb-1">Chế độ phân phối</p>
                    <p className="text-sm font-medium text-stone-900 mt-1">
                      {temperature <= 0.05
                        ? 'Luôn chọn từ cao nhất'
                        : temperature < 0.9
                          ? 'Ưu tiên mạch quen thuộc'
                          : 'Trải rộng các nhánh ít gặp'}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSample}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    Lấy mẫu từ tiếp theo
                  </button>
                  <button
                    type="button"
                    onClick={() => setSamples([])}
                    disabled={samples.length === 0}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Xóa lịch sử
                  </button>
                </div>

                <p className="text-xs leading-relaxed text-stone-600">
                  Minh họa công thức softmax thực tế: cùng một bộ trọng số cố định,
                  thay đổi temperature không khiến mô hình “đoán mò” mà chỉ làm phẳng
                  hoặc dốc phân phối xác suất khi chọn từ.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="pb-4 border-b border-stone-200">
                  <p className="text-xs text-stone-500 mb-1">Câu ngữ cảnh đầu vào</p>
                  <p className="font-serif text-xl md:text-2xl text-stone-900">
                    “{preset.prompt}{' '}
                    <span className="text-[#1e3a8a] underline decoration-1 underline-offset-4">
                      {samples[0]?.token ?? '…'}
                    </span>
                    ”
                  </p>
                </div>

                <div className="space-y-4">
                  {preset.tokens.map((item, idx) => {
                    const p = probs[idx];
                    const percent = p * 100;
                    const isTop = p === Math.max(...probs);
                    return (
                      <div key={item.token}>
                        <div className="flex items-baseline justify-between gap-4 mb-1.5">
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span className="text-sm font-semibold text-stone-900 whitespace-nowrap">
                              {item.token}
                            </span>
                            <span className="text-xs text-stone-500 truncate">
                              {item.note}
                            </span>
                          </div>
                          <div className="flex items-baseline gap-3 font-mono text-xs tabular-nums shrink-0">
                            <span className="text-stone-400">
                              logit {item.logit.toFixed(2)}
                            </span>
                            <span
                              className={`w-14 text-right font-medium ${
                                isTop ? 'text-[#1e3a8a]' : 'text-stone-700'
                              }`}
                            >
                              {percent.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                        <div className="h-2.5 w-full bg-stone-200/80 overflow-hidden">
                          <div
                            className={`h-full transition-[width] duration-200 ease-out ${
                              isTop ? 'bg-[#1e3a8a]' : 'bg-stone-500'
                            }`}
                            style={{ width: `${Math.max(percent, 0.4)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {samples.length > 0 && (
                  <div className="pt-5 border-t border-stone-200">
                    <p className="text-xs font-medium text-stone-500 mb-3">
                      Các lần lấy mẫu gần nhất (mới nhất bên trái)
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone-700">
                      {samples.map((s, i) => (
                        <span key={i} className="inline-flex items-baseline gap-1.5">
                          <strong className="font-medium text-stone-900">
                            {s.token}
                          </strong>
                          <span className="font-mono tabular-nums text-stone-500">
                            ({(s.prob * 100).toFixed(0)}% · T={s.temp.toFixed(2)})
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Lab 2: Traditional Code vs. Self-Growing Weights & Recursive Drift */}
        {activeTab === 'drift' && (
          <div className="bg-[#faf9f7] border border-stone-200 p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-medium text-stone-500 mb-3">
                    Chọn hướng xử lý sai lệch (Ý kiến 04)
                  </p>
                  <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-sm w-fit">
                    <button
                      type="button"
                      onClick={() => setStrategy('surface')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        strategy === 'surface'
                          ? 'bg-white text-stone-900 shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      Vá bộ lọc bề mặt
                    </button>
                    <button
                      type="button"
                      onClick={() => setStrategy('root')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        strategy === 'root'
                          ? 'bg-white text-stone-900 shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      Kiểm chứng gốc rễ
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200">
                  <p className="text-xs font-medium text-stone-500 mb-3">
                    Chọn thế hệ huấn luyện để soi xét
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {DRIFT_DATA.map((d, idx) => (
                      <button
                        key={d.gen}
                        type="button"
                        onClick={() => setGenerationIdx(idx)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          generationIdx === idx
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                        }`}
                      >
                        {d.gen}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium text-stone-900">
                      Mức tích tụ sai lệch minh họa ({DRIFT_DATA[generationIdx].gen})
                    </span>
                    <span className="font-mono text-xl font-medium tabular-nums text-[#1e3a8a]">
                      {strategy === 'surface'
                        ? DRIFT_DATA[generationIdx].surface
                        : DRIFT_DATA[generationIdx].root}
                      %
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-stone-700">
                    {DRIFT_DATA[generationIdx].note}
                  </p>
                  <p className="text-xs leading-relaxed text-stone-500">
                    Lưu ý: Biểu đồ minh họa logic kỹ thuật trong Ý kiến 04 — không phải
                    số liệu đo lường thực nghiệm của một mô hình cụ thể nào.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 grid grid-cols-2 gap-4 text-xs leading-relaxed">
                  <div>
                    <p className="font-semibold text-stone-900 mb-1">
                      Phần mềm đóng khung
                    </p>
                    <p className="text-stone-600">
                      Mỗi nhánh logic nằm trong dòng code rõ ràng. Khi có lỗi, kỹ sư mở
                      đúng hàm và sửa tận gốc.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 mb-1">
                      Mạng trọng số tự lớn
                    </p>
                    <p className="text-stone-600">
                      Hành vi phân tán trong hàng tỷ trọng số. Vá đầu ra chỉ che triệu
                      chứng ở lớp ngoài cùng.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="border border-stone-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-6">
                    <span className="font-medium text-stone-900">
                      Đường cong sai lệch ngầm qua các thế hệ tự sinh dữ liệu
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-[2px] bg-[#9a3412]" />
                        Vá bề mặt
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-[2px] bg-[#1e3a8a]" />
                        Kiểm chứng gốc rễ
                      </span>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 560 240"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Biểu đồ minh họa sai lệch tích tụ qua các thế hệ huấn luyện"
                  >
                    {[0, 25, 50, 75].map((tick) => {
                      const y = 200 - (tick / 80) * 170;
                      return (
                        <g key={tick}>
                          <line
                            x1="44"
                            y1={y}
                            x2="536"
                            y2={y}
                            stroke="#e7e5e4"
                            strokeWidth="1"
                          />
                          <text
                            x="36"
                            y={y + 4}
                            textAnchor="end"
                            className="fill-stone-400 font-mono"
                            fontSize="10"
                          >
                            {tick}%
                          </text>
                        </g>
                      );
                    })}

                    <polyline
                      fill="none"
                      stroke="#9a3412"
                      strokeWidth={strategy === 'surface' ? '2.5' : '1.5'}
                      strokeOpacity={strategy === 'surface' ? 1 : 0.4}
                      points={DRIFT_DATA.map((d, i) => {
                        const x = 64 + i * 114;
                        const y = 200 - (d.surface / 80) * 170;
                        return `${x},${y}`;
                      }).join(' ')}
                    />

                    <polyline
                      fill="none"
                      stroke="#1e3a8a"
                      strokeWidth={strategy === 'root' ? '2.5' : '1.5'}
                      strokeOpacity={strategy === 'root' ? 1 : 0.4}
                      points={DRIFT_DATA.map((d, i) => {
                        const x = 64 + i * 114;
                        const y = 200 - (d.root / 80) * 170;
                        return `${x},${y}`;
                      }).join(' ')}
                    />

                    {DRIFT_DATA.map((d, i) => {
                      const x = 64 + i * 114;
                      const ySurf = 200 - (d.surface / 80) * 170;
                      const yRoot = 200 - (d.root / 80) * 170;
                      const isActive = i === generationIdx;
                      return (
                        <g
                          key={d.gen}
                          className="cursor-pointer"
                          onClick={() => setGenerationIdx(i)}
                        >
                          {isActive && (
                            <line
                              x1={x}
                              y1="20"
                              x2={x}
                              y2="200"
                              stroke="#d6d3d1"
                              strokeDasharray="3 3"
                              strokeWidth="1"
                            />
                          )}
                          <circle
                            cx={x}
                            cy={ySurf}
                            r={isActive && strategy === 'surface' ? 6 : 3.5}
                            fill="#9a3412"
                            fillOpacity={strategy === 'surface' ? 1 : 0.45}
                          />
                          <circle
                            cx={x}
                            cy={yRoot}
                            r={isActive && strategy === 'root' ? 6 : 3.5}
                            fill="#1e3a8a"
                            fillOpacity={strategy === 'root' ? 1 : 0.45}
                          />
                          <text
                            x={x}
                            y="224"
                            textAnchor="middle"
                            fontSize="11"
                            className={
                              isActive
                                ? 'fill-stone-900 font-semibold'
                                : 'fill-stone-500'
                            }
                          >
                            {d.gen}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lab 3: Three Root Engineering Solutions & Skeptical Pushback */}
        {activeTab === 'solutions' && (
          <div className="bg-[#faf9f7] border border-stone-200 p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 divide-y divide-stone-200 border-y border-stone-200">
                {ROOT_SOLUTIONS.map((sol) => {
                  const isActive = sol.id === activeSolution.id;
                  return (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => setSolutionId(sol.id)}
                      className={`w-full text-left py-5 px-3 transition-colors cursor-pointer ${
                        isActive ? 'bg-[#f3f1ec]' : 'hover:bg-stone-100/70'
                      }`}
                    >
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="font-mono text-xs tabular-nums text-[#1e3a8a]">
                          {sol.number}
                        </span>
                        <span className="font-serif text-lg font-semibold text-stone-900">
                          {sol.title}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 pl-7">
                        {sol.englishTerm}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-2">
                    Giải pháp {activeSolution.number} · {activeSolution.englishTerm}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-stone-900 mb-3">
                    {activeSolution.title}
                  </h3>
                  <p className="text-base leading-relaxed text-stone-800">
                    {activeSolution.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
                  <div>
                    <p className="text-xs font-semibold text-stone-900 mb-2">
                      Cơ chế thực thi
                    </p>
                    <p className="text-sm leading-relaxed text-stone-600">
                      {activeSolution.mechanism}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#9a3412] mb-2">
                      Điểm nghẽn cuộc đua
                    </p>
                    <p className="text-sm leading-relaxed text-stone-600">
                      {activeSolution.raceBottleneck}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1e3a8a] mb-2">
                      Phản biện thực tiễn
                    </p>
                    <p className="text-sm leading-relaxed text-stone-600">
                      {activeSolution.skepticPushback}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
