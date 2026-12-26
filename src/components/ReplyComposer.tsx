import { useEffect, useState } from 'react';
import { Check, Copy, Save, Trash2 } from 'lucide-react';
import { REPLY_TEMPLATES } from '../data/debateData';

export interface SavedDraft {
  id: string;
  target: string;
  text: string;
  createdAt: string;
}

interface ReplyComposerProps {
  draftTarget: string;
  onDraftTargetChange: (target: string) => void;
  draftText: string;
  onDraftTextChange: (text: string) => void;
  savedDrafts: SavedDraft[];
  onSaveDraft: (draft: SavedDraft) => void;
  onDeleteDraft: (id: string) => void;
}

export function ReplyComposer({
  draftTarget,
  onDraftTargetChange,
  draftText,
  onDraftTextChange,
  savedDrafts,
  onSaveDraft,
  onDeleteDraft
}: ReplyComposerProps) {
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  useEffect(() => {
    if (!savedNotice) return;
    const t = window.setTimeout(() => setSavedNotice(false), 2000);
    return () => window.clearTimeout(t);
  }, [savedNotice]);

  const wordCount = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    if (!draftText.trim()) return;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleSave = () => {
    if (!draftText.trim()) return;
    const now = new Date();
    const formatted = now.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit'
    });
    onSaveDraft({
      id: `${Date.now()}`,
      target: draftTarget,
      text: draftText.trim(),
      createdAt: formatted
    });
    setSavedNotice(true);
  };

  return (
    <section
      id="phan-hoi"
      className="bg-[#faf9f7] py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
            07 · Bàn soạn thảo ý kiến
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
            Soạn lời phản hồi súc tích cho cuộc thảo luận
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-stone-200 p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label
                  htmlFor="reply-target"
                  className="text-xs font-medium text-stone-600 whitespace-nowrap"
                >
                  Trả lời đến
                </label>
                <select
                  id="reply-target"
                  value={draftTarget}
                  onChange={(e) => onDraftTargetChange(e.target.value)}
                  className="px-3 py-1.5 text-sm bg-white border border-stone-300 text-stone-900 rounded-sm focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
                >
                  <option value="Thái Thông">Thái Thông</option>
                  <option value="wtjxdd7brb">wtjxdd7brb</option>
                  <option value="Thảo luận chung">Thảo luận chung</option>
                </select>
              </div>
              <p className="text-xs font-mono tabular-nums text-stone-500">
                {wordCount} từ · {draftText.length} ký tự
              </p>
            </div>

            <div>
              <p className="text-xs text-stone-500 mb-2">
                Khởi tạo từ khung gợi ý (có thể chỉnh sửa tự do)
              </p>
              <div className="flex flex-wrap gap-2">
                {REPLY_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      onDraftTargetChange(tpl.target);
                      onDraftTextChange(tpl.body);
                    }}
                    className="px-3 py-1.5 text-xs font-medium bg-white border border-stone-300 text-stone-700 hover:border-stone-600 hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="reply-textarea" className="sr-only">
                Nội dung phản hồi
              </label>
              <textarea
                id="reply-textarea"
                rows={7}
                value={draftText}
                onChange={(e) => onDraftTextChange(e.target.value)}
                placeholder="Viết lập luận phản hồi của bạn hoặc chọn một khung gợi ý phía trên..."
                className="w-full p-4 bg-white border border-stone-300 text-[15px] leading-relaxed text-stone-900 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-[#1e3a8a] resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Sao chép nội dung
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-800 border border-stone-300 bg-white hover:border-stone-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                {savedNotice ? 'Đã lưu bản nháp' : 'Lưu bản nháp'}
              </button>

              {draftText && (
                <button
                  type="button"
                  onClick={() => onDraftTextChange('')}
                  className="px-3 py-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Xóa trắng
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-baseline justify-between border-b border-stone-300 pb-3">
              <h3 className="font-serif text-xl font-semibold text-stone-900">
                Bản nháp đã lưu
              </h3>
              <span className="font-mono text-xs tabular-nums text-stone-500">
                {savedDrafts.length} bản nháp
              </span>
            </div>

            {savedDrafts.length === 0 ? (
              <p className="text-sm leading-relaxed text-stone-600 py-4">
                Chưa có bản nháp nào được lưu. Khi bạn bấm “Lưu bản nháp”, nội dung sẽ
                được lưu trữ cục bộ trên trình duyệt để tiện xem lại hoặc đăng sau.
              </p>
            ) : (
              <div className="divide-y divide-stone-200 border-b border-stone-200">
                {savedDrafts.map((draft) => (
                  <div key={draft.id} className="py-4 space-y-2">
                    <div className="flex items-center justify-between gap-3 text-xs text-stone-500">
                      <span>
                        Gửi đến <strong className="text-stone-800">{draft.target}</strong>{' '}
                        · <span className="font-mono tabular-nums">{draft.createdAt}</span>
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            onDraftTargetChange(draft.target);
                            onDraftTextChange(draft.text);
                          }}
                          className="text-[#1e3a8a] hover:underline font-medium cursor-pointer"
                        >
                          Mở lại
                        </button>
                        <button
                          type="button"
                          aria-label="Xóa bản nháp"
                          onClick={() => onDeleteDraft(draft.id)}
                          className="text-stone-400 hover:text-[#9a3412] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 line-clamp-3">
                      {draft.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
