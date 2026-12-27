import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Play, RotateCcw, Sparkles, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface FallingHeart {
  id: number;
  x: number; // percent 8..88
  y: number; // px from top
  speed: number;
  swayOffset: number;
  size: number;
  isGold: boolean;
}

interface PopEffect {
  id: number;
  x: number;
  y: number;
  label: string;
  isGold: boolean;
}

interface HeartCatcherGameProps {
  bestScore: number;
  alreadyCompleted: boolean;
  onScoreUpdate: (score: number, unlocked: boolean) => void;
  onNextGame: () => void;
}

const TARGET_SCORE = 15;
const ARENA_HEIGHT = 330;

export function HeartCatcherGame({
  bestScore,
  alreadyCompleted,
  onScoreUpdate,
  onNextGame,
}: HeartCatcherGameProps) {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [unlockedNow, setUnlockedNow] = useState(false);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [pops, setPops] = useState<PopEffect[]>([]);

  const nextIdRef = useRef(1);
  const spawnAccumRef = useRef(0);
  const scoreRef = useRef(0);
  const caughtIdsRef = useRef<Set<number>>(new Set());
  const comboTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      spawnAccumRef.current += dt;

      const shouldSpawn = spawnAccumRef.current >= 620;
      if (shouldSpawn) {
        spawnAccumRef.current = 0;
      }

      setHearts((prev) => {
        const next = prev
          .map((h) => ({ ...h, y: h.y + h.speed * (dt / 16.67) }))
          .filter((h) => h.y < ARENA_HEIGHT + 44);

        if (shouldSpawn && next.length < 10) {
          const isGold = Math.random() < 0.22;
          next.push({
            id: nextIdRef.current++,
            x: 9 + Math.random() * 78,
            y: -36,
            speed: (isGold ? 2.15 : 1.55) + Math.random() * 1.15,
            swayOffset: Math.random() * Math.PI * 2,
            size: isGold ? 44 : 38 + Math.floor(Math.random() * 10),
            isGold,
          });
        }
        return next;
      });

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [playing]);

  useEffect(() => {
    return () => {
      if (comboTimerRef.current !== null) window.clearTimeout(comboTimerRef.current);
    };
  }, []);

  const startGame = () => {
    scoreRef.current = 0;
    spawnAccumRef.current = 500;
    caughtIdsRef.current.clear();
    setScore(0);
    setCombo(0);
    setUnlockedNow(false);
    setHearts([]);
    setPops([]);
    setPlaying(true);
  };

  const catchHeart = (h: FallingHeart) => {
    if (caughtIdsRef.current.has(h.id)) return;
    caughtIdsRef.current.add(h.id);
    const pts = h.isGold ? 3 : 1;
    const nextScore = scoreRef.current + pts;
    scoreRef.current = nextScore;
    setScore(nextScore);
    setCombo((c) => c + 1);

    if (comboTimerRef.current !== null) window.clearTimeout(comboTimerRef.current);
    comboTimerRef.current = window.setTimeout(() => setCombo(0), 1400);

    setHearts((prev) => prev.filter((item) => item.id !== h.id));

    const popId = nextIdRef.current++;
    setPops((prev) => [...prev, { id: popId, x: h.x, y: Math.max(24, h.y), label: `+${pts}`, isGold: h.isGold }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 680);

    const reachedTarget = nextScore >= TARGET_SCORE;
    onScoreUpdate(nextScore, reachedTarget);

    if (reachedTarget && !unlockedNow) {
      setUnlockedNow(true);
      setPlaying(false);
    }
  };

  const progressPct = Math.min(100, (score / TARGET_SCORE) * 100);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Top scoreboard bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#E9D5FF]/80">
        <span className="inline-flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5 fill-rose-silk text-rose-silk" />
          Catch {TARGET_SCORE} points of hearts
          <span className="hidden text-[#E9D5FF]/50 sm:inline">(Gold star = +3)</span>
        </span>
        <div className="flex items-center gap-3">
          {combo >= 3 && (
            <span className="rounded-full bg-rose-silk/20 px-2.5 py-0.5 text-[11px] font-semibold text-rose-petal">
              {combo}× Combo!
            </span>
          )}
          <span className="font-semibold text-champagne-glow">
            {score} / {TARGET_SCORE}
          </span>
          <span className="text-[#E9D5FF]/55">Best: {Math.max(bestScore, score)}</span>
        </div>
      </div>

      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-rose-silk via-rose-blush to-champagne-glow"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.25 }}
        />
      </div>

      {/* Interactive sky arena */}
      <div
        className="relative w-full select-none overflow-hidden rounded-[24px] border border-white/[0.14] bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,114,182,0.16),rgba(12,8,28,0.86)_68%)] shadow-inner"
        style={{ height: ARENA_HEIGHT }}
      >
        {/* Organic scattered starry sky specks */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 330"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
        >
          <circle cx="42" cy="48" r="1.1" fill="#FFFDF7" opacity="0.7" />
          <circle cx="118" cy="24" r="0.9" fill="#F9A8D4" opacity="0.55" />
          <circle cx="195" cy="76" r="1.4" fill="#FDE68A" opacity="0.65" />
          <circle cx="284" cy="36" r="0.8" fill="#E9D5FF" opacity="0.5" />
          <circle cx="372" cy="58" r="1.2" fill="#FFFDF7" opacity="0.75" />
          <circle cx="448" cy="22" r="1.0" fill="#FDE68A" opacity="0.6" />
          <circle cx="536" cy="64" r="1.3" fill="#F9A8D4" opacity="0.65" />
          <circle cx="76" cy="144" r="0.9" fill="#E9D5FF" opacity="0.45" />
          <circle cx="164" cy="198" r="1.2" fill="#FFFDF7" opacity="0.5" />
          <circle cx="242" cy="132" r="0.8" fill="#FDE68A" opacity="0.55" />
          <circle cx="338" cy="176" r="1.5" fill="#F9A8D4" opacity="0.45" />
          <circle cx="418" cy="142" r="0.9" fill="#FFFDF7" opacity="0.6" />
          <circle cx="512" cy="188" r="1.1" fill="#FDE68A" opacity="0.5" />
          <circle cx="58" cy="264" r="1.3" fill="#FDE68A" opacity="0.45" />
          <circle cx="148" cy="288" r="0.8" fill="#FFFDF7" opacity="0.5" />
          <circle cx="268" cy="256" r="1.1" fill="#F9A8D4" opacity="0.4" />
          <circle cx="386" cy="272" r="0.9" fill="#E9D5FF" opacity="0.55" />
          <circle cx="478" cy="296" r="1.2" fill="#FFFDF7" opacity="0.45" />
          <circle cx="564" cy="248" r="0.9" fill="#FDE68A" opacity="0.5" />
        </svg>

        {/* Start / Unlocked overlays */}
        <AnimatePresence>
          {!playing && !unlockedNow && (
            <motion.div
              key="start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-midnight-950/35 px-6 text-center backdrop-blur-[2px]"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-rose-petal/35 bg-rose-silk/15 text-rose-petal shadow-[0_0_28px_rgba(244,114,182,0.4)]">
                <Heart className="h-7 w-7 fill-rose-silk/80 text-rose-petal" />
              </div>
              <h3 className="font-display text-3xl font-medium text-[#FDF8FC]">
                Catch the Hearts
              </h3>
              <p className="mt-2 max-w-xs text-xs font-light leading-relaxed text-[#F4E8F8]/80 sm:text-sm">
                Tap glowing pink hearts (+1) and rare golden star-hearts (+3) before they drift
                away!
              </p>
              <button
                type="button"
                onClick={startGame}
                className="btn-champagne mt-6 inline-flex items-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{alreadyCompleted ? 'Play Again' : 'Start Catching'}</span>
              </button>
            </motion.div>
          )}

          {unlockedNow && (
            <motion.div
              key="won"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-midnight-950/60 px-6 text-center backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.4, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-champagne-glow/55 bg-gradient-to-tr from-rose-silk/35 to-champagne-glow/30 text-champagne-glow shadow-[0_0_38px_rgba(253,230,138,0.45)]"
              >
                <Sparkles className="h-8 w-8" />
              </motion.div>
              <h3 className="font-display text-3xl font-semibold text-[#FDF8FC] sm:text-4xl">
                Heart Unlocked! ❤️
              </h3>
              <p className="mt-2 max-w-xs text-sm font-light text-[#F4E8F8]/85">
                You caught {score} points of stardust hearts. Fair warning — you just caught mine
                too!
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startGame}
                  className="btn-glass inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={onNextGame}
                  className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-semibold"
                >
                  <span>Mystery Gifts</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active falling hearts */}
        {playing &&
          hearts.map((h) => {
            const sway = Math.sin(h.y * 0.032 + h.swayOffset) * 14;
            return (
              <button
                key={h.id}
                type="button"
                aria-label={h.isGold ? 'Catch golden star heart (+3)' : 'Catch pink heart (+1)'}
                onPointerDown={(e) => {
                  e.preventDefault();
                  catchHeart(h);
                }}
                onClick={() => catchHeart(h)}
                style={{
                  left: `${h.x}%`,
                  top: `${h.y}px`,
                  width: h.size,
                  height: h.size,
                  transform: `translateX(${sway}px)`,
                }}
                className="absolute z-10 flex cursor-pointer items-center justify-center rounded-full transition-transform active:scale-75 focus:outline-none"
              >
                {h.isGold ? (
                  <span className="relative flex items-center justify-center drop-shadow-[0_0_16px_rgba(253,230,138,0.9)]">
                    <Heart className="h-9 w-9 fill-champagne-glow text-champagne-gold" />
                    <Star className="absolute h-3.5 w-3.5 fill-white text-white" />
                  </span>
                ) : (
                  <Heart className="h-8 w-8 fill-rose-silk text-rose-petal drop-shadow-[0_0_14px_rgba(244,114,182,0.8)]" />
                )}
              </button>
            );
          })}

        {/* Floating +1 / +3 popups */}
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 1, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, y: -42, scale: 1.35 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.62, ease: 'easeOut' }}
              style={{ left: `${p.x}%`, top: `${p.y}px` }}
              className={`pointer-events-none absolute z-30 font-sans text-base font-bold ${
                p.isGold
                  ? 'text-champagne-glow drop-shadow-[0_0_10px_rgba(253,230,138,0.9)]'
                  : 'text-rose-petal drop-shadow-[0_0_10px_rgba(244,114,182,0.85)]'
              }`}
            >
              {p.label}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
