import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RECIPIENT_NAME } from '../../data/content';

interface TeddyItem {
  id: number;
  x: number; // percent 10..86
  y: number; // percent 14..78
  kind: 'hug' | 'cocoa' | 'star' | 'note' | 'alarm';
  emoji: string;
  label: string;
  points: number;
  createdAt: number;
}

interface FloatingFeedback {
  id: number;
  x: number;
  y: number;
  text: string;
  isBad?: boolean;
}

interface TeddyGameProps {
  bestScore: number;
  alreadyCompleted: boolean;
  onComplete: (score: number) => void;
  onNextGame: () => void;
}

const TARGET_HAPPINESS = 100;

const TEDDY_QUOTES = [
  `Hi ${RECIPIENT_NAME}! Give me hugs & treats! 🧸`,
  'Hehe, that tickles! More cuddles! 💕',
  'Warm cocoa + you = perfection ☕✨',
  'Yay! My fluffy heart is glowing! 🌟',
  `I'm officially ${RECIPIENT_NAME}'s teddy now! 🥹❤️`,
];

const GOOD_ITEMS: Omit<TeddyItem, 'id' | 'x' | 'y' | 'createdAt'>[] = [
  { kind: 'hug', emoji: '🫂', label: 'Warm Hug', points: 15 },
  { kind: 'cocoa', emoji: '☕', label: 'Hot Cocoa', points: 15 },
  { kind: 'note', emoji: '💌', label: 'Love Note', points: 20 },
  { kind: 'star', emoji: '🌟', label: 'Starlight', points: 25 },
];

