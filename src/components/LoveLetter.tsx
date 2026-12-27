import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, FastForward, Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { LETTER_PARAGRAPHS, SENDER_SIGN_OFF } from '../data/content';

export function LoveLetter() {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed');
  const [typedCount, setTypedCount] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);

  const fullText = useMemo(() => LETTER_PARAGRAPHS.join('\n\n'), []);

  useEffect(() => {
    if (stage !== 'open') return;
    if (typedCount >= fullText.length) return;

    const currentChar = fullText[typedCount];
    const delay =
      currentChar === '\n'
        ? 220
        : currentChar === '.' || currentChar === '!' || currentChar === ','
          ? 85
          : 26;

    const timer = window.setTimeout(() => {
      setTypedCount((c) => Math.min(fullText.length, c + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [stage, typedCount, fullText, replayNonce]);

  const openEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setTypedCount(0);
    window.setTimeout(() => {
      setStage('open');
    }, 950);
  };

  const skipTyping = () => setTypedCount(fullText.length);

  const replayTyping = () => {
    setTypedCount(0);
    setReplayNonce((n) => n + 1);
  };

  const closeEnvelope = () => {
    setStage('sealed');
    setTypedCount(0);
  };

  const scrollToInvitation = () => {
    document.getElementById('date-invitation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const displayedText = fullText.slice(0, typedCount);
  const displayedParagraphs = displayedText.split('\n\n');
  const isFinishedTyping = typedCount >= fullText.length;

  return (
    <section
      id="love-letter"
      className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Warm starlight ambient halo behind envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,230,138,0.12)_0%,rgba(244,114,182,0.11)_44%,transparent_72%)] blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-12 text-center"
      >
        <p className="mb-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-champagne-glow/25 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-glow backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          Chapter III · From My Heart
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4rem)] font-medium leading-[1.08] text-[#FDF8FC]">
          A note I kept <span className="italic gradient-text-romantic">just for you</span>
        </h2>
      </motion.div>

      <div className="relative z-10 flex w-full flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <motion.div
              key="envelope-view"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              {/* 3D CSS Envelope with extra top clearance so open flap stays below title */}
              <div className="perspective-1400 relative mt-10 sm:mt-14">
                <motion.button
                  type="button"
                  onClick={openEnvelope}
                  aria-label="Tap the wax seal to open the letter"
                  animate={
                    stage === 'sealed'
                      ? { y: [0, -8, 0] }
                      : { y: 12, scale: 1.03 }
                  }
                  transition={
                    stage === 'sealed'
                      ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.5 }
                  }
                  className="group relative h-[220px] w-[320px] cursor-pointer rounded-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow sm:h-[260px] sm:w-[420px]"
                >
                  {/* Envelope shadow & base back wall */}
                  <div className="preserve-3d relative h-full w-full rounded-[14px] bg-gradient-to-br from-[#F3DDD5] via-[#EBD0C8] to-[#DEC0B8] shadow-[0_36px_80px_-24px_rgba(0,0,0,0.9),0_0_50px_-14px_rgba(253,230,138,0.28)]">
                    {/* Inner blush silk lining */}
                    <div className="absolute inset-2 rounded-[10px] bg-gradient-to-b from-[#D79AA9] via-[#E7B7C2] to-[#F4D9DC]" />

                    {/* Letter peeking & sliding upward during opening */}
                    <motion.div
                      animate={stage === 'opening' ? { y: -92, scale: 0.98 } : { y: 0, scale: 0.92 }}
                      transition={{ delay: stage === 'opening' ? 0.35 : 0, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="letter-paper absolute inset-x-5 top-5 z-10 flex h-[80%] flex-col items-center justify-center rounded-[10px] px-4 text-center"
                    >
                      <p className="font-script text-2xl text-[#5F2E50]">Hey Bestie! ❤️</p>
                      <div className="mt-2 h-1.5 w-24 rounded-full bg-[#2B193D]/[0.12]" />
                      <div className="mt-2 h-1.5 w-32 rounded-full bg-[#2B193D]/10" />
                    </motion.div>

                    {/* Left & right side envelope folds */}
                    <div className="envelope-left-fold pointer-events-none absolute inset-0 z-20 rounded-l-[14px] bg-gradient-to-br from-[#F8E9E3] to-[#E6C7BE]" />
                    <div className="envelope-right-fold pointer-events-none absolute inset-0 z-20 rounded-r-[14px] bg-gradient-to-bl from-[#F8E9E3] to-[#E1C1B7]" />
                    {/* Bottom fold */}
                    <div className="envelope-bottom-fold pointer-events-none absolute inset-0 z-20 rounded-b-[14px] bg-gradient-to-t from-[#E3C1B7] via-[#F2DDD6] to-[#FAF0EC] shadow-[inset_0_2px_8px_rgba(80,40,60,0.08)]" />

                    {/* Top 3D triangular flap (compact h-[62%] so it opens cleanly beneath title) */}
                    <motion.div
                      initial={false}
                      animate={{ rotateX: stage === 'opening' ? -168 : 0 }}
                      transition={{ duration: 0.62, ease: [0.42, 0, 0.2, 1] }}
                      style={{ transformOrigin: 'top center', zIndex: stage === 'opening' ? 5 : 30 }}
                      className="preserve-3d envelope-flap-shape pointer-events-none absolute inset-x-0 top-0 h-[62%] rounded-t-[14px] bg-gradient-to-b from-[#FAF0EB] via-[#F1DCD4] to-[#E2BFB4] shadow-[0_8px_18px_rgba(43,25,61,0.16)]"
                    />

                    {/* Static centering wrapper so Framer Motion scale/rotate never shifts the wax seal */}
                    <div className="absolute left-1/2 top-[58%] z-40 -translate-x-1/2 -translate-y-1/2">
                      <motion.div
                        animate={
                          stage === 'opening'
                            ? { scale: 1.25, opacity: 0, rotate: 18 }
                            : { scale: 1, opacity: 1, rotate: 0 }
                        }
                        transition={{ duration: 0.35 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFF1C4]/80 bg-[radial-gradient(circle_at_30%_30%,#FFF4C7_0%,#F5D08A_45%,#C7923D_100%)] shadow-[0_8px_24px_rgba(43,25,61,0.45),0_0_26px_rgba(253,230,138,0.55)] transition-transform duration-300 group-hover:scale-110 sm:h-[70px] sm:w-[70px]"
                      >
                        <Heart className="h-6 w-6 fill-[#6E2244] text-[#6E2244] drop-shadow-sm" />
                      </motion.div>
                    </div>

                    {/* Tiny handwritten stamp */}
                    <span className="pointer-events-none absolute bottom-3 right-5 z-30 font-script text-lg text-[#5E3A54]/80">
                      For You ✨
                    </span>
                  </div>
                </motion.button>
              </div>

              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.6, repeat: Infinity }}
                className="mt-8 text-xs font-medium tracking-[0.2em] uppercase text-champagne-glow/90"
              >
                Tap the wax seal to open...
              </motion.p>
            </motion.div>
          ) : (
            <motion.article
              key="letter-card"
              initial={{ opacity: 0, y: 34, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="letter-paper relative w-full max-w-2xl rounded-[26px] px-7 py-10 sm:px-12 sm:py-14"
            >
              {/* Subtle top gold border & corner icon */}
              <div className="mb-6 flex items-center justify-between border-b border-[#2B193D]/[0.12] pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D4B6A]">
                  December · Right Before 2027
                </span>
                <button
                  type="button"
                  onClick={closeEnvelope}
                  aria-label="Close envelope"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2B193D]/15 bg-white/50 text-[#4B2B52] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Typewriter letter body (high contrast deep plum-charcoal ink) */}
              <div className="min-h-[260px] space-y-5 text-left text-[1.02rem] leading-[1.82] text-[#2B193D] sm:text-[1.1rem]">
                {displayedParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'font-script text-[2.15rem] font-semibold leading-tight text-[#5E2146] sm:text-[2.4rem]'
                        : i === LETTER_PARAGRAPHS.length - 1
                          ? 'font-display text-[1.4rem] font-semibold italic leading-relaxed text-[#471D46] sm:text-[1.55rem]'
                          : 'font-sans font-normal text-[#2B193D]'
                    }
                  >
                    {para}
                    {i === displayedParagraphs.length - 1 && !isFinishedTyping && (
                      <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-[#C44584] animate-pulse" />
                    )}
                  </p>
                ))}
              </div>

              {/* Signature reveals gently once typed */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: isFinishedTyping ? 1 : 0, y: isFinishedTyping ? 0 : 10 }}
                transition={{ duration: 0.6 }}
                className="mt-8 border-t border-[#2B193D]/10 pt-5 text-right"
              >
                <p className="font-script text-[1.65rem] leading-tight text-[#6E2244] sm:text-3xl">
                  {SENDER_SIGN_OFF},
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-[#7D4B6A]">
                  With a full heart &amp; one wish ✨
                </p>
              </motion.div>

              {/* Subtle controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {!isFinishedTyping ? (
                    <button
                      type="button"
                      onClick={skipTyping}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2B193D]/15 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-[#4B2B52] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                    >
                      <FastForward className="h-3.5 w-3.5" />
                      <span>Show full letter</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={replayTyping}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2B193D]/15 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-[#4B2B52] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={closeEnvelope}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#2B193D]/[0.12] px-3.5 py-1.5 text-xs font-medium text-[#6B4A6E] transition hover:bg-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                  >
                    <span>Close envelope</span>
                  </button>
                </div>

                {isFinishedTyping && (
                  <button
                    type="button"
                    onClick={scrollToInvitation}
                    className="btn-champagne inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold sm:text-sm"
                  >
                    <span>See my New Year wish... ✨</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
