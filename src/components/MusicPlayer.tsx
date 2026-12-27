import { Music2, Pause, Play } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  trackTitle?: string;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, trackTitle = 'Finding Her', onToggle }: MusicPlayerProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? `Pause ${trackTitle}` : `Play ${trackTitle}`}
      title={isPlaying ? `Pause ${trackTitle}` : `Play ${trackTitle}`}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full border border-white/20 bg-midnight-950/75 px-3 py-2 text-[#FDF8FC] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,245,250,0.2)] backdrop-blur-xl transition-all duration-300 hover:border-champagne-glow/45 hover:bg-midnight-900/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow md:bottom-6 md:right-6 md:px-4 md:py-2.5"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-rose-silk/85 via-lavender-dream/80 to-champagne-glow/85 text-midnight-950 shadow-sm">
        {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" />}
      </span>

      <span className="hidden flex-col items-start leading-tight md:flex">
        <span className="text-[11px] font-semibold tracking-wide text-[#FDF8FC]">
          {trackTitle}
        </span>
        <span className="text-[10px] text-[#E9D5FF]/70">
          {isPlaying ? 'Now playing' : 'Tap for music'}
        </span>
      </span>

      <span className="flex h-4 items-end gap-[2.5px] pr-0.5" aria-hidden="true">
        {isPlaying ? (
          <>
            <span className="eq-bar-1 h-3.5 w-[2.5px] origin-bottom rounded-full bg-champagne-glow" />
            <span className="eq-bar-2 h-3.5 w-[2.5px] origin-bottom rounded-full bg-rose-petal" />
            <span className="eq-bar-3 h-3.5 w-[2.5px] origin-bottom rounded-full bg-lavender-mist" />
          </>
        ) : (
          <Music2 className="h-3.5 w-3.5 text-rose-petal/80" />
        )}
      </span>
    </button>
  );
}
