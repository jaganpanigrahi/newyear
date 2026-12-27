import { AnimatePresence, motion } from 'framer-motion';
import { Check, Gift, Heart, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { SurpriseStorageState } from '../types';
import { HeartCatcherGame } from './games/HeartCatcherGame';
import { MysteryGiftsGame } from './games/MysteryGiftsGame';
import { QuizGame } from './games/QuizGame';

type GameTab = 'quiz' | 'hearts' | 'gifts';

interface MiniGamesProps {
  progress: SurpriseStorageState;
  onUpdateProgress: (patch: Partial<SurpriseStorageState>) => void;
  onResetGames: () => void;
}

export function MiniGames({ progress, onUpdateProgress, onResetGames }: MiniGamesProps) {
  const [activeTab, setActiveTab] = useState<GameTab>('quiz');

  const completedCount = [
    progress.quizCompleted,
    progress.heartsCompleted,
    progress.giftsCompleted,
  ].filter(Boolean).length;

  const tabs: {
    id: GameTab;
    label: string;
    shortLabel: string;
    done: boolean;
    icon: typeof HelpCircle;
  }[] = [
    {
      id: 'quiz',
      label: 'How Well Do You Know Me?',
      shortLabel: 'Quiz',
      done: progress.quizCompleted,
      icon: HelpCircle,
    },
    {
      id: 'hearts',
      label: 'Catch the Hearts',
      shortLabel: 'Hearts',
      done: progress.heartsCompleted,
      icon: Heart,
    },
    {
      id: 'gifts',
      label: 'Mystery Gifts',
      shortLabel: 'Gifts',
      done: progress.giftsCompleted,
      icon: Gift,
    },
  ];

  return (
    <section
      id="mini-games"
      className="relative mx-auto w-full max-w-5xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-petal backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          Chapter II · Make A Little Magic
        </p>
        <h2 className="font-display text-[clamp(2.3rem,5vw,4rem)] font-medium leading-[1.08] text-[#FDF8FC]">
          First, let&apos;s <span className="italic gradient-text-gold">play a little</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-[#F4E8F8]/80 sm:text-base">
          Three tiny surprises waiting to unlock before my letter. Take your time — every game saves
          your progress automatically.
        </p>

        {/* Completion pill & reset */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
              completedCount === 3
                ? 'border-champagne-glow/55 bg-champagne-glow/15 text-champagne-glow shadow-[0_0_24px_rgba(253,230,138,0.28)]'
                : 'border-white/15 bg-white/5 text-[#F4E8F8]/85'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {completedCount === 3 ? '3/3 Unlocked ✨' : `${completedCount}/3 Unlocked`}
            </span>
          </div>

          {(completedCount > 0 || progress.openedGifts.length > 0 || progress.heartsBestScore > 0) && (
            <button
              type="button"
              onClick={onResetGames}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#E9D5FF]/70 transition hover:border-white/25 hover:text-[#FDF8FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset progress</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Switcher tabs */}
      <div
        role="tablist"
        aria-label="Mini games"
        className="glass-panel mx-auto mt-10 flex w-full max-w-2xl items-center gap-1.5 rounded-full p-1.5"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow sm:text-[13px] ${
                isActive
                  ? 'bg-gradient-to-r from-rose-silk/90 via-lavender-dream/85 to-champagne-glow/90 text-[#261233] shadow-[0_6px_22px_-6px_rgba(244,114,182,0.65)]'
                  : 'text-[#F4E8F8]/80 hover:bg-white/[0.06] hover:text-[#FDF8FC]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden truncate sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              {tab.done && (
                <span
                  aria-label="Completed"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    isActive
                      ? 'bg-[#261233]/20 text-[#261233]'
                      : 'bg-champagne-glow/20 text-champagne-glow'
                  }`}
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active game stage */}
      <div className="glass-panel mt-7 min-h-[430px] overflow-hidden rounded-[30px] p-5 sm:p-8 md:p-10">
        <AnimatePresence mode="wait">
          {activeTab === 'quiz' && (
            <motion.div
              key="quiz-panel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <QuizGame
                bestScore={progress.quizBestScore}
                onComplete={(score) =>
                  onUpdateProgress({
                    quizCompleted: true,
                    quizBestScore:
                      progress.quizBestScore === null
                        ? score
                        : Math.max(progress.quizBestScore, score),
                  })
                }
                onNextGame={() => setActiveTab('hearts')}
              />
            </motion.div>
          )}

          {activeTab === 'hearts' && (
            <motion.div
              key="hearts-panel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <HeartCatcherGame
                bestScore={progress.heartsBestScore}
                alreadyCompleted={progress.heartsCompleted}
                onScoreUpdate={(score, unlocked) =>
                  onUpdateProgress({
                    heartsBestScore: Math.max(progress.heartsBestScore, score),
                    heartsCompleted: progress.heartsCompleted || unlocked,
                  })
                }
                onNextGame={() => setActiveTab('gifts')}
              />
            </motion.div>
          )}

          {activeTab === 'gifts' && (
            <motion.div
              key="gifts-panel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <MysteryGiftsGame
                openedGifts={progress.openedGifts}
                onToggleGift={(nextOpened) =>
                  onUpdateProgress({
                    openedGifts: nextOpened,
                    giftsCompleted: nextOpened.length >= 3,
                  })
                }
                onResetGifts={() =>
                  onUpdateProgress({
                    openedGifts: [],
                    giftsCompleted: false,
                  })
                }
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
