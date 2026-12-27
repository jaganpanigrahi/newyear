import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, RotateCcw, Smile, Sparkles, Trophy } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../../data/content';

interface QuizGameProps {
  bestScore: number | null;
  onComplete: (score: number) => void;
  onNextGame: () => void;
}

export function QuizGame({ bestScore, onComplete, onNextGame }: QuizGameProps) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[step];
  const total = QUIZ_QUESTIONS.length;
  const selectedOption = selectedIdx !== null ? current.options[selectedIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    if (current.options[idx].isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= total) {
      setFinished(true);
      onComplete(score);
    } else {
      setStep((s) => s + 1);
      setSelectedIdx(null);
    }
  };

  const restart = () => {
    setStep(0);
    setScore(0);
    setSelectedIdx(null);
    setFinished(false);
  };

  const getTierCopy = (finalScore: number) => {
    if (finalScore === total) {
      return {
        badge: 'Soulmate-Level Bestie ✨',
        line: 'Perfect score! Honestly, it is a little unfair how well you know me.',
      };
    }
    if (finalScore >= 3) {
      return {
        badge: 'Certified Favorite Human 💕',
        line: 'So close to perfection — and definitely enough to earn extra coffee & dessert!',
      };
    }
    return {
      badge: 'Mystery Queen 😊',
      line: 'Looks like we simply need more late-night talks so you can get all my clues!',
    };
  };

  if (finished) {
    const tier = getTierCopy(score);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[360px] flex-col items-center justify-center py-6 text-center"
      >
        <motion.div
          initial={{ scale: 0.6, rotate: -14 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-champagne-glow/45 bg-gradient-to-tr from-rose-silk/25 to-champagne-glow/25 text-champagne-glow shadow-[0_0_32px_rgba(253,230,138,0.3)]"
        >
          <Trophy className="h-7 w-7" />
        </motion.div>

        <span className="rounded-full border border-champagne-glow/35 bg-champagne-glow/10 px-4 py-1 text-xs font-semibold tracking-wide text-champagne-glow">
          {tier.badge}
        </span>
        <h3 className="mt-4 font-display text-4xl font-semibold text-[#FDF8FC] sm:text-5xl">
          {score} <span className="text-2xl text-[#E9D5FF]/60">/ {total}</span>
        </h3>
        <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-[#F4E8F8]/80 sm:text-base">
          {tier.line}
        </p>

        {bestScore !== null && (
          <p className="mt-3 text-xs text-rose-petal/80">
            Personal best saved: {Math.max(bestScore, score)} / {total}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={restart}
            className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
          <button
            type="button"
            onClick={onNextGame}
            className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            <span>Next Game</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Header row */}
      <div className="flex items-center justify-between text-xs font-medium text-[#E9D5FF]/75">
        <span>
          Question {step + 1} of {total}
        </span>
        <span className="inline-flex items-center gap-1.5 text-champagne-glow">
          <Sparkles className="h-3.5 w-3.5" />
          Score: {score}
          {bestScore !== null && (
            <span className="ml-1 text-[#E9D5FF]/50">· Best {bestScore}</span>
          )}
        </span>
      </div>

      {/* Progress shimmer bar */}
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-rose-silk via-lavender-dream to-champagne-glow"
          initial={false}
          animate={{ width: `${((step + (selectedIdx !== null ? 1 : 0)) / total) * 100}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.32 }}
          className="mt-7"
        >
          <h3 className="font-display text-2xl font-medium leading-snug text-[#FDF8FC] sm:text-3xl">
            {current.question}
          </h3>

          <div className="mt-6 space-y-3">
            {current.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isRevealed = selectedIdx !== null;
              let stateStyle =
                'border-white/[0.14] bg-white/[0.045] text-[#F4E8F8] hover:border-rose-petal/45 hover:bg-white/[0.09]';
              if (isRevealed) {
                if (opt.isCorrect) {
                  stateStyle =
                    'border-champagne-glow/65 bg-champagne-glow/[0.14] text-[#FFF9EB] shadow-[0_0_24px_-8px_rgba(253,230,138,0.45)]';
                } else if (isSelected && !opt.isCorrect) {
                  stateStyle = 'border-rose-blush/55 bg-rose-blush/[0.14] text-[#FFE4E6]';
                } else {
                  stateStyle = 'border-white/[0.08] bg-white/[0.02] text-[#F4E8F8]/50';
                }
              }

              return (
                <motion.button
                  key={opt.label}
                  type="button"
                  disabled={isRevealed}
                  onClick={() => handleSelect(idx)}
                  animate={
                    isSelected
                      ? opt.isCorrect
                        ? { scale: [1, 1.03, 1] }
                        : { x: [0, -7, 7, -4, 4, 0] }
                      : {}
                  }
                  transition={{ duration: 0.42 }}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow sm:text-[15px] ${stateStyle}`}
                >
                  <span>{opt.label}</span>
                  {isRevealed && opt.isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-champagne-glow" />
                  )}
                  {isRevealed && isSelected && !opt.isCorrect && (
                    <Smile className="h-5 w-5 shrink-0 text-rose-petal" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Instant playful reaction */}
          <AnimatePresence>
            {selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.12] bg-midnight-950/55 px-5 py-4 sm:flex-row sm:items-center"
              >
                <p className="text-sm font-light text-[#FDF8FC]/90">{selectedOption.reaction}</p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-champagne inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold sm:text-sm"
                >
                  <span>{step + 1 >= total ? 'See Result' : 'Next'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
