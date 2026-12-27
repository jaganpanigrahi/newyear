import { motion } from 'framer-motion';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TARGET_NEW_YEAR } from '../data/content';
import { FireworksCanvas, type FireworksHandle } from './FireworksCanvas';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getCountdown(): CountdownParts {
  const target = new Date(TARGET_NEW_YEAR, 0, 1, 0, 0, 0, 0).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

export function NewYearCelebration() {
  const [countdown, setCountdown] = useState<CountdownParts>(getCountdown);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const fireworksRef = useRef<FireworksHandle | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const tiles = [
    { label: 'Days', value: pad(countdown.days) },
    { label: 'Hours', value: pad(countdown.hours) },
    { label: 'Minutes', value: pad(countdown.minutes) },
    { label: 'Seconds', value: pad(countdown.seconds) },
  ];

  const replayBeginning = () => {
    document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="new-year"
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-5 pb-24 pt-28 text-center sm:px-8 md:pb-14"
    >
      {/* Feathered rose-gold dusk aurora blending seamlessly with the sky above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_52%_at_50%_28%,rgba(253,230,138,0.16)_0%,rgba(244,114,182,0.13)_40%,transparent_72%),radial-gradient(ellipse_65%_50%_at_50%_88%,rgba(192,132,252,0.14)_0%,transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_100%)]"
      />

      {/* Live interactive Fireworks Canvas */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <FireworksCanvas ref={fireworksRef} autoPlay={inView} />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-glow/35 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-glow backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Finale · Here&apos;s To {TARGET_NEW_YEAR}
        </motion.p>

        {/* Live Countdown or glowing 2027 banner */}
        {countdown.arrived ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="font-display text-[clamp(4.4rem,14vw,8.8rem)] font-bold leading-none gradient-text-gold drop-shadow-[0_0_52px_rgba(253,230,138,0.45)]">
              {TARGET_NEW_YEAR} ✨
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.75 }}
            className="mb-12 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            aria-label={`Countdown to ${TARGET_NEW_YEAR}`}
          >
            {tiles.map((tile) => (
              <div
                key={tile.label}
                className="glass-panel-gold flex flex-col items-center justify-center rounded-[22px] px-4 py-5 sm:py-6"
              >
                <span className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#FFF9EC] sm:text-5xl">
                  {tile.value}
                </span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-petal/90 sm:text-[11px]">
                  {tile.label}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {/* Prominent radiant final verbatim message */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.24, duration: 0.9 }}
          className="font-display text-[clamp(2.35rem,6vw,4.5rem)] font-semibold leading-[1.08] text-[#FDF8FC]"
        >
          <span className="gradient-text-romantic">
            Happy New Year to my favourite human!
          </span>{' '}
          <span className="inline-block animate-heartbeat-soft align-middle text-[0.78em]">
            ❤️
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.42, duration: 0.85 }}
          className="mt-6 max-w-2xl space-y-2.5 text-balance text-base font-light leading-relaxed text-[#F4E8F8]/90 sm:text-lg md:text-xl"
        >
          <p className="text-balance">May this year give you everything your heart wishes for.</p>
          <p className="font-medium text-champagne-glow">
            And hopefully, a few beautiful memories with me too! ✨
          </p>
        </motion.div>

        {/* Interactive celebration buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.58, duration: 0.75 }}
          className="mt-11 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => fireworksRef.current?.launchVolley(6)}
            className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
          >
            <Sparkles className="h-4 w-4" />
            <span>Launch Fireworks 🎆</span>
          </button>

          <button
            type="button"
            onClick={() => fireworksRef.current?.releaseHearts(42)}
            className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium"
          >
            <Heart className="h-4 w-4 fill-rose-silk text-rose-petal" />
            <span>Release Hearts 💕</span>
          </button>

          <button
            type="button"
            onClick={replayBeginning}
            className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-[#E9D5FF]/90"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Replay From Beginning ↑</span>
          </button>
        </motion.div>
      </div>

      {/* Subtle poetic footer */}
      <footer className="relative z-20 mt-16 border-t border-white/10 pt-6 text-center">
        <p className="font-script text-xl text-champagne-glow/85 sm:text-2xl">
          Made with starlight, laughter, and a little bit of courage ✨
        </p>
      </footer>
    </section>
  );
}
