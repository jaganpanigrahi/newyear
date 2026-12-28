import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HER_PHOTOS, MEMORIES } from '../../data/content';

interface MemoryCard {
  uid: number;
  pairId: string;
  image: string;
  title: string;
  objectPosition: string;
  matchNote: string;
}

interface MemoryMatchGameProps {
  bestMoves: number;
  alreadyCompleted: boolean;
  onComplete: (moves: number) => void;
  onNextGame: () => void;
}

interface PairSource {
  pairId: string;
  image: string;
  title: string;
  objectPosition: string;
  matchNote: string;
}

const PAIR_SOURCES: PairSource[] = [
  {
    pairId: HER_PHOTOS[0]?.id ?? 'photo-1',
    image: HER_PHOTOS[0]?.image ?? MEMORIES[0].image,
    title: HER_PHOTOS[0]?.tag ?? 'Seaside Calm',
    objectPosition: HER_PHOTOS[0]?.objectPosition ?? '50% 50%',
    matchNote: 'Matched! You make every loud day feel this peaceful 🌊✨',
  },
  {
    pairId: HER_PHOTOS[1]?.id ?? 'photo-2',
    image: HER_PHOTOS[1]?.image ?? MEMORIES[1].image,
    title: HER_PHOTOS[1]?.tag ?? 'Golden Glow',
    objectPosition: HER_PHOTOS[1]?.objectPosition ?? '50% 50%',
    matchNote: 'Matched! Honestly, that smile is completely unfair 😊❤️',
  },
  {
    pairId: HER_PHOTOS[2]?.id ?? 'photo-3',
    image: HER_PHOTOS[2]?.image ?? MEMORIES[2].image,
    title: HER_PHOTOS[2]?.tag ?? 'Pure Grace',
    objectPosition: HER_PHOTOS[2]?.objectPosition ?? '50% 24%',
    matchNote: 'Matched! Straight out of a favorite film, every time ✨',
  },
  {
    pairId: MEMORIES[0].id,
    image: MEMORIES[0].image,
    title: 'First Snap',
    objectPosition: '50% 50%',
    matchNote: 'Matched! Who knew one little snap would start all of this? 👻💫',
  },
  {
    pairId: MEMORIES[1].id,
    image: MEMORIES[1].image,
    title: 'Late Night Reels',
    objectPosition: '50% 50%',
    matchNote: 'Matched! Every funny reel was just an excuse to talk to you 💬',
  },
  {
    pairId: MEMORIES[2].id,
    image: MEMORIES[2].image,
    title: 'Pinned at Top',
    objectPosition: '50% 50%',
    matchNote: 'Matched! Still my favorite notification on the whole phone 💖',
  },
];

