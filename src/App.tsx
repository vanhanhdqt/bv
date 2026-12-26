import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { DEBATE_COMMENTS, DebateComment } from './data/debateData';
import { Header } from './components/Header';
import { DebateArchive } from './components/DebateArchive';
import { GlobalRadar } from './components/GlobalRadar';
import { ResearchDossier } from './components/ResearchDossier';
import { ConceptLab } from './components/ConceptLab';
import { ReasoningAuditLab } from './components/ReasoningAuditLab';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { ReplyComposer, SavedDraft } from './components/ReplyComposer';

const HERO_IMAGE = '/src/assets/images/hero_editorial_debate_1798206481807.jpg';

const STORAGE_KEYS = {
  bookmarks: 'ai_debate_bookmarks_v1',
  endorsed: 'ai_debate_endorsed_v1',
  drafts: 'ai_debate_drafts_v1'
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>(DEBATE_COMMENTS[0].id);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [endorsedIds, setEndorsedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.endorsed, [])
  );
  const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>(() =>
    readStorage<SavedDraft[]>(STORAGE_KEYS.drafts, [])
  );
  const [draftTarget, setDraftTarget] = useState<string>('Thái Thông');
  const [draftText, setDraftText] = useState<string>('');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.bookmarks,
        JSON.stringify(bookmarkedIds)
      );
    } catch {
      // Ignore quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.endorsed,
        JSON.stringify(endorsedIds)
      );
    } catch {
      // Ignore quota errors
    }
  }, [endorsedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.drafts,
        JSON.stringify(savedDrafts)
      );
    } catch {
      // Ignore quota errors
    }
  }, [savedDrafts]);

  const scrollToComposer = () => {
    const el = document.getElementById('phan-hoi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleEndorse = (id: string) => {
    setEndorsedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReplyToComment = (comment: DebateComment) => {
    setSelectedId(comment.id);
    setDraftTarget(comment.replyTo ?? 'Thảo luận chung');
    setDraftText(
      `Về luận điểm “${comment.title.toLowerCase()}”: `
    );
    scrollToComposer();
  };

  const handleSaveDraft = (draft: SavedDraft) => {
    setSavedDrafts((prev) => [draft, ...prev]);
  };

  const handleDeleteDraft = (id: string) => {
    setSavedDrafts((prev) => prev.filter((d) => d.id !== id));
  };

  const totalVotes =
    DEBATE_COMMENTS.reduce((acc, c) => acc + c.likes, 0) + endorsedIds.length;

  return (
    <div id="top" className="min-h-screen bg-[#faf9f7] text-stone-900">
      <Header onComposeClick={scrollToComposer} />

      <main>
        {/* Editorial Broadsheet Hero */}
        <section className="max-w-[1200px] mx-auto px-6 pt-14 pb-16 md:pt-20 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-5">
                  Hồ sơ chuyên đề · 23–25 tháng 12
                </p>
                <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold text-stone-900 leading-[1.12] tracking-tight mb-6 [text-wrap:balance]">
                  Xác suất có trọng số, trải nghiệm đời thật và ranh giới của AI
                </h1>
                <p className="text-base md:text-lg leading-[1.7] text-stone-700 max-w-[56ch] mb-8">
                  Tập hợp và mổ xẻ bốn ý kiến tranh luận xoay quanh câu hỏi lớn: AI chỉ
                  đang khuếch đại tốc độ tổ hợp ký hiệu hay đang mở ra một cơ chế trí
                  tuệ mới đòi hỏi giải mã từ gốc rễ?
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#thao-luan"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Đọc toàn bộ thảo luận
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#ho-so-v4"
                    className="px-5 py-2.5 text-sm font-medium text-stone-800 border border-stone-300 hover:border-stone-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    Xem hồ sơ nghiên cứu V4
                  </a>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-6 flex flex-col">
              <div className="flex-1 min-h-[280px] bg-stone-200 overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Lăng kính thủy tinh khúc xạ ánh sáng đặt cạnh quả cân đồng cổ và giấy kẻ ô trên mặt đá vôi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-stone-500 mt-3">
                Hình 1 — Các quả cân đồng (trọng số) và lăng kính ánh sáng gợi nhắc
                khác biệt giữa tính toán xác suất có cấu trúc với chiêm nghiệm chủ quan.
              </figcaption>
            </figure>
          </div>

          {/* Full-width archival summary strip below the hero split */}
          <dl className="mt-14 pt-6 border-t border-stone-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <dt className="text-xs text-stone-500 mb-1">Số ý kiến nguyên văn</dt>
              <dd className="font-mono text-lg font-medium tabular-nums text-stone-900">
                04
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 mb-1">Tổng lượt đồng tình</dt>
              <dd className="font-mono text-lg font-medium tabular-nums text-stone-900">
                {totalVotes}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 mb-1">Hồ sơ nghiên cứu</dt>
              <dd className="font-mono text-lg font-medium tabular-nums text-stone-900">
                V4.0
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 mb-1">Nghiên cứu dẫn chiếu</dt>
              <dd className="font-mono text-lg font-medium tabular-nums text-stone-900">
                06
              </dd>
            </div>
          </dl>
        </section>

        <DebateArchive
          comments={DEBATE_COMMENTS}
          selectedId={selectedId}
          onSelectComment={setSelectedId}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          endorsedIds={endorsedIds}
          onToggleEndorse={handleToggleEndorse}
          onReplyToComment={handleReplyToComment}
        />

        <GlobalRadar />

        <ResearchDossier />

        <ConceptLab />

        <ReasoningAuditLab />

        <ComparisonMatrix />

        <ReplyComposer
          draftTarget={draftTarget}
          onDraftTargetChange={setDraftTarget}
          draftText={draftText}
          onDraftTextChange={setDraftText}
          savedDrafts={savedDrafts}
          onSaveDraft={handleSaveDraft}
          onDeleteDraft={handleDeleteDraft}
        />
      </main>

      <footer className="border-t border-stone-200 bg-[#faf9f7] py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <p className="font-serif text-sm text-stone-800">
            Diễn đàn AI · Hồ sơ tranh luận cộng đồng
          </p>
          <p>
            Toàn bộ ghi chú, dấu trang và bản nháp được lưu cục bộ trên trình duyệt của
            bạn.
          </p>
        </div>
      </footer>
    </div>
  );
}
