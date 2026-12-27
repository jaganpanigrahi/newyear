import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { RECIPIENT_NAME } from '../data/content';

interface HeroWelcomeProps {
  hasEntered: boolean;
  onEnter: () => void;
}

interface BurstDot {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export function HeroWelcome({ hasEntered, onEnter }: HeroWelcomeProps) {
  const [bursting, setBursting] = useState(false);
  const [burstDots, setBurstDots] = useState<BurstDot[]>([]);

  const handleOpen = () => {
    if (!bursting) {
      const colors = ['#FDE68A', '#F9A8D4', '#F472B6', '#E9D5FF', '#FFF9F5'];
      const dots = Array.from({ length: 30 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.25;
        const dist = 110 + Math.random() * 190;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: 4 + Math.random() * 7,
          color: colors[i % colors.length],
        };
      });
      setBurstDots(dots);
      setBursting(true);
      window.setTimeout(() => {
        setBursting(false);
        setBurstDots([]);
      }, 1150);
    }
    onEnter();
  };

  return (
    <section
      id="welcome"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-20 text-center"
    >
      {/* Layered aurora nebula glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.22)_0%,rgba(192,132,252,0.14)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] right-[6%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,230,138,0.16)_0%,rgba(244,114,182,0.09)_50%,transparent_74%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[28%] h-[320px] w-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(192,132,252,0.18)_0%,transparent_70%)] blur-3xl"
      />

      {/* Delicate celestial crescent & ring emblem */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative mb-8 flex h-24 w-24 items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full border border-champagne-glow/20 shadow-[0_0_48px_rgba(253,230,138,0.18)]" />
        <div className="absolute inset-2.5 rounded-full border border-dashed border-rose-petal/25 animate-[spin_36s_linear_infinite]" />
        <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-[0_0_16px_rgba(253,230,138,0.55)]">
          <defs>
            <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF9E6" />
              <stop offset="52%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F9A8D4" />
            </linearGradient>
          </defs>
          <path
            d="M41.5 14.5C32.2 15.8 25 23.8 25 33.5c0 10.6 8.6 19.2 19.2 19.2 2.4 0 4.7-.4 6.8-1.2-3.5 4.4-9 7.2-15.2 7.2-10.7 0-19.3-8.6-19.3-19.3 0-10.3 8.1-18.7 18.3-19.2 2.4-.1 4.6.2 6.7.9Z"
            fill="url(#moonGrad)"
          />
          <circle cx="44" cy="21" r="2.2" fill="#FFF9E6" className="animate-twinkle-soft" />
          <circle cx="49.5" cy="30" r="1.4" fill="#F9A8D4" className="animate-twinkle-soft" />
          <circle cx="38" cy="27.5" r="1.1" fill="#FDE68A" className="animate-twinkle-soft" />
        </svg>
      </motion.div>

      {/* Subtle handwritten dedication eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className="mb-3 font-script text-2xl tracking-wide text-champagne-glow/90 sm:text-3xl"
      >
        For {RECIPIENT_NAME}, just before midnight
      </motion.p>

      {/* Exact verbatim heading reveal */}
      <motion.h1
        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.45, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(3.3rem,10vw,6.8rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-[#FDF8FC] drop-shadow-[0_10px_40px_rgba(244,114,182,0.28)]"
      >
        <span className="gradient-text-romantic">Hey You!</span>{' '}
        <span className="inline-block animate-heartbeat-soft align-middle text-[0.76em] drop-shadow-[0_0_22px_rgba(251,113,133,0.75)]">
          ❤️
        </span>
      </motion.h1>

      {/* Smooth follow-up verbatim line */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 max-w-xl text-balance text-base font-light leading-relaxed text-[#F4E8F8]/85 sm:text-lg md:text-[1.22rem]"
      >
        Before this year begins, I have something special planned for you...
      </motion.p>

      {/* Animated glowing CTA with radial spark burst */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.32, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-11 inline-flex items-center justify-center"
      >
        {/* Outer gentle breathing halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-r from-rose-silk/35 via-lavender-dream/25 to-champagne-glow/35 blur-lg animate-pulse"
        />

        {/* Radial click burst sparks */}
        {burstDots.map((dot) => (
          <motion.span
            key={dot.id}
            aria-hidden="true"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: dot.x, y: dot.y, opacity: 0, scale: 0.15 }}
            transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute rounded-full"
            style={{
              width: dot.size,
              height: dot.size,
              backgroundColor: dot.color,
              boxShadow: `0 0 12px ${dot.color}`,
            }}
          />
        ))}

        <button
          type="button"
          onClick={handleOpen}
          className="btn-champagne relative z-10 inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold tracking-wide sm:px-10 sm:py-[18px] sm:text-base"
        >
          <span>Open Your Surprise ✨</span>
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="mt-6 text-xs font-medium tracking-[0.2em] uppercase text-[#E9D5FF]/55"
      >
        Turn your sound on for the full magic
      </motion.p>

      {/* Scroll invitation cue after entering */}
      {hasEntered && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 7, 0] }}
          transition={{ opacity: { duration: 0.6 }, y: { duration: 2.1, repeat: Infinity } }}
          onClick={onEnter}
          aria-label="Scroll to Our Little World"
          className="mt-10 flex flex-col items-center gap-1 text-xs tracking-[0.18em] uppercase text-champagne-glow/75 hover:text-champagne-glow focus:outline-none"
        >
          <span>Begin the story</span>
          <ChevronDown className="h-4 w-4" />
        </motion.button>
      )}
    </section>
  );
}