function createShuffledDeck(): MemoryCard[] {
  const doubled = [...PAIR_SOURCES, ...PAIR_SOURCES].map((item, idx) => ({
    ...item,
    uid: idx + 1,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export function MemoryMatchGame({
  bestMoves,
  alreadyCompleted,
  onComplete,
  onNextGame,
}: MemoryMatchGameProps) {
  const [cards, setCards] = useState<MemoryCard[]>(() => createShuffledDeck());
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [lastMatchNote, setLastMatchNote] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (checkTimerRef.current !== null) {
        window.clearTimeout(checkTimerRef.current);
      }
    };
  }, []);

  const allMatched = matchedPairIds.length === PAIR_SOURCES.length;

  const handleRestart = () => {
    if (checkTimerRef.current !== null) {
      window.clearTimeout(checkTimerRef.current);
    }
    setCards(createShuffledDeck());
    setFlippedIds([]);
    setMatchedPairIds([]);
    setMoves(0);
    setLastMatchNote(null);
    setIsChecking(false);
  };

  const handleCardClick = (card: MemoryCard) => {
    if (isChecking) return;
    if (flippedIds.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setIsChecking(true);

      const firstCard = cards.find((c) => c.uid === nextFlipped[0]);
      const secondCard = card;

      if (firstCard && firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedPairIds, secondCard.pairId];
        setMatchedPairIds(nextMatched);
        setLastMatchNote(secondCard.matchNote);
        setFlippedIds([]);
        setIsChecking(false);

        if (nextMatched.length === PAIR_SOURCES.length) {
          onComplete(nextMoves);
        }
      } else {
        checkTimerRef.current = window.setTimeout(() => {
          setFlippedIds([]);
          setIsChecking(false);
        }, 760);
      }
    }
  };

  return (
    <div>
      {/* Header & stats */}
      <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <h3 className="font-display text-2xl font-medium text-[#FDF8FC] sm:text-3xl">
            Match Our Moments
          </h3>
          <p className="mt-1 text-xs font-light text-[#F4E8F8]/75 sm:text-sm">
            Flip the cards to pair all 6 memories &amp; unlock a sweet note with every match.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#FDF8FC]">
            Pairs:{' '}
            <span className="text-champagne-glow">
              {matchedPairIds.length}/{PAIR_SOURCES.length}
            </span>
          </div>
          <div className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#FDF8FC]">
            Moves: <span className="text-rose-petal">{moves}</span>
          </div>
          {bestMoves > 0 && (
            <div className="rounded-full border border-champagne-glow/30 bg-champagne-glow/10 px-3.5 py-1.5 text-xs font-semibold text-champagne-glow">
              Best: {bestMoves}
            </div>
          )}
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Shuffle cards"
            className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Live sweet note toast on match */}
      <div className="mb-5 min-h-[32px] text-center">
        <AnimatePresence mode="wait">
          {lastMatchNote && !allMatched && (
            <motion.p
              key={lastMatchNote}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2 rounded-full border border-rose-petal/35 bg-rose-silk/10 px-4 py-1 text-xs font-medium text-champagne-glow sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-rose-petal" />
              <span>{lastMatchNote}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* 3D Flip Card Grid */}
      <div className="mx-auto grid max-w-2xl grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
        {cards.map((card) => {
          const isFlipped = flippedIds.includes(card.uid);
          const isMatched = matchedPairIds.includes(card.pairId);
          const showFront = isFlipped || isMatched;

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={showFront}
              aria-label={showFront ? card.title : 'Flip memory card'}
              className="perspective-1400 group relative aspect-[4/5] w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow"
            >
              <motion.div
                initial={false}
                animate={{ rotateY: showFront ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="preserve-3d relative h-full w-full"
              >
                {/* Card Back */}
                <div className="backface-hidden glass-panel-gold absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-champagne-glow/30 p-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-rose-petal/60">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-champagne-glow/25"
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-petal/35 bg-rose-silk/15 text-champagne-glow shadow-[0_0_20px_rgba(244,114,182,0.28)] sm:h-12 sm:w-12">
                    <Heart className="h-4 w-4 fill-rose-petal/80 text-rose-petal sm:h-5 sm:w-5" />
                  </div>
                  <span className="mt-2 font-script text-base text-champagne-glow/85 sm:text-lg">
                    Tap me ✨
                  </span>
                </div>

                {/* Card Front */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className={`backface-hidden absolute inset-0 overflow-hidden rounded-2xl border-2 bg-midnight-900 shadow-lg ${
                    isMatched
                      ? 'border-champagne-glow/85 shadow-[0_0_24px_-4px_rgba(253,230,138,0.6)]'
                      : 'border-rose-petal/60'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{ objectPosition: card.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-2.5 py-2">
                    <span className="truncate text-[11px] font-semibold text-[#FDF8FC] drop-shadow">
                      {card.title}
                    </span>
                    {isMatched && (
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-champagne-glow text-[#261233]">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      {/* Completion Banner */}
      <AnimatePresence>
        {allMatched && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="glass-panel-gold mx-auto mt-7 max-w-xl rounded-3xl p-6 text-center"
          >
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-glow">
              <Sparkles className="h-3.5 w-3.5" />
              {alreadyCompleted ? 'Memory Master ✨' : '2/3 Unlocked ✨'}
            </p>
            <h4 className="mt-2 font-display text-2xl font-semibold text-[#FFF9EE] sm:text-3xl">
              Every Moment Matched in {moves} Moves! ❤️
            </h4>
            <p className="mt-2 text-xs font-light text-[#F4E8F8]/85 sm:text-sm">
              You remembered every little piece of us. One final surprise is waiting in Mystery
              Gifts!
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="btn-glass inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Play Again</span>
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
