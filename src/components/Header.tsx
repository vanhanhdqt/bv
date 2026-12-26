import { useEffect, useState } from 'react';

interface HeaderProps {
  onComposeClick: () => void;
}

export function Header({ onComposeClick }: HeaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#faf9f7]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e3a8a]"
        >
          Diễn đàn AI
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#thao-luan"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Thảo luận
          </a>
          <a
            href="#radar-ai"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Radar AI
          </a>
          <a
            href="#ho-so-v4"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Hồ sơ V4
          </a>
          <a
            href="#thi-nghiem"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Thí nghiệm
          </a>
          <a
            href="#kiem-thu-diem-mu"
            className="text-[#1e3a8a] hover:text-[#172554] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Bảo mật
          </a>
        </nav>

        <button
          type="button"
          onClick={onComposeClick}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a8a]"
        >
          Soạn phản hồi
        </button>
      </div>
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="reading-progress h-full bg-[#1e3a8a]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
