import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, Heart, Sparkles, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { HER_PHOTOS, RECIPIENT_NAME, TARGET_NEW_YEAR } from '../data/content';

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

const FLOATING_SPARKLES = [
  { id: 1, left: '6%', top: '18%', size: 6, delay: 0, duration: 6.5, color: '#FDE68A' },
  { id: 2, left: '90%', top: '16%', size: 8, delay: 1.1, duration: 7.2, color: '#F9A8D4' },
  { id: 3, left: '14%', top: '76%', size: 5, delay: 0.6, duration: 8.1, color: '#E9D5FF' },
  { id: 4, left: '84%', top: '78%', size: 7, delay: 1.8, duration: 6.8, color: '#FDE68A' },
  { id: 5, left: '42%', top: '10%', size: 5, delay: 2.2, duration: 7.5, color: '#F472B6' },
  { id: 6, left: '54%', top: '86%', size: 6, delay: 0.4, duration: 8.4, color: '#FFF9E6' },
  { id: 7, left: '4%', top: '50%', size: 7, delay: 1.5, duration: 7.9, color: '#F9A8D4' },
  { id: 8, left: '94%', top: '48%', size: 5, delay: 2.6, duration: 6.9, color: '#E9D5FF' },
];

export function HeroWelcome({ hasEntered, onEnter }: HeroWelcomeProps) {
  const [bursting, setBursting] = useState(false);
  const [burstDots, setBurstDots] = useState<BurstDot[]>([]);
  const [activeCard, setActiveCard] = useState<number>(1);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 20 });
  const glowShiftX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const glowShiftY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  const stackShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const stackShiftY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleOpen = () => {
    if (!bursting) {
      const colors = ['#FDE68A', '#F9A8D4', '#F472B6', '#E9D5FF', '#FFF9F5'];
      const dots = Array.from({ length: 36 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
        const dist = 120 + Math.random() * 210;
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

  // Pick up to 3 featured portraits for the floating keepsake fan
  const featuredPhotos = HER_PHOTOS.slice(0, 3);

  return (
    <section
      id="welcome"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-16 sm:px-8 lg:px-12"
    >
      {/* Interactive parallax aurora nebula glows */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowShiftX, y: glowShiftY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 left-1/3 h-[580px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.24)_0%,rgba(192,132,252,0.16)_42%,transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-130px] right-[5%] h-[500px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,230,138,0.18)_0%,rgba(244,114,182,0.12)_48%,transparent_74%)] blur-3xl" />
        <div className="absolute left-[2%] top-[30%] h-[360px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(192,132,252,0.18)_0%,transparent_70%)] blur-3xl" />
      </motion.div>

      {/* Subtle oversized background year watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-display text-[clamp(9rem,28vw,22rem)] font-bold tracking-tighter text-white/[0.022]">
          {TARGET_NEW_YEAR}
        </span>
      </div>

      {/* Floating luminous stardust bokeh */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_SPARKLES.map((sp) => (
          <motion.span
            key={sp.id}
            animate={{
              y: [0, -20, 0],
              opacity: [0.22, 0.85, 0.22],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full"
            style={{
              left: sp.left,
              top: sp.top,
              width: sp.size,
              height: sp.size,
              backgroundColor: sp.color,
              boxShadow: `0 0 ${sp.size * 3}px ${sp.color}`,
            }}
          />
        ))}
      </div>

      {/* Open editorial 2-column hero stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Typography, personal dedication & CTA */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-glow/35 bg-white/[0.05] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-glow shadow-[0_0_24px_rgba(253,230,138,0.16)] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>New Year&apos;s Eve · Midnight Keepsake</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-2 font-script text-3xl tracking-wide text-rose-petal sm:text-4xl"
          >
            For {RECIPIENT_NAME}, just before midnight
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.38, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.6rem,10.5vw,7.2rem)] font-semibold leading-[0.94] tracking-[-0.025em] text-[#FDF8FC] drop-shadow-[0_12px_44px_rgba(244,114,182,0.32)]"
          >
            <span className="gradient-text-romantic">Hey You!</span>{' '}
            <span className="inline-block animate-heartbeat-soft align-middle text-[0.74em] drop-shadow-[0_0_26px_rgba(251,113,133,0.9)]">
              ❤️
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-balance text-base font-light leading-relaxed text-[#F4E8F8]/90 sm:text-lg md:text-[1.24rem]"
          >
            Before this year begins, I have something special planned for you...
          </motion.p>

          {/* CTA + Audio hint */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.92, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-center gap-5 sm:flex-row lg:items-center"
          >
            <div className="relative inline-flex items-center justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-full bg-gradient-to-r from-rose-silk/45 via-lavender-dream/35 to-champagne-glow/45 blur-lg animate-pulse"
              />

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
                className="btn-champagne btn-sheen relative z-10 inline-flex items-center justify-center overflow-hidden rounded-full px-9 py-4 text-sm font-bold tracking-wide sm:px-11 sm:py-[18px] sm:text-base"
              >
                <span>Open Your Surprise ✨</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#E9D5FF]/65">
              <Volume2 className="h-4 w-4 text-champagne-glow/85" />
              <span>Sound on for full magic</span>
            </span>
          </motion.div>
        </div>

        {/* Right: Dreamy floating Polaroid keepsake fan */}
        <motion.div
          style={{ x: stackShiftX, y: stackShiftY }}
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-[340px] w-full max-w-[340px] items-center justify-center sm:h-[410px] sm:max-w-[400px] lg:col-span-5 lg:h-[450px]"
        >
          {/* Warm glowing halo behind the photo fan */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.34)_0%,rgba(253,230,138,0.22)_46%,transparent_72%)] blur-2xl"
          />

          {/* Orbiting tiny heart badge */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel-gold absolute -right-1 top-3 z-30 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-champagne-glow shadow-gold sm:right-0 sm:top-4"
          >
            <Heart className="h-3.5 w-3.5 fill-rose-blush text-rose-blush" />
            <span>Made for {RECIPIENT_NAME}</span>
          </motion.div>

          {featuredPhotos.map((photo, idx) => {
            const isFront = activeCard === idx;
            const baseTransforms = [
              { x: -54, y: 16, rotate: -11, z: 10 },
              { x: 0, y: -6, rotate: 2, z: 20 },
              { x: 56, y: 20, rotate: 11, z: 12 },
            ];
            const pos = baseTransforms[idx] ?? baseTransforms[1];

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveCard(idx)}
                onMouseEnter={() => setActiveCard(idx)}
                aria-label={`Preview ${photo.title}`}
                initial={{ opacity: 0, y: 30, rotate: pos.rotate * 1.3 }}
                animate={{
                  opacity: 1,
                  x: isFront ? 0 : pos.x,
                  y: isFront ? -12 : pos.y,
                  rotate: isFront ? (idx === 0 ? -3 : idx === 2 ? 3 : 0) : pos.rotate,
                  scale: isFront ? 1.05 : 0.92,
                }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                style={{ zIndex: isFront ? 28 : pos.z }}
                className="polaroid-frame group absolute w-[190px] cursor-pointer rounded-2xl p-2.5 pb-6 text-left focus:outline-none sm:w-[225px] sm:p-3 sm:pb-7"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-midnight-900">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    style={{ objectPosition: photo.objectPosition ?? '50% 35%' }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/35 via-transparent to-transparent"
                  />
                </div>
                <p className="mt-2.5 text-center font-script text-lg leading-none text-parchment-ink sm:text-xl">
                  {photo.tag} ✨
                </p>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Scroll invitation cue after entering */}
      {hasEntered && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 7, 0] }}
          transition={{ opacity: { duration: 0.6 }, y: { duration: 2.1, repeat: Infinity } }}
          onClick={onEnter}
          aria-label="Scroll to Her Gallery"
          className="relative z-10 mt-10 flex flex-col items-center gap-1 text-xs uppercase tracking-[0.18em] text-champagne-glow/75 hover:text-champagne-glow focus:outline-none"
        >
          <span>Begin the story</span>
          <ChevronDown className="h-4 w-4" />
        </motion.button>
      )}
    </section>
  );
}
