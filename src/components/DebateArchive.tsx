import { useMemo, useState } from 'react';
import { Bookmark, CornerDownRight, MessageSquare, ThumbsUp } from 'lucide-react';
import { DebateComment } from '../data/debateData';

type SortMode = 'all' | 'popular' | 'chronological';

interface DebateArchiveProps {
  comments: DebateComment[];
  selectedId: string;
  onSelectComment: (id: string) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  endorsedIds: string[];
  onToggleEndorse: (id: string) => void;
  onReplyToComment: (comment: DebateComment) => void;
}

export function DebateArchive({
  comments,
  selectedId,
  onSelectComment,
  bookmarkedIds,
  onToggleBookmark,
  endorsedIds,
  onToggleEndorse,
  onReplyToComment
}: DebateArchiveProps) {
  const [sortMode, setSortMode] = useState<SortMode>('all');

  const orderedComments = useMemo(() => {
    const copy = [...comments];
    if (sortMode === 'popular') {
      return copy.sort((a, b) => b.likes - a.likes);
    }
    if (sortMode === 'chronological') {
      return copy.sort((a, b) => a.sortOrder - b.sortOrder);
    }
    return copy;
  }, [comments, sortMode]);

  const activeComment =
    comments.find((c) => c.id === selectedId) ?? orderedComments[0];

  return (
    <section
      id="thao-luan"
      className="max-w-[1200px] mx-auto px-6 py-20 border-t border-stone-200"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
            01 · Hồ sơ nguyên văn
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
            Bốn ý kiến cốt lõi và chú giải bên lề
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Sắp xếp ý kiến"
          className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-sm self-start md:self-auto"
        >
          <button
            role="tab"
            type="button"
            aria-selected={sortMode === 'all'}
            onClick={() => setSortMode('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sortMode === 'all'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Thứ tự gốc
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={sortMode === 'popular'}
            onClick={() => setSortMode('popular')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sortMode === 'popular'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Nổi bật nhất
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={sortMode === 'chronological'}
            onClick={() => setSortMode('chronological')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sortMode === 'chronological'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Dòng thời gian
          </button>
        </div>
      </div>

      {/* Asymmetric 70/30 editorial reading canvas with margin notes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 divide-y divide-stone-200 border-y border-stone-200">
          {orderedComments.map((comment) => {
            const isSelected = comment.id === activeComment.id;
            const isBookmarked = bookmarkedIds.includes(comment.id);
            const isEndorsed = endorsedIds.includes(comment.id);
            const displayLikes = comment.likes + (isEndorsed ? 1 : 0);

            return (
              <article
                key={comment.id}
                onClick={() => onSelectComment(comment.id)}
                className={`py-10 px-4 -mx-4 transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#f3f1ec]' : 'hover:bg-stone-100/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-stone-900">
                      {comment.indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{comment.timestamp}</span>
                    <span aria-hidden="true">·</span>
                    <span>{comment.stanceLabel}</span>
                    {comment.replyTo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#1e3a8a]">
                          <CornerDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                          Trả lời đến {comment.replyTo}
                        </span>
                      </>
                    )}
                  </div>
                  <span className="text-xs font-mono tabular-nums text-stone-500">
                    {isSelected ? 'Đang xem chú giải' : 'Chọn để xem chú giải'}
                  </span>
                </div>

                <h3 className="font-serif text-xl md:text-2xl font-semibold text-stone-900 mb-4 leading-snug">
                  {comment.title}
                </h3>

                <div className="space-y-4 text-[15px] md:text-base leading-[1.78] text-stone-800 max-w-[68ch]">
                  {comment.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div
                  className="mt-6 pt-4 border-t border-stone-200/80 flex flex-wrap items-center gap-6"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onToggleEndorse(comment.id)}
                    aria-pressed={isEndorsed}
                    className={`inline-flex items-center gap-2 text-xs font-medium py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isEndorsed
                        ? 'text-[#1e3a8a]'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="tabular-nums">Đồng tình ({displayLikes})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(comment.id)}
                    aria-pressed={isBookmarked}
                    className={`inline-flex items-center gap-2 text-xs font-medium py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isBookmarked
                        ? 'text-[#1e3a8a]'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isBookmarked ? 'Đã lưu' : 'Lưu ý kiến'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onReplyToComment(comment)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#1e3a8a] py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Phản hồi luận điểm này</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sticky editorial margin rail */}
        <aside
          aria-label="Chú giải bên lề"
          className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
        >
          <div className="border-t border-b border-stone-900 py-5">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-2">
              Chú giải bên lề · {activeComment.indexLabel}
            </p>
            <h4 className="font-serif text-lg font-semibold text-stone-900 leading-snug mb-3">
              Luận điểm trọng tâm
            </h4>
            <p className="text-sm leading-relaxed text-stone-700">
              {activeComment.coreThesis}
            </p>
          </div>

          <div className="pb-5 border-b border-stone-200">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
              Cặp đối lập chính
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-medium mb-2">
              <div className="py-2 px-3 bg-stone-100 text-stone-800 border border-stone-200">
                {activeComment.keyDistinction.leftLabel}
              </div>
              <div className="py-2 px-3 bg-[#1e3a8a]/5 text-[#1e3a8a] border border-[#1e3a8a]/25">
                {activeComment.keyDistinction.rightLabel}
              </div>
            </div>
            <p className="text-xs leading-relaxed text-stone-600 mt-2">
              {activeComment.keyDistinction.summary}
            </p>
          </div>

          <div className="space-y-4 pb-5 border-b border-stone-200">
            {activeComment.marginNotes.map((note, idx) => (
              <div key={idx}>
                <p className="text-xs font-semibold text-stone-900 mb-1">
                  {note.heading}
                </p>
                <p className="text-sm leading-relaxed text-stone-600">
                  {note.body}
                </p>
              </div>
            ))}
          </div>

          <div className="py-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#1e3a8a] mb-2">
              Câu hỏi mở cho cuộc tranh luận
            </p>
            <p className="font-serif italic text-base leading-relaxed text-stone-800">
              “{activeComment.openQuestion}”
            </p>
          </div>

          {bookmarkedIds.length > 0 && (
            <div className="pt-4 border-t border-stone-200 text-xs text-stone-600">
              Bạn đang lưu{' '}
              <span className="font-mono font-medium tabular-nums text-stone-900">
                {bookmarkedIds.length}
              </span>{' '}
              ý kiến trong hồ sơ đọc cá nhân (lưu cục bộ trên trình duyệt).
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