export function TeddyGame({
  bestScore,
  alreadyCompleted,
  onComplete,
  onNextGame,
}: TeddyGameProps) {
  const [playing, setPlaying] = useState(false);
  const [happiness, setHappiness] = useState(0);
  const [treatsCollected, setTreatsCollected] = useState(0);
  const [items, setItems] = useState<TeddyItem[]>([]);
  const [feedbacks, setFeedbacks] = useState<FloatingFeedback[]>([]);
  const [teddySquish, setTeddySquish] = useState(false);
  const [speech, setSpeech] = useState(TEDDY_QUOTES[0]);
  const [won, setWon] = useState(false);

  const nextIdRef = useRef(1);
  const happinessRef = useRef(0);
  const treatsRef = useRef(0);

  useEffect(() => {
    if (!playing || won) return;

    const spawnInterval = window.setInterval(() => {
      const now = Date.now();
      setItems((prev) => {
        // Keep items that are less than 3.4s old
        const active = prev.filter((item) => now - item.createdAt < 3400);
        if (active.length >= 5) return active;

        const isAlarm = Math.random() < 0.18 && active.length >= 1;
        const template = isAlarm
          ? { kind: 'alarm' as const, emoji: '⏰', label: 'Alarm!', points: -10 }
          : GOOD_ITEMS[Math.floor(Math.random() * GOOD_ITEMS.length)];

        // Avoid spawning right on top of the center Teddy (38..62 x, 30..72 y)
        let x = 10 + Math.random() * 78;
        let y = 14 + Math.random() * 68;
        if (x > 34 && x < 66 && y > 28 && y < 74) {
          x = x < 50 ? 14 + Math.random() * 18 : 68 + Math.random() * 18;
        }

        return [
          ...active,
          {
            ...template,
            id: nextIdRef.current++,
            x,
            y,
            createdAt: now,
          },
        ];
      });
    }, 780);

    return () => window.clearInterval(spawnInterval);
  }, [playing, won]);

  const addFeedback = (x: number, y: number, text: string, isBad = false) => {
    const id = nextIdRef.current++;
    setFeedbacks((prev) => [...prev.slice(-6), { id, x, y, text, isBad }]);
    window.setTimeout(() => {
      setFeedbacks((prev) => prev.filter((f) => f.id !== id));
    }, 850);
  };

  const triggerTeddySquish = (quote?: string) => {
    setTeddySquish(true);
    if (quote) setSpeech(quote);
    window.setTimeout(() => setTeddySquish(false), 320);
  };

  const startGame = () => {
    happinessRef.current = 0;
    treatsRef.current = 0;
    setHappiness(0);
    setTreatsCollected(0);
    setItems([]);
    setFeedbacks([]);
    setWon(false);
    setSpeech(`Tap treats & hug me to fill my heart! 🧸`);
    setPlaying(true);
  };

  const applyHappiness = (delta: number, quote?: string) => {
    const next = Math.max(0, Math.min(TARGET_HAPPINESS, happinessRef.current + delta));
    happinessRef.current = next;
    setHappiness(next);

    if (delta > 0) {
      treatsRef.current += 1;
      setTreatsCollected(treatsRef.current);
    }

    if (next >= TARGET_HAPPINESS) {
      setWon(true);
      setPlaying(false);
      setItems([]);
      triggerTeddySquish(TEDDY_QUOTES[4]);
      onComplete(treatsRef.current);
    } else if (quote) {
      triggerTeddySquish(quote);
    } else if (next >= 70) {
      triggerTeddySquish(TEDDY_QUOTES[3]);
    } else if (next >= 35) {
      triggerTeddySquish(TEDDY_QUOTES[2]);
    } else {
      triggerTeddySquish(TEDDY_QUOTES[1]);
    }
  };

  const handleItemTap = (item: TeddyItem) => {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    if (item.kind === 'alarm') {
      addFeedback(item.x, item.y, 'Sleepy! -10%', true);
      applyHappiness(item.points, 'Noo, not the morning alarm! 😴');
    } else {
      addFeedback(item.x, item.y, `+${item.points}% ❤️`);
      applyHappiness(item.points);
    }
  };

  const handleTeddyHug = () => {
    if (!playing || won) return;
    addFeedback(50, 42, '+10% Hug! 🫂');
    applyHappiness(10, `Aww, ${RECIPIENT_NAME}'s hugs are the warmest! 🥹💕`);
  };

  const moodStage =
    won || happiness >= 100
      ? 'ecstatic'
      : happiness >= 65
        ? 'happy'
        : happiness >= 30
          ? 'smiling'
          : 'shy';

  return (
    <div>
      {/* Header & progress meter */}
      <div className="mb-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <h3 className="font-display text-2xl font-medium text-[#FDF8FC] sm:text-3xl">
            Cheer Up &amp; Hug Teddy
          </h3>
          <p className="mt-1 text-xs font-light text-[#F4E8F8]/75 sm:text-sm">
            Tap floating treats, avoid alarms ⏰, and tap Teddy for squishy hugs!
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#FDF8FC]">
            Cuddle Meter:{' '}
            <span className="text-champagne-glow">{happiness}%</span>
          </div>
          {bestScore > 0 && (
            <div className="rounded-full border border-champagne-glow/30 bg-champagne-glow/10 px-3.5 py-1.5 text-xs font-semibold text-champagne-glow">
              Treats: {treatsCollected || bestScore}
            </div>
          )}
          {(playing || won) && (
            <button
              type="button"
              onClick={startGame}
              className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart</span>
            </button>
          )}
        </div>
      </div>

      {/* Happiness Progress Bar */}
      <div className="mx-auto mb-5 max-w-md">
        <div className="h-2.5 w-full overflow-hidden rounded-full border border-white/15 bg-white/[0.06] p-0.5">
          <motion.div
            animate={{ width: `${happiness}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="h-full rounded-full bg-gradient-to-r from-rose-silk via-rose-blush to-champagne-glow shadow-[0_0_14px_rgba(244,114,182,0.7)]"
          />
        </div>
      </div>

      {/* Cozy Teddy Stage */}
      <div className="relative mx-auto flex h-[340px] w-full max-w-2xl select-none flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.14)_0%,rgba(19,13,46,0.68)_65%,rgba(8,6,20,0.9)_100%)] shadow-inner">
        {/* Speech Bubble */}
        <AnimatePresence mode="wait">
          <motion.div
            key={speech}
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="glass-panel-gold absolute top-4 z-20 max-w-[85%] rounded-full px-4 py-1.5 text-center text-xs font-medium text-champagne-glow sm:text-sm"
          >
            {speech}
          </motion.div>
        </AnimatePresence>

        {/* Center Interactive SVG Teddy Bear */}
        <motion.button
          type="button"
          onClick={handleTeddyHug}
          disabled={!playing || won}
          aria-label="Hug Teddy"
          animate={{
            scale: teddySquish ? [1, 1.14, 0.95, 1] : won ? [1, 1.05, 1] : [1, 1.02, 1],
            y: won ? [0, -6, 0] : [0, -3, 0],
          }}
          transition={{
            duration: teddySquish ? 0.32 : 2.8,
            repeat: teddySquish ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className={`relative z-10 mt-6 flex items-center justify-center focus:outline-none ${
            playing && !won ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {/* Warm aura behind teddy */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-rose-silk/25 blur-2xl"
          />

          <svg
            viewBox="0 0 220 220"
            className="relative h-48 w-48 drop-shadow-[0_14px_30px_rgba(249,168,212,0.35)] sm:h-52 sm:w-52"
          >
            <defs>
              <radialGradient id="teddyFur" cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#FFF5F7" />
                <stop offset="100%" stopColor="#F8E1E7" />
              </radialGradient>
              <radialGradient id="teddyBelly" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#FFEBF2" />
                <stop offset="100%" stopColor="#FBCFE8" />
              </radialGradient>
              <linearGradient id="pinkBow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F9A8D4" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>
            </defs>

            {/* Tiny Golden Crown when 100% happy */}
            {won && (
              <g transform="translate(86, 8)">
                <path
                  d="M4 26 L10 8 L24 18 L38 8 L44 26 Z"
                  fill="#FDE68A"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="7" r="3" fill="#F472B6" />
                <circle cx="24" cy="16" r="3" fill="#FB7185" />
                <circle cx="38" cy="7" r="3" fill="#F472B6" />
              </g>
            )}

            {/* Fluffy Ears (Off-white outer, pastel pink inner) */}
            <circle cx="62" cy="58" r="24" fill="url(#teddyFur)" stroke="#F5D0DC" strokeWidth="1.5" />
            <circle cx="62" cy="59" r="14" fill="#FBCFE8" />
            <circle cx="158" cy="58" r="24" fill="url(#teddyFur)" stroke="#F5D0DC" strokeWidth="1.5" />
            <circle cx="158" cy="59" r="14" fill="#FBCFE8" />

            {/* Chubby Plush Body */}
            <ellipse cx="110" cy="154" rx="46" ry="40" fill="url(#teddyFur)" stroke="#F5D0DC" strokeWidth="1.5" />
            <ellipse cx="110" cy="156" rx="30" ry="26" fill="url(#teddyBelly)" />

            {/* Cute Little Arms */}
            <ellipse
              cx="63"
              cy="144"
              rx="15"
              ry="23"
              transform="rotate(26 63 144)"
              fill="url(#teddyFur)"
              stroke="#F5D0DC"
              strokeWidth="1.5"
            />
            <ellipse
              cx="157"
              cy="144"
              rx="15"
              ry="23"
              transform="rotate(-26 157 144)"
              fill="url(#teddyFur)"
              stroke="#F5D0DC"
              strokeWidth="1.5"
            />

            {/* Chubby Feet with Pink Paw Pads */}
            <ellipse cx="80" cy="186" rx="18" ry="13" fill="url(#teddyFur)" stroke="#F5D0DC" strokeWidth="1.5" />
            <ellipse cx="80" cy="187" rx="9" ry="6" fill="#F9A8D4" />
            <circle cx="74" cy="180" r="2.2" fill="#F9A8D4" />
            <circle cx="80" cy="178.5" r="2.2" fill="#F9A8D4" />
            <circle cx="86" cy="180" r="2.2" fill="#F9A8D4" />

            <ellipse cx="140" cy="186" rx="18" ry="13" fill="url(#teddyFur)" stroke="#F5D0DC" strokeWidth="1.5" />
            <ellipse cx="140" cy="187" rx="9" ry="6" fill="#F9A8D4" />
            <circle cx="134" cy="180" r="2.2" fill="#F9A8D4" />
            <circle cx="140" cy="178.5" r="2.2" fill="#F9A8D4" />
            <circle cx="146" cy="180" r="2.2" fill="#F9A8D4" />

            {/* Big Round Kawaii Head */}
            <ellipse cx="110" cy="92" rx="52" ry="46" fill="url(#teddyFur)" stroke="#F5D0DC" strokeWidth="1.5" />

            {/* Soft Snout */}
            <ellipse cx="110" cy="105" rx="20" ry="15" fill="#FFF9FA" />

            {/* Cute Pink Button Nose */}
            <ellipse cx="110" cy="98" rx="6.5" ry="4.5" fill="#FB7185" />
            <ellipse cx="108.5" cy="96.8" rx="2" ry="1.1" fill="#FFE4E6" />

            {/* Rosy Blushing Cheeks */}
            <ellipse
              cx="74"
              cy="102"
              rx="10"
              ry="6"
              fill="#F472B6"
              opacity={moodStage === 'shy' ? 0.45 : 0.75}
            />
            <ellipse
              cx="146"
              cy="102"
              rx="10"
              ry="6"
              fill="#F472B6"
              opacity={moodStage === 'shy' ? 0.45 : 0.75}
            />

            {/* Big Sparkly Kawaii Eyes */}
            {moodStage === 'ecstatic' ? (
              <>
                <path
                  d="M78 87 Q86 77 94 87"
                  fill="none"
                  stroke="#3B1E2B"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <path
                  d="M126 87 Q134 77 142 87"
                  fill="none"
                  stroke="#3B1E2B"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <circle cx="86" cy="86" r="7" fill="#2B193D" />
                <circle cx="83.8" cy="83.5" r="2.6" fill="#FFFFFF" />
                <circle cx="88.5" cy="88.5" r="1.3" fill="#FFFFFF" />

                <circle cx="134" cy="86" r="7" fill="#2B193D" />
                <circle cx="131.8" cy="83.5" r="2.6" fill="#FFFFFF" />
                <circle cx="136.5" cy="88.5" r="1.3" fill="#FFFFFF" />
              </>
            )}

            {/* Cute :3 Mouth */}
            {moodStage === 'shy' ? (
              <path
                d="M104 111 Q110 113 116 111"
                fill="none"
                stroke="#4A2535"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M101 107 Q105.5 113 110 108 Q114.5 113 119 107"
                fill="none"
                stroke="#4A2535"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Pastel Pink Satin Bow */}
            <g transform="translate(110, 129)">
              <path d="M-2 0 L-16 -9 L-16 9 Z" fill="url(#pinkBow)" />
              <path d="M2 0 L16 -9 L16 9 Z" fill="url(#pinkBow)" />
              <circle cx="0" cy="0" r="4.5" fill="#FB7185" />
            </g>

            {/* Glowing Pink Heart Held on Belly */}
            <path
              d="M110 174 C110 174 92 162 92 150 C92 143 98 139 104 139 C107.5 139 110 142 110 142 C110 142 112.5 139 116 139 C122 139 128 143 128 150 C128 162 110 174 110 174 Z"
              fill={won ? '#FB7185' : '#F472B6'}
              stroke="#FFF5F7"
              strokeWidth="1.5"
            />
          </svg>
        </motion.button>

        {/* Floating Treat & Alarm Bubbles */}
        <AnimatePresence>
          {playing &&
            items.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleItemTap(item)}
                initial={{ opacity: 0, scale: 0.4, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                exit={{ opacity: 0, scale: 0.3 }}
                transition={{
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.25 },
                  y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center rounded-2xl border px-3 py-2 backdrop-blur-md transition-transform hover:scale-110 active:scale-95 ${
                  item.kind === 'alarm'
                    ? 'border-rose-blush/50 bg-rose-blush/15 text-rose-blush'
                    : 'border-champagne-glow/45 bg-white/10 text-[#FDF8FC] shadow-[0_0_20px_rgba(253,230,138,0.28)]'
                }`}
              >
                <span className="text-xl leading-none sm:text-2xl">{item.emoji}</span>
                <span className="mt-1 text-[10px] font-semibold tracking-wide">{item.label}</span>
              </motion.button>
            ))}
        </AnimatePresence>

        {/* Floating +Score Feedback */}
        <AnimatePresence>
          {feedbacks.map((fb) => (
            <motion.span
              key={fb.id}
              initial={{ opacity: 1, y: 0, scale: 0.9 }}
              animate={{ opacity: 0, y: -32, scale: 1.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75 }}
              style={{ left: `${fb.x}%`, top: `${fb.y}%` }}
              className={`pointer-events-none absolute z-30 -translate-x-1/2 text-xs font-bold sm:text-sm ${
                fb.isBad ? 'text-rose-blush' : 'text-champagne-glow'
              }`}
            >
              {fb.text}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Start Overlay */}
        {!playing && !won && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-midnight-950/65 p-6 text-center backdrop-blur-[3px]">
            <p className="font-script text-2xl text-rose-petal sm:text-3xl">
              Meet your cozy New Year Teddy! 🧸
            </p>
            <p className="mt-2 max-w-sm text-xs font-light text-[#F4E8F8]/85 sm:text-sm">
              Fill his Cuddle Meter to 100% by tapping floating hugs, hot cocoa &amp; love notes —
              and click Teddy himself for extra hugs!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="btn-champagne mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Wake Up Teddy ✨</span>
            </button>
          </div>
        )}
      </div>

      {/* Win Banner */}
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="glass-panel-gold mx-auto mt-6 max-w-xl rounded-3xl p-6 text-center"
          >
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-glow">
              <Sparkles className="h-3.5 w-3.5" />
              {alreadyCompleted ? 'Teddy Bestie Unlocked ✨' : '2/3 Unlocked ✨'}
            </p>
            <h4 className="mt-2 font-display text-2xl font-semibold text-[#FFF9EE] sm:text-3xl">
              Teddy Is 100% Happy &amp; Officially Yours! 🧸❤️
            </h4>
            <p className="mt-2 text-xs font-light text-[#F4E8F8]/85 sm:text-sm">
              He promises unlimited cozy hugs whenever I&apos;m not right there beside you. Ready for
              your Mystery Gifts?
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="btn-glass inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium"
              >
                <Heart className="h-3.5 w-3.5" />
                <span>Hug Again</span>
              </button>
              <button
                type="button"
                onClick={onNextGame}
                className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold sm:text-sm"
              >
                <span>Next: Mystery Gifts</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
