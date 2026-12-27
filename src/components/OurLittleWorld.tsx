import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarHeart, ChevronLeft, ChevronRight, Heart, MapPin, PhoneCall, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HER_PHOTOS, MEMORIES, MESSAGE_CARDS, RECIPIENT_NAME } from '../data/content';
import type { GalleryPhoto, JourneyPlatform, MemoryItem } from '../types';

gsap.registerPlugin(ScrollTrigger);

function PlatformTile({
  platform,
  size = 'card',
}: {
  platform: Exclude<JourneyPlatform, 'bbsr'>;
  size?: 'card' | 'modal';
}) {
  const iconSize = size === 'modal' ? 'h-20 w-20' : 'h-14 w-14 sm:h-12 sm:w-12';

  const styles: Record<
    Exclude<JourneyPlatform, 'bbsr'>,
    { bg: string; glow: string; label: string; textClass: string }
  > = {
    snapchat: {
      bg: 'from-[#FFFC00] via-[#FFE600] to-[#F59E0B]',
      glow: 'bg-[#FFFC00]/25',
      label: 'Snapchat',
      textClass: 'text-[#1A1300]',
    },
    instagram: {
      bg: 'from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
      glow: 'bg-[#DD2A7B]/25',
      label: 'Instagram',
      textClass: 'text-white',
    },
    whatsapp: {
      bg: 'from-[#25D366] via-[#20BD5A] to-[#128C7E]',
      glow: 'bg-[#25D366]/25',
      label: 'WhatsApp',
      textClass: 'text-white',
    },
    calls: {
      bg: 'from-[#F472B6] via-[#C084FC] to-[#9333EA]',
      glow: 'bg-[#C084FC]/25',
      label: 'Voice Calls',
      textClass: 'text-white',
    },
  };

  const cfg = styles[platform];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${cfg.bg} ${cfg.textClass}`}
      aria-label={cfg.label}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute h-24 w-24 rounded-full blur-2xl ${cfg.glow}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/25"
      />

      {platform === 'snapchat' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`relative drop-shadow-md ${iconSize}`} aria-hidden="true">
          <path d="M12 2.5c-3.2 0-5.4 2.2-5.4 5.5 0 .8.1 1.6.2 2.2-.5.2-1.1.2-1.5.1-.3-.1-.7.1-.8.5-.1.4.1.8.5 1 .7.3 1.4.5 1.8.8-.3 1.6-1.4 2.9-3.1 3.5-.4.2-.6.6-.4 1 .1.3.4.5.8.5.7.1 1.6.3 2.3.7.4.3.7.9 1.2 1.2.8.5 1.7.4 2.4.1.6-.2 1.2-.5 2-.5s1.4.3 2 .5c.7.3 1.6.4 2.4-.1.5-.3.8-.9 1.2-1.2.7-.4 1.6-.6 2.3-.7.4 0 .7-.2.8-.5.2-.4 0-.8-.4-1-1.7-.6-2.8-1.9-3.1-3.5.4-.3 1.1-.5 1.8-.8.4-.2.6-.6.5-1-.1-.4-.5-.6-.8-.5-.4.1-1 .1-1.5-.1.1-.6.2-1.4.2-2.2 0-3.3-2.2-5.5-5.4-5.5z" />
        </svg>
      )}
      {platform === 'instagram' && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`relative drop-shadow-md ${iconSize}`} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )}
      {platform === 'whatsapp' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`relative drop-shadow-md ${iconSize}`} aria-hidden="true">
          <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.7l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm5.5 13.7c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.8-.7-3.1-1.3-5.1-4.5-5.3-4.7-.1-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.2.6.8 2 .9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.3.4-.5.5-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.2.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.4.1.2.1.8-.1 1.4z" />
        </svg>
      )}
      {platform === 'calls' && (
        <PhoneCall className={`relative drop-shadow-md ${iconSize}`} aria-hidden="true" />
      )}
    </div>
  );
}

function PlatformEmblem({
  platform,
  size = 'sm',
}: {
  platform: JourneyPlatform;
  size?: 'sm' | 'md';
}) {
  const boxClass = size === 'md' ? 'h-11 w-11 rounded-2xl' : 'h-9 w-9 rounded-xl';
  const iconClass = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

  if (platform === 'snapchat') {
    return (
      <span
        title="Snapchat"
        className={`inline-flex ${boxClass} items-center justify-center bg-gradient-to-br from-[#FFFC00] via-[#FFE600] to-[#F59E0B] text-[#1A1300] shadow-[0_6px_18px_rgba(255,252,0,0.35)] ring-2 ring-midnight-950/90`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M12 2.5c-3.2 0-5.4 2.2-5.4 5.5 0 .8.1 1.6.2 2.2-.5.2-1.1.2-1.5.1-.3-.1-.7.1-.8.5-.1.4.1.8.5 1 .7.3 1.4.5 1.8.8-.3 1.6-1.4 2.9-3.1 3.5-.4.2-.6.6-.4 1 .1.3.4.5.8.5.7.1 1.6.3 2.3.7.4.3.7.9 1.2 1.2.8.5 1.7.4 2.4.1.6-.2 1.2-.5 2-.5s1.4.3 2 .5c.7.3 1.6.4 2.4-.1.5-.3.8-.9 1.2-1.2.7-.4 1.6-.6 2.3-.7.4 0 .7-.2.8-.5.2-.4 0-.8-.4-1-1.7-.6-2.8-1.9-3.1-3.5.4-.3 1.1-.5 1.8-.8.4-.2.6-.6.5-1-.1-.4-.5-.6-.8-.5-.4.1-1 .1-1.5-.1.1-.6.2-1.4.2-2.2 0-3.3-2.2-5.5-5.4-5.5z" />
        </svg>
      </span>
    );
  }

  if (platform === 'instagram') {
    return (
      <span
        title="Instagram"
        className={`inline-flex ${boxClass} items-center justify-center bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_6px_18px_rgba(221,42,123,0.4)] ring-2 ring-midnight-950/90`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconClass} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </span>
    );
  }

  if (platform === 'whatsapp') {
    return (
      <span
        title="WhatsApp"
        className={`inline-flex ${boxClass} items-center justify-center bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_6px_18px_rgba(37,211,102,0.38)] ring-2 ring-midnight-950/90`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.7l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm5.5 13.7c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.8-.7-3.1-1.3-5.1-4.5-5.3-4.7-.1-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.2.6.8 2 .9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.3.4-.5.5-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.2.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.4.1.2.1.8-.1 1.4z" />
        </svg>
      </span>
    );
  }

  if (platform === 'calls') {
    return (
      <span
        title="Voice Calls"
        className={`inline-flex ${boxClass} items-center justify-center bg-gradient-to-br from-[#F472B6] to-[#9333EA] text-white shadow-[0_6px_18px_rgba(244,114,182,0.4)] ring-2 ring-midnight-950/90`}
      >
        <PhoneCall className={iconClass} aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      title="Meeting in Bhubaneswar"
      className={`inline-flex ${boxClass} items-center justify-center bg-gradient-to-br from-[#FDE68A] via-[#FB7185] to-[#C084FC] text-[#1E1038] shadow-[0_6px_18px_rgba(253,230,138,0.45)] ring-2 ring-midnight-950/90`}
    >
      {size === 'md' ? <Heart className={`${iconClass} fill-current`} aria-hidden="true" /> : <MapPin className={iconClass} aria-hidden="true" />}
    </span>
  );
}

interface PortraitCardProps {
  photo: GalleryPhoto;
  index: number;
  onOpen: (index: number) => void;
}

function PortraitGalleryCard({ photo, index, onOpen }: PortraitCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tiltStyle, setTiltStyle] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTiltStyle({ rx: (0.5 - py) * 9, ry: (px - 0.5) * 10 });
  };

  const handleLeave = () => {
    setIsHovered(false);
    setTiltStyle({ rx: 0, ry: 0 });
  };

  // Gentle staggered editorial elevation on desktop when there are 3 cards
  const staggerOffset =
    HER_PHOTOS.length === 3
      ? index === 1
        ? 'lg:-translate-y-6'
        : 'lg:translate-y-4'
      : index % 2 === 1
        ? 'lg:translate-y-6'
        : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.82, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`flex justify-center ${staggerOffset}`}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onOpen(index)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`polaroid-frame group relative w-full max-w-[330px] cursor-pointer rounded-[10px] p-3 pb-5 text-left transition-transform duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow ${
          !isHovered ? (index % 2 === 0 ? 'animate-float-slow' : 'animate-float-slower') : ''
        }`}
        style={{
          ['--float-rot' as string]: `${photo.tilt}deg`,
          transform: isHovered
            ? `perspective(1000px) rotateX(${tiltStyle.rx}deg) rotateY(${tiltStyle.ry}deg) scale(1.035)`
            : `rotate(${photo.tilt}deg)`,
          zIndex: isHovered ? 20 : 1,
        }}
      >
        {/* Translucent rose-champagne washi tape */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px] border border-white/40 bg-gradient-to-r from-[#F9A8D4]/60 via-[#FDE68A]/55 to-[#E9D5FF]/60 backdrop-blur-sm"
        />

        {/* Crisp tall 3:4 portrait frame with custom objectPosition */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] bg-midnight-900">
          <img
            src={photo.image}
            alt={`${RECIPIENT_NAME} — ${photo.title}`}
            loading="eager"
            style={{ objectPosition: photo.objectPosition }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160B28]/55 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-70" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full border border-white/25 bg-midnight-950/65 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-glow backdrop-blur-md">
            {photo.tag}
          </span>
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-midnight-950/75 px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
            View
          </span>
        </div>

        <p className="mt-3.5 text-center font-script text-[1.45rem] font-semibold leading-snug text-[#3A1F47]">
          {photo.caption}
        </p>
        <p className="mt-0.5 text-center font-display text-[0.95rem] font-medium italic text-[#6B4A6E]">
          {photo.title}
        </p>
      </button>
    </motion.div>
  );
}

