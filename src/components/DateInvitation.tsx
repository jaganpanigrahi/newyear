import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, CalendarCheck2, Coffee, Eye, EyeOff, Heart, KeyRound, Lock, MailCheck, RotateCcw, Sparkles, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DATE_CHAPTER_PASSWORD, DATE_VIBES, RECIPIENT_NAME } from '../data/content';
import type { DateResponse, DateVibeOption } from '../types';
import { sendDateAcceptedEmail } from '../utils/sendDateEmail';
import { FireworksCanvas, type FireworksHandle } from './FireworksCanvas';

interface DateInvitationProps {
  isUnlocked: boolean;
  onUnlock: () => void;
  response: DateResponse;
  selectedVibe: string | null;
  onRespond: (resp: DateResponse) => void;
  onSelectVibe: (vibeId: string) => void;
  onInViewChange?: (inView: boolean) => void;
}

export function DateInvitation({
  isUnlocked,
  onUnlock,
  response,
  selectedVibe,
  onRespond,
  onSelectVibe,
  onInViewChange,
}: DateInvitationProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [noAttempts, setNoAttempts] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0, rotate: 0 });
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !onInViewChange) return;
    const observer = new IntersectionObserver(
      (entries) => {
        onInViewChange(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onInViewChange]);

  const triggerDateEmail = async (vibe?: DateVibeOption | null) => {
    setEmailStatus('sending');
    const result = await sendDateAcceptedEmail({
      recipientName: RECIPIENT_NAME,
      vibe: vibe ?? null,
    });
    setEmailStatus(result.ok ? 'sent' : 'idle');
  };

  const handleYes = () => {
    onRespond('yes');
    void triggerDateEmail(null);
    fireworksRef.current?.launchVolley(7);
    fireworksRef.current?.releaseHearts(64);
    window.setTimeout(() => {
      fireworksRef.current?.launchVolley(5);
      fireworksRef.current?.releaseHearts(40);
    }, 950);
  };

  const handleReplay = () => {
    setNoAttempts(0);
    setNoOffset({ x: 0, y: 0, rotate: 0 });
    onRespond(null);
  };

  const NO_BUTTON_LABELS = [
    'No 🙈',
    'Nice try! 😜',
    'Too slow! 💨',
    'Catch me! ✨',
    'Wrong button! 😂',
    'Are you sure? 🥺',
    'Click YES! ❤️',
    'Hehe, nope! 🤭',
    'Unclickable! 💖',
  ];

  const dodgeNoButton = () => {
    setNoAttempts((prev) => prev + 1);

    const btn = noBtnRef.current;
    if (!btn) {
      setNoOffset((prev) => ({
        x: prev.x > 0 ? -120 : 120,
        y: prev.y > 0 ? -60 : 60,
        rotate: (Math.random() - 0.5) * 16,
      }));
      return;
    }

    const rect = btn.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const originCenterX = rect.left + rect.width / 2 - noOffset.x;
    const originCenterY = rect.top + rect.height / 2 - noOffset.y;

    const padX = Math.min(24, vw * 0.05);
    const minX = Math.max(-220, padX + rect.width / 2 - originCenterX);
    const maxX = Math.min(220, vw - padX - rect.width / 2 - originCenterX);
    const minY = Math.max(-130, 72 + rect.height / 2 - originCenterY);
    const maxY = Math.min(130, vh - 36 - rect.height / 2 - originCenterY);

    let nextX = noOffset.x;
    let nextY = noOffset.y;

    for (let i = 0; i < 8; i++) {
      const candidateX = minX + Math.random() * Math.max(10, maxX - minX);
      const candidateY = minY + Math.random() * Math.max(10, maxY - minY);
      const dist = Math.hypot(candidateX - noOffset.x, candidateY - noOffset.y);
      nextX = candidateX;
      nextY = candidateY;
      if (dist >= 85) break;
    }

    setNoOffset({
      x: Math.round(nextX),
      y: Math.round(nextY),
      rotate: Math.round((Math.random() - 0.5) * 18),
    });
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === DATE_CHAPTER_PASSWORD) {
      setPasswordError(false);
      onUnlock();
      fireworksRef.current?.launchVolley(2);
      fireworksRef.current?.releaseHearts(28);
    } else {
      setPasswordError(true);
      setShakeKey((k) => k + 1);
    }
  };

  const activeVibe = DATE_VIBES.find((v) => v.id === selectedVibe) ?? null;

  return (
    <section
      ref={sectionRef}
      id="date-invitation"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8"
    >
      {/* Seamless feathered velvet aurora dissolving softly into adjacent chapters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_54%_at_50%_48%,rgba(244,114,182,0.18)_0%,rgba(192,132,252,0.13)_42%,transparent_76%)] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(253,230,138,0.15)_0%,rgba(244,114,182,0.12)_38%,transparent_72%)] blur-3xl"
      />

      {/* Fireworks & floating hearts layer over section */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <FireworksCanvas ref={fireworksRef} />
      </div>

      {/* Shimmering constellation ring + multi-layered glowing animated heart centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.78 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-8 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-champagne-glow/25 shadow-[0_0_52px_rgba(244,114,182,0.28)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full border border-dashed border-rose-petal/35 animate-[spin_28s_linear_infinite]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-5 rounded-full bg-gradient-to-tr from-rose-silk/35 via-rose-blush/25 to-champagne-glow/35 blur-xl animate-pulse"
        />
        {!isUnlocked ? (
          <Lock
            aria-hidden="true"
            className="relative h-12 w-12 text-champagne-glow drop-shadow-[0_0_24px_rgba(253,230,138,0.85)] animate-pulse sm:h-14 sm:w-14"
          />
        ) : (
          <Heart
            aria-hidden="true"
            className={`relative h-14 w-14 animate-heartbeat-soft drop-shadow-[0_0_28px_rgba(251,113,133,0.9)] sm:h-16 sm:w-16 ${
              response === 'thinking'
                ? 'fill-rose-petal/85 text-lavender-mist'
                : 'fill-rose-blush text-champagne-glow'
            }`}
          />
        )}
        <Star
          aria-hidden="true"
          className="absolute -right-1 top-3 h-4 w-4 fill-champagne-glow text-champagne-glow animate-twinkle-soft"
        />
        <Star
          aria-hidden="true"
          className="absolute -left-2 bottom-5 h-3 w-3 fill-rose-petal text-rose-petal animate-twinkle-soft"
        />
      </motion.div>

      <div className="relative z-30 mx-auto w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {!isUnlocked && (
            <motion.div
              key="vault-locked"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-xl"
            >
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-champagne-glow/35 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-glow backdrop-blur-md">
                <Lock className="h-3.5 w-3.5" />
                Chapter IV · Secret Vault
              </p>

              <h2 className="font-display text-[clamp(2.35rem,5.8vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#FDF8FC]">
                Something <span className="italic gradient-text-romantic">Special</span> Is Waiting Inside
              </h2>

              <p className="mx-auto mt-4 max-w-md text-balance text-sm font-light leading-relaxed text-[#F4E8F8]/85 sm:text-base">
                I tucked my biggest New Year wish behind this velvet lock. Enter the secret code to
                open what my heart has been wanting to ask you…
              </p>

              <motion.form
                key={shakeKey}
                onSubmit={handleUnlockSubmit}
                initial={passwordError ? { x: -10 } : false}
                animate={passwordError ? { x: [0, -10, 10, -7, 7, 0] } : { x: 0 }}
                transition={{ duration: 0.42 }}
                className="glass-panel-gold mx-auto mt-8 rounded-[28px] p-6 sm:p-8"
              >
                <label htmlFor="date-vault-password" className="sr-only">
                  Enter secret password
                </label>
                <div className="relative flex items-center">
                  <KeyRound
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 h-4 w-4 text-champagne-glow/85"
                  />
                  <input
                    id="date-vault-password"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (passwordError) setPasswordError(false);
                    }}
                    placeholder="Enter your secret code..."
                    autoComplete="off"
                    className="w-full rounded-full border border-white/20 bg-midnight-950/75 py-3.5 pl-11 pr-12 text-sm text-[#FDF8FC] placeholder-[#E9D5FF]/45 shadow-inner outline-none transition focus:border-champagne-glow/75 focus:ring-2 focus:ring-champagne-glow/25 sm:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[#E9D5FF]/70 transition hover:bg-white/10 hover:text-champagne-glow focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {passwordError && (
                  <p className="mt-3 text-xs font-medium text-rose-blush">
                    Ooh, not quite that one! Try the secret code again ✨
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-romantic-glow mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide sm:text-base"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Unlock My Surprise</span>
                </button>

                <p className="mt-4 font-script text-lg text-rose-petal/90">
                  Sealed with stardust — meant only for you ❤️
                </p>
              </motion.form>
            </motion.div>
          )}

          {isUnlocked && response === null && (
            <motion.div
              key="question-state"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-champagne-glow/30 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-glow backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                Chapter IV · The Big Surprise
              </p>

              <h2 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-[#FDF8FC]">
                <span className="gradient-text-romantic">One Last Question...</span>{' '}
                <span className="inline-block align-middle text-[0.76em]">❤️</span>
              </h2>

              <div className="mx-auto mt-8 max-w-2xl space-y-4">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08, duration: 0.55 }}
                  className="text-balance text-base font-light leading-relaxed text-[#F4E8F8]/85 sm:text-lg md:text-xl"
                >
                  I don&apos;t want to start this New Year with just another wish...
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.18, duration: 0.55 }}
                  className="text-balance text-base font-light leading-relaxed text-[#F4E8F8]/90 sm:text-lg md:text-xl"
                >
                  I want to create a beautiful memory with you.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.28, duration: 0.55 }}
                  className="pt-2 font-display text-[clamp(1.75rem,3.6vw,2.65rem)] font-semibold italic leading-snug text-[#FFF9EC] drop-shadow-[0_4px_24px_rgba(244,114,182,0.35)]"
                >
                  So, would you like to go on a DATE with{' '}
                  <span className="whitespace-nowrap">me? 🥹❤️</span>
                </motion.p>
              </div>

              {/* Playful invitation buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.38, duration: 0.5 }}
                className="relative mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap"
              >
                <motion.button
                  type="button"
                  onClick={handleYes}
                  animate={{
                    scale: Math.min(1 + noAttempts * 0.035, 1.18),
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="btn-champagne inline-flex w-full max-w-[240px] items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold tracking-wide sm:w-auto sm:px-10"
                >
                  <span>YES! ❤️</span>
                </motion.button>

                <motion.button
                  ref={noBtnRef}
                  type="button"
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') dodgeNoButton();
                  }}
                  onPointerDown={(e) => {
                    if (e.pointerType !== 'mouse') {
                      e.preventDefault();
                      dodgeNoButton();
                    }
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    dodgeNoButton();
                  }}
                  animate={{
                    x: noOffset.x,
                    y: noOffset.y,
                    rotate: noOffset.rotate,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 22,
                    mass: 0.7,
                  }}
                  className="btn-glass relative z-40 inline-flex w-full max-w-[240px] select-none items-center justify-center gap-2 rounded-full border-rose-petal/35 bg-white/[0.06] px-7 py-4 text-base font-medium tracking-wide text-rose-petal shadow-[0_0_24px_-6px_rgba(244,114,182,0.35)] hover:border-champagne-glow/50 sm:w-auto sm:px-8"
                >
                  <span>
                    {noAttempts === 0
                      ? NO_BUTTON_LABELS[0]
                      : NO_BUTTON_LABELS[
                          1 + ((noAttempts - 1) % (NO_BUTTON_LABELS.length - 1))
                        ]}
                  </span>
                </motion.button>
              </motion.div>

              <AnimatePresence>
                {noAttempts > 0 && (
                  <motion.p
                    key={noAttempts <= 2 ? 'tease-1' : noAttempts <= 5 ? 'tease-2' : 'tease-3'}
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="mt-5 font-script text-xl text-champagne-glow/95 drop-shadow-[0_2px_12px_rgba(253,230,138,0.3)] sm:text-2xl"
                  >
                    {noAttempts <= 2
                      ? 'Haha, that button is a little shy! 🙈'
                      : noAttempts <= 5
                        ? "Plot twist: the 'No' button ran away! 🏃‍♀️💨"
                        : "Okay, it's officially unclickable—YES is waiting right there! 😉❤️"}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {isUnlocked && response === 'yes' && (
            <motion.div
              key="yes-state"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-gold mx-auto max-w-2xl rounded-[32px] p-7 sm:p-11"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-champagne-glow/40 bg-champagne-glow/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-glow">
                <Sparkles className="h-3.5 w-3.5" />
                Best Answer Ever
              </p>

              <h3 className="mt-4 font-display text-[clamp(2rem,4.8vw,3.3rem)] font-bold leading-tight text-[#FFF9EE]">
                YOU JUST MADE MY NEW YEAR SPECIAL! ❤️
              </h3>
              <p className="mt-4 text-base font-light leading-relaxed text-[#F4E8F8]/90 sm:text-lg">
                Okay, it&apos;s a date! Now let&apos;s make a beautiful memory together. 🥰
              </p>

              {emailStatus !== 'idle' && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-rose-petal/30 bg-rose-silk/10 px-4 py-1.5 text-xs font-medium text-rose-petal">
                  <MailCheck className="h-3.5 w-3.5 text-champagne-glow" />
                  <span>
                    {emailStatus === 'sending'
                      ? 'Sending your sweet YES note… 💌'
                      : 'A little love note was just sent! 💌'}
                  </span>
                </div>
              )}

              {/* Bonus sweet interactive vibe picker */}
              <div className="mt-8 border-t border-white/15 pt-7 text-left">
                <p className="mb-3.5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-champagne-glow/90">
                  Pick our first date vibe ✨
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {DATE_VIBES.map((vibe) => {
                    const isPicked = selectedVibe === vibe.id;
                    return (
                      <button
                        key={vibe.id}
                        type="button"
                        onClick={() => {
                          onSelectVibe(vibe.id);
                          void triggerDateEmail(vibe);
                          fireworksRef.current?.burstAt(0.5, 0.35, '#FDE68A');
                        }}
                        className={`rounded-2xl border px-4 py-3 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow ${
                          isPicked
                            ? 'border-champagne-glow/70 bg-gradient-to-r from-rose-silk/25 via-lavender-dream/20 to-champagne-glow/25 shadow-[0_0_24px_-8px_rgba(253,230,138,0.5)]'
                            : 'border-white/[0.12] bg-white/[0.04] hover:border-rose-petal/40 hover:bg-white/[0.08]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#FDF8FC]">{vibe.label}</span>
                          {isPicked && <CalendarCheck2 className="h-4 w-4 shrink-0 text-champagne-glow" />}
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#E9D5FF]/70">{vibe.subtitle}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Frosted Date Invitation Keepsake Card */}
                <AnimatePresence>
                  {activeVibe && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-5 rounded-2xl border border-dashed border-champagne-glow/55 bg-midnight-950/65 p-5 text-center backdrop-blur-md"
                    >
                      <p className="font-script text-2xl text-rose-petal">
                        Official Date Keepsake
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-[#FFF9EE]">
                        {RECIPIENT_NAME} &amp; Me · {activeVibe.label}
                      </p>
                      <p className="mt-1 text-xs text-champagne-glow/85">
                        {activeVibe.timeHint} · {activeVibe.subtitle}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('new-year')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="btn-champagne inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
                >
                  <span>Celebrate 2027 Together</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E9D5FF]/70 underline decoration-white/25 underline-offset-4 transition hover:text-[#FDF8FC]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Replay this moment</span>
                </button>
              </div>
            </motion.div>
          )}

          {isUnlocked && response === 'thinking' && (
            <motion.div
              key="thinking-state"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel mx-auto max-w-xl rounded-[30px] p-8 sm:p-11"
            >
              <motion.div
                animate={{ rotate: [-5, 5, -5], y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-rose-petal/35 bg-gradient-to-tr from-lavender-dream/25 to-rose-silk/25 text-champagne-glow shadow-[0_0_32px_rgba(249,168,212,0.3)]"
              >
                <Coffee className="h-7 w-7" />
              </motion.div>

              <h3 className="font-display text-3xl font-semibold text-[#FDF8FC] sm:text-4xl">
                Take all the time you{' '}
                <span className="whitespace-nowrap">need 😊</span>
              </h3>
              <p className="mt-4 text-balance text-base font-light leading-relaxed text-[#F4E8F8]/90 sm:text-lg">
                No pressure! Take your time. Your smile matters more than an answer. ❤️
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Return to the invitation</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('new-year')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <span>Happy New Year ✨</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
