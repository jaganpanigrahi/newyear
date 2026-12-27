import { AnimatePresence, motion } from 'framer-motion';
import { Gift, RotateCcw, Sparkles, Ticket } from 'lucide-react';
import { useState } from 'react';
import { GIFT_BOXES } from '../../data/content';
import type { GiftBoxItem } from '../../types';

interface MysteryGiftsGameProps {
  openedGifts: string[];
  onToggleGift: (nextOpened: string[]) => void;
  onResetGifts: () => void;
}

const THEME_STYLES = {
  rose: {
    box: 'from-[#9D2E68] via-[#C44483] to-[#7A1E50]',
    lid: 'from-[#F472B6] to-[#C84A88]',
    ribbon: 'from-[#FDE68A] via-[#F9D989] to-[#F5C563]',
    halo: 'rgba(244,114,182,0.42)',
    badge: 'text-rose-petal',
  },
  lavender: {
    box: 'from-[#4F328E] via-[#6D47BA] to-[#3B2172]',
    lid: 'from-[#A78BFA] to-[#7E57C2]',
    ribbon: 'from-[#F9A8D4] via-[#FDE68A] to-[#F9A8D4]',
    halo: 'rgba(192,132,252,0.44)',
    badge: 'text-lavender-mist',
  },
  gold: {
    box: 'from-[#8A5A19] via-[#B9822D] to-[#6C4410]',
    lid: 'from-[#FDE68A] to-[#D9A244]',
    ribbon: 'from-[#FB7185] via-[#F472B6] to-[#F9A8D4]',
    halo: 'rgba(253,230,138,0.52)',
    badge: 'text-champagne-glow',
  },
};