export function OurLittleWorld() {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);

  const activePhoto = activePhotoIdx !== null ? HER_PHOTOS[activePhotoIdx] : null;

  const stepPhoto = useCallback((dir: -1 | 1) => {
    setActivePhotoIdx((prev) => {
      if (prev === null) return null;
      return (prev + dir + HER_PHOTOS.length) % HER_PHOTOS.length;
    });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !timelineRef.current || !lineFillRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 76%',
            scrub: 0.65,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activePhotoIdx === null && !activeMemory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhotoIdx(null);
        setActiveMemory(null);
      } else if (activePhotoIdx !== null && e.key === 'ArrowLeft') {
        stepPhoto(-1);
      } else if (activePhotoIdx !== null && e.key === 'ArrowRight') {
        stepPhoto(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhotoIdx, activeMemory, stepPhoto]);

  const accentBorder = {
    rose: 'from-rose-silk/60 via-rose-petal/20 to-transparent',
    lavender: 'from-lavender-dream/60 via-lavender-mist/20 to-transparent',
    gold: 'from-champagne-glow/65 via-champagne-gold/20 to-transparent',
  };

  // Flexible grid class supporting 3, 4, 5, 6+ portrait photos cleanly
  const galleryGridClass =
    HER_PHOTOS.length === 2
      ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl'
      : HER_PHOTOS.length === 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl';

  return (
    <section
      id="little-world"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="mb-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-glow/90 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          Chapter I · A Gallery of You
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5.4vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FDF8FC]">
          Some people make{' '}
          <span className="italic gradient-text-romantic">ordinary moments</span>{' '}
          unforgettable.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-balance text-sm font-light leading-relaxed text-[#F4E8F8]/80 sm:text-base md:text-lg">
          A small corner of this sky reserved just for my favorite frames of you. Tap any portrait
          to see it up close and read the note tucked behind it.
        </p>
      </motion.div>

      {/* Dedicated Portrait Photo Gallery of Her */}
      <div
        className={`mx-auto mt-16 grid items-center gap-10 sm:gap-9 lg:mt-20 lg:gap-10 ${galleryGridClass}`}
      >
        {HER_PHOTOS.map((photo, idx) => (
          <PortraitGalleryCard
            key={photo.id}
            photo={photo}
            index={idx}
            onOpen={(i) => {
              setActiveMemory(null);
              setActivePhotoIdx(i);
            }}
          />
        ))}
      </div>

      {/* Emotional poetic message cards */}
      <div className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-28">
        {MESSAGE_CARDS.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.78, delay: idx * 0.12 }}
            className="glass-panel group relative overflow-hidden rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accentBorder[card.accent]}`}
            />
            <span className="font-script text-xl text-champagne-glow/90">{card.eyebrow}</span>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#FDF8FC]">
              {card.title}
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#F4E8F8]/80">
              {card.body}
            </p>
          </motion.article>
        ))}
      </div>

      {/* Animated vertical alternating Memory Timeline (using moody twilight accents) */}
      <div className="mt-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-rose-petal/90">
            <CalendarHeart className="h-4 w-4" />
            Our Journey
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium text-[#FDF8FC] sm:text-4xl">
            From a{' '}
            <span className="italic gradient-text-romantic">single Snap</span>{' '}
            to meeting you in BBSR
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm font-light text-[#F4E8F8]/75">
            Snap → Insta → WhatsApp → Calls → Bhubaneswar. Every step brought you closer, and
            turned a tough moment into my favorite memory.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          {/* Background guide line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-[2px] rounded-full bg-white/10 lg:left-1/2 lg:-translate-x-1/2"
          />
          {/* GSAP ScrollTrigger glowing progress line */}
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-rose-silk via-lavender-dream to-champagne-glow shadow-[0_0_16px_rgba(244,114,182,0.7)] lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-12">
            {MEMORIES.map((memory, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={`tl-${memory.id}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col pl-12 lg:pl-0 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Glowing timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-8 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-champagne-glow/75 bg-midnight-950 shadow-[0_0_18px_rgba(253,230,138,0.8)] lg:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-rose-silk to-champagne-glow" />
                  </span>

                  <div className={`w-full lg:w-[46.5%] ${isLeft ? 'lg:pr-6' : 'lg:pl-6'}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePhotoIdx(null);
                        setActiveMemory(memory);
                      }}
                      className="glass-panel group flex w-full flex-col overflow-hidden rounded-[24px] p-4 text-left transition-all duration-300 hover:border-champagne-glow/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow sm:flex-row sm:items-center sm:gap-5"
                    >
                      <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl bg-midnight-900 sm:h-28 sm:w-28">
                        {memory.platform && memory.platform !== 'bbsr' ? (
                          <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                            <PlatformTile platform={memory.platform} size="card" />
                          </div>
                        ) : (
                          <>
                            <img
                              src={memory.image}
                              alt={memory.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {memory.platform && (
                              <div className="absolute bottom-2 right-2">
                                <PlatformEmblem platform={memory.platform} size="sm" />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                      <div className="mt-3.5 min-w-0 flex-1 sm:mt-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-glow/85">
                          {memory.dateTag}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-semibold leading-snug text-[#FDF8FC] sm:text-2xl">
                          {memory.title}
                        </h4>
                        <p className="mt-1.5 text-xs font-light leading-relaxed text-[#F4E8F8]/75 sm:text-[13px]">
                          {memory.note}
                        </p>
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upgraded Portrait Lightbox with Prev / Next / Keyboard support & opaque dark scrim */}
      <AnimatePresence>
        {activePhoto && activePhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060410]/90 p-3 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portrait-lightbox-title"
          >
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-gold relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActivePhotoIdx(null)}
                aria-label="Close photo gallery"
                className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#080614]/85 text-[#FDF8FC] backdrop-blur-md transition hover:border-champagne-glow/60 hover:text-champagne-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Crisp uncropped portrait container */}
              <div className="relative flex items-center justify-center bg-[#090516]/90 p-3 sm:p-5">
                <img
                  src={activePhoto.image}
                  alt={`${RECIPIENT_NAME} — ${activePhoto.title}`}
                  className="max-h-[55vh] w-auto rounded-2xl object-contain shadow-2xl md:max-h-[75vh]"
                />

                {/* Prev / Next arrows */}
                {HER_PHOTOS.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepPhoto(-1)}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#080614]/80 text-[#FDF8FC] backdrop-blur-md transition hover:border-champagne-glow/60 hover:text-champagne-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPhoto(1)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#080614]/80 text-[#FDF8FC] backdrop-blur-md transition hover:border-champagne-glow/60 hover:text-champagne-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-center bg-[#120B26]/85 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 pr-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-glow/90">
                    {activePhoto.tag}
                  </p>
                  <span className="text-[11px] font-medium tabular-nums text-[#E9D5FF]/65">
                    {activePhotoIdx + 1} / {HER_PHOTOS.length}
                  </span>
                </div>
                <h4
                  id="portrait-lightbox-title"
                  className="mt-2 font-display text-3xl font-semibold text-[#FDF8FC] sm:text-4xl"
                >
                  {activePhoto.title}
                </h4>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#F4E8F8]/85 sm:text-[15px]">
                  {activePhoto.note}
                </p>
                <p className="mt-5 font-script text-2xl text-rose-petal">
                  “{activePhoto.caption}”
                </p>

                {/* Thumbnail dots */}
                {HER_PHOTOS.length > 1 && (
                  <div className="mt-7 flex items-center gap-2">
                    {HER_PHOTOS.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActivePhotoIdx(i)}
                        aria-label={`View photo ${i + 1}: ${p.title}`}
                        className={`h-2 rounded-full transition-all ${
                          i === activePhotoIdx
                            ? 'w-7 bg-gradient-to-r from-rose-silk to-champagne-glow'
                            : 'w-2 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Timeline mood note */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060410]/90 p-4 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="memory-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-gold relative grid w-full max-w-2xl overflow-hidden rounded-[28px] sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label="Close memory note"
                className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080614]/85 text-[#FDF8FC] backdrop-blur-md transition hover:border-champagne-glow/60 hover:text-champagne-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-glow"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-midnight-900 sm:aspect-auto sm:h-full">
                {activeMemory.platform && activeMemory.platform !== 'bbsr' ? (
                  <PlatformTile platform={activeMemory.platform} size="modal" />
                ) : (
                  <>
                    <img
                      src={activeMemory.image}
                      alt={activeMemory.title}
                      className="h-full w-full object-cover"
                    />
                    {activeMemory.platform && (
                      <div className="absolute bottom-3.5 left-3.5">
                        <PlatformEmblem platform={activeMemory.platform} size="md" />
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="flex flex-col justify-center bg-[#120B26]/85 p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-glow/90">
                  {activeMemory.dateTag}
                </p>
                <h4
                  id="memory-modal-title"
                  className="mt-2 font-display text-3xl font-semibold text-[#FDF8FC]"
                >
                  {activeMemory.title}
                </h4>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#F4E8F8]/85">
                  {activeMemory.note}
                </p>
                <p className="mt-5 font-script text-2xl text-rose-petal">
                  “{activeMemory.caption}”
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
