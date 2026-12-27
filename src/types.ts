export interface GalleryPhoto {
  id: string;
  image: string;
  tag: string;
  title: string;
  caption: string;
  note: string;
  /** CSS object-position value (e.g. '50% 24%') so faces are framed cleanly */
  objectPosition: string;
  tilt: number;
}

export type JourneyPlatform = 'snapchat' | 'instagram' | 'whatsapp' | 'calls' | 'bbsr';

export interface MemoryItem {
  id: string;
  image: string;
  platform?: JourneyPlatform;
  caption: string;
  dateTag: string;
  title: string;
  note: string;
  aspect: 'portrait' | 'landscape';
  tilt: number;
}

export interface MessageCard {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  accent: 'rose' | 'lavender' | 'gold';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    reaction: string;
  }[];
}

export interface GiftBoxItem {
  id: string;
  label: string;
  ribbonTheme: 'rose' | 'lavender' | 'gold';
  title: string;
  message: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  isSpecial?: boolean;
  voucherTitle?: string;
  voucherDetail?: string;
  voucherCode?: string;
}

export interface DateVibeOption {
  id: string;
  label: string;
  subtitle: string;
  timeHint: string;
}

export type DateResponse = 'yes' | 'thinking' | null;

export interface SurpriseStorageState {
  quizBestScore: number | null;
  quizCompleted: boolean;
  heartsBestScore: number;
  heartsCompleted: boolean;
  openedGifts: string[];
  giftsCompleted: boolean;
  dateUnlocked: boolean;
  dateResponse: DateResponse;
  selectedDateVibe: string | null;
}
