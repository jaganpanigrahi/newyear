import { useEffect, useState } from 'react';
import { CHAPTERS } from '../data/content';

interface ChapterNavProps {
  visible: boolean;
}

export function ChapterNav({ visible }: ChapterNavProps) {
  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].id);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(progress);

      let current: string = CHAPTERS[0].id;
      const mid = window.scrollY + window.innerHeight * 0.42;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= mid) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [visible]);

  if (!visible) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Minimal mobile & tablet top progress shimmer bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-40 h-[2.5px] bg-white/5 xl:hidden"
      >
        <div
          className="h-full rounded-r-full bg-gradient-to-r from-rose-silk via-lavender-dream to-champagne-glow transition-[width] duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Subtle floating frosted-glass chapter rail on wide desktop only (zero tablet overlap) */}
      <nav
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        <div className="glass-panel flex flex-col items-center gap-3 rounded-full px-2.5 py-3.5">
          {CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollTo(chapter.id)}
                aria-label={`Jump to ${chapter.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center justify-center p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow rounded-full"
              >
                <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full border border-white/15 bg-midnight-950/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#FDF8FC] opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1">
                  {chapter.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-gradient-to-tr from-rose-silk to-champagne-glow shadow-[0_0_12px_rgba(253,230,138,0.85)] scale-110'
                      : 'h-2 w-2 bg-white/30 group-hover:bg-rose-petal/75'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