export function MysteryGiftsGame({
  openedGifts,
  onToggleGift,
  onResetGifts,
}: MysteryGiftsGameProps) {
  const [recentBurstId, setRecentBurstId] = useState<string | null>(null);

  const handleOpen = (gift: GiftBoxItem) => {
    if (openedGifts.includes(gift.id)) return;
    setRecentBurstId(gift.id);
    onToggleGift([...openedGifts, gift.id]);
    window.setTimeout(() => {
      setRecentBurstId((curr) => (curr === gift.id ? null : curr));
    }, 900);
  };

  return (
    <div>
      <div className="mb-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <h3 className="font-display text-2xl font-medium text-[#FDF8FC] sm:text-3xl">
            Pick a gift to unwrap
          </h3>
          <p className="mt-1 text-xs font-light text-[#F4E8F8]/75 sm:text-sm">
            Three ribbons, three little keepsakes — and one golden secret inside.
          </p>
        </div>

        {openedGifts.length > 0 && (
          <button
            type="button"
            onClick={onResetGifts}
            className="btn-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Wrap them back up</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {GIFT_BOXES.map((gift, idx) => {
          const isOpen = openedGifts.includes(gift.id);
          const theme = THEME_STYLES[gift.ribbonTheme];

          return (
            <div key={gift.id} className="relative flex h-full flex-col items-center">
              <motion.div
                layout
                className={`relative flex h-full min-h-[296px] w-full flex-col items-center justify-center rounded-[24px] border p-5 text-center transition-colors ${
                  isOpen
                    ? gift.isSpecial
                      ? 'border-champagne-glow/45 bg-gradient-to-b from-champagne-glow/[0.12] via-rose-silk/[0.08] to-midnight-950/60 shadow-[0_0_38px_-10px_rgba(253,230,138,0.42)]'
                      : 'border-white/20 bg-white/[0.06]'
                    : 'border-white/10 bg-white/[0.025] hover:border-white/25'
                }`}
              >
                {/* Sparkle burst on open */}
                <AnimatePresence>
                  {recentBurstId === gift.id && (
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                      {Array.from({ length: 14 }).map((_, i) => {
                        const angle = (Math.PI * 2 * i) / 14;
                        const dist = 70 + (i % 3) * 28;
                        return (
                          <motion.span
                            key={i}
                            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                            animate={{
                              x: Math.cos(angle) * dist,
                              y: Math.sin(angle) * dist - 14,
                              opacity: 0,
                              scale: 0.2,
                            }}
                            transition={{ duration: 0.72, ease: 'easeOut' }}
                            className="absolute h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: i % 2 === 0 ? '#FDE68A' : '#F9A8D4',
                              boxShadow: '0 0 10px rgba(253,230,138,0.9)',
                            }}
                          />
                        );
                      })}
                    </div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    <motion.button
                      key="closed"
                      type="button"
                      onClick={() => handleOpen(gift)}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85, y: -12 }}
                      whileHover={{ y: -6, rotate: idx % 2 === 0 ? -2.5 : 2.5 }}
                      whileTap={{ scale: 0.94 }}
                      className="group relative flex w-full flex-col items-center justify-center py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow rounded-2xl"
                    >
                      {/* Soft glowing halo behind gift */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 h-32 w-32 -translate-y-1/2 rounded-full blur-2xl transition-opacity duration-300 opacity-65 group-hover:opacity-100"
                        style={{ backgroundColor: theme.halo }}
                      />

                      {/* 3D CSS gift box */}
                      <div className="relative flex flex-col items-center">
                        {/* Bow loops */}
                        <div className="relative -mb-1.5 flex items-center justify-center">
                          <span
                            className={`h-6 w-7 -rotate-12 rounded-full border-2 border-white/30 bg-gradient-to-tr ${theme.ribbon} shadow-md`}
                          />
                          <span
                            className={`-ml-2 h-6 w-7 rotate-12 rounded-full border-2 border-white/30 bg-gradient-to-tl ${theme.ribbon} shadow-md`}
                          />
                        </div>
                        {/* Lid */}
                        <div
                          className={`relative z-10 h-7 w-28 rounded-[6px] bg-gradient-to-b ${theme.lid} shadow-lg transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-2`}
                        >
                          <span
                            className={`absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-gradient-to-r ${theme.ribbon}`}
                          />
                        </div>
                        {/* Box body */}
                        <div
                          className={`relative -mt-0.5 h-20 w-24 rounded-b-[10px] bg-gradient-to-br ${theme.box} shadow-2xl`}
                        >
                          <span
                            className={`absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-gradient-to-r ${theme.ribbon}`}
                          />
                          <span
                            className={`absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 bg-gradient-to-b ${theme.ribbon} opacity-90`}
                          />
                        </div>
                      </div>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDF8FC]/90">
                        <Gift className="h-3.5 w-3.5 text-champagne-glow" />
                        {gift.label}
                      </span>
                      <span className="mt-1 text-[11px] text-[#E9D5FF]/60">Tap to unwrap</span>
                    </motion.button>
                  ) : (
                    <motion.div
                      key="opened"
                      initial={{ opacity: 0, scale: 0.88, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-full w-full flex-col items-center justify-center"
                    >
                      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${theme.badge}`}>
                        <Sparkles className="h-3.5 w-3.5" />
                        Unwrapped
                      </span>
                      {gift.image && (
                        <div className="relative mt-3 h-40 w-full overflow-hidden rounded-2xl border border-champagne-glow/40 bg-midnight-950 shadow-[0_10px_30px_rgba(253,230,138,0.18)]">
                          <img
                            src={gift.image}
                            alt={gift.imageAlt ?? gift.title}
                            loading="lazy"
                            style={{ objectPosition: gift.imagePosition ?? '50% 45%' }}
                            className="h-full w-full object-cover"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/45 via-transparent to-transparent" />
                        </div>
                      )}
                      <h4 className="mt-2.5 font-display text-2xl font-semibold text-[#FDF8FC]">
                        {gift.title}
                      </h4>
                      <p className="mt-2 text-xs font-light leading-relaxed text-[#F4E8F8]/80 sm:text-[13px]">
                        {gift.message}
                      </p>

                      {gift.isSpecial && gift.voucherTitle && (
                        <div className="mt-4 w-full rounded-xl border border-dashed border-champagne-glow/55 bg-gradient-to-r from-[#2D183F]/90 via-[#381C49]/90 to-[#2F1E32]/90 px-3.5 py-3 text-left shadow-inner">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-champagne-glow">
                            <Ticket className="h-3.5 w-3.5 shrink-0" />
                            <span>{gift.voucherTitle}</span>
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[#FDF8FC]/80">
                            {gift.voucherDetail}
                          </p>
                          <p className="mt-1.5 font-mono text-[10px] tracking-[0.18em] text-rose-petal/90">
                            PASS · {gift.voucherCode}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
