/**
 * =========================================================================
 *  PERSONALIZATION GUIDE
 *  Edit anything in this file to customize the surprise!
 *
 *  - Change `RECIPIENT_NAME` below to swap her name anywhere it appears.
 *  - Add or replace her real portraits in `src/assets/` and update `HER_PHOTOS`.
 *    Each photo accepts an `objectPosition` (e.g. '50% 24%') to frame her face nicely.
 *    The gallery grid automatically adapts to 3, 4, 5, 6+ photos!
 *  - The 5 atmospheric images (`memory-*.png`) power the mood timeline below.
 *  - Update `QUIZ_QUESTIONS`, `GIFT_BOXES`, and `DATE_VIBES` with your own jokes.
 * =========================================================================
 */

import photoBeachSwing from '../assets/photo-beach-swing.jpg';
import photoFestiveSmile from '../assets/photo-festive-smile.jpg';
import photoMaroonSaree from '../assets/photo-maroon-saree.jpg';
import photoSleepingBeauty from '../assets/photo-sleeping-beauty.jpg';

import memoryCoffee from '../assets/memory-coffee.png';
import memorySunset from '../assets/memory-sunset.png';
import memoryStargaze from '../assets/memory-stargaze.png';
import memoryLaughter from '../assets/memory-laughter.png';
import memoryPetals from '../assets/memory-petals.png';

import type {
  DateVibeOption,
  GalleryPhoto,
  GiftBoxItem,
  MemoryItem,
  MessageCard,
  QuizQuestion,
} from '../types';

export const RECIPIENT_NAME = 'Alina';
export const SENDER_SIGN_OFF = 'Always cheering for you';
export const TARGET_NEW_YEAR = 2027;
export const DATE_CHAPTER_PASSWORD = 'subhasmita1255';
export const NOTIFICATION_EMAIL = 'jk8523301@gmail.com';
// Optional (no .env needed): paste your Web3Forms key or EmailJS IDs here so emails also work on localhost
export const WEB3FORMS_ACCESS_KEY = 'cd6802c6-5c95-4ba4-89be-943a1ea4f7b0';
export const EMAILJS_CONFIG = {
  serviceId: '',
  templateId: '',
  publicKey: '',
};

export const CHAPTERS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'little-world', label: 'Her Gallery' },
  { id: 'mini-games', label: 'Mini Games' },
  { id: 'love-letter', label: 'The Letter' },
  { id: 'date-invitation', label: 'One Last Question' },
  { id: 'new-year', label: 'Hello 2027' },
] as const;

/** Real portrait gallery dedicated to her — add more objects anytime! */
export const HER_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ocean-breeze',
    image: photoBeachSwing,
    tag: 'Seaside Calm',
    title: 'Ocean Breeze & Ease',
    caption: 'Salt air, open skies & effortless grace',
    note: 'You have this quiet way of making even the loudest days feel as peaceful as an afternoon by the ocean. Always completely yourself, always unforgettable.',
    objectPosition: '50% 68%',
    tilt: -2.8,
  },
  {
    id: 'golden-glow',
    image: photoFestiveSmile,
    tag: 'Favorite Light',
    title: 'Golden Glow & That Smile',
    caption: 'Warm lights never outshine you',
    note: 'This smile is genuinely unfair — one look and every bad day forgets what it was even about. Fairy lights look like they were invented just to frame you.',
    objectPosition: '50% 58%',
    tilt: 1.6,
  },
  {
    id: 'velvet-elegance',
    image: photoMaroonSaree,
    tag: 'Pure Grace',
    title: 'Velvet Elegance',
    caption: 'The look that stops time for a second',
    note: 'Some moments feel like a scene straight out of a favorite film — effortless poise, warm laughter in your eyes, and the kind of beauty you cannot help admiring.',
    objectPosition: '50% 24%',
    tilt: 2.6,
  },
];

/** Their real journey from first Snap to meeting in Bhubaneswar */
export const MEMORIES: MemoryItem[] = [
  {
    id: 'snap-spark',
    image: memoryStargaze,
    platform: 'snapchat',
    caption: 'Who knew one little snap would start all of this?',
    dateTag: 'Chapter 01 · Snapchat',
    title: 'It Started With a Snap',
    note: 'What began as a simple snap on an ordinary day quietly turned into the notification I started looking forward to the most.',
    aspect: 'portrait',
    tilt: -3.2,
  },
  {
    id: 'insta-dms',
    image: memorySunset,
    platform: 'instagram',
    caption: 'Every funny reel became an excuse to talk',
    dateTag: 'Chapter 02 · Instagram',
    title: 'Reels, Replies & Late Nights',
    note: 'Then came Instagram — sharing reels, teasing each other in replies, and realizing that talking to you felt easier than talking to anyone else.',
    aspect: 'landscape',
    tilt: 2.8,
  },
  {
    id: 'whatsapp-bond',
    image: memoryCoffee,
    platform: 'whatsapp',
    caption: 'Pinned at the top, always on my mind',
    dateTag: 'Chapter 03 · WhatsApp',
    title: 'When We Moved to WhatsApp',
    note: 'Once you landed on my WhatsApp, it stopped being just casual texts. Every good morning, every tiny update, and every laugh made my days brighter.',
    aspect: 'portrait',
    tilt: -2.4,
  },
  {
    id: 'voice-calls',
    image: memoryLaughter,
    platform: 'calls',
    caption: 'The night texting was not enough anymore',
    dateTag: 'Chapter 04 · First Calls',
    title: 'Hours That Felt Like Minutes',
    note: 'Hearing your voice on call changed everything. A quick five-minute check-in turned into long, effortless talks I never wanted to hang up on.',
    aspect: 'landscape',
    tilt: 3.1,
  },
  {
    id: 'bbsr-meet',
    image: memoryPetals,
    platform: 'bbsr',
    caption: 'Seeing you in person made everything worth it',
    dateTag: 'Chapter 05 · Meeting in BBSR',
    title: 'You, Me & Bhubaneswar',
    note: 'Even after my accident, meeting you in BBSR made every bit of pain fade away. Seeing your smile in real life turned a rough chapter into my favorite memory.',
    aspect: 'portrait',
    tilt: -1.8,
  },
];

export const MESSAGE_CARDS: MessageCard[] = [
  {
    id: 'msg-1',
    eyebrow: 'What makes you rare',
    title: 'Effortless Warmth',
    body: 'Being around you feels like stepping into warm fairy lights after a long day. You never try to be anyone else — and that honesty is breathtaking.',
    accent: 'rose',
  },
  {
    id: 'msg-2',
    eyebrow: 'My favorite surprise',
    title: 'The Unexpected Magic',
    body: 'I never expected one friendship to become my favorite notification, my biggest smile, and the calmest corner of my whole year.',
    accent: 'lavender',
  },
  {
    id: 'msg-3',
    eyebrow: 'What stayed with me',
    title: 'Tiny, Unforgettable Moments',
    body: 'It was never about grand gestures. It was the shared glances, the inside jokes, and the way ordinary afternoons turned luminous simply because you were there.',
    accent: 'gold',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Where did our whole story first begin?',
    options: [
      {
        label: 'A random Snap that changed everything 👻',
        isCorrect: true,
        reaction: 'Snap → Insta → WhatsApp → Calls → BBSR… best plot twist ever! ✨',
      },
      {
        label: 'At a super serious Monday morning meeting',
        isCorrect: false,
        reaction: 'Haha definitely not — our vibe started way more fun than a meeting! 😄',
      },
      {
        label: 'While arguing over the last slice of pizza',
        isCorrect: false,
        reaction: 'Wait, we still need to have that pizza debate on our date! 🍕',
      },
    ],
  },
  {
    id: 'q2',
    question: 'If I hear a really good song or see a pretty sunset, what happens next?',
    options: [
      {
        label: 'I immediately think of sending it to you',
        isCorrect: true,
        reaction: 'Guilty as charged! My camera roll basically whispers your name. 🌅',
      },
      {
        label: 'I forget about it in 2 seconds flat',
        isCorrect: false,
        reaction: 'Impossible — pretty skies automatically remind me of you! 🤭',
      },
      {
        label: 'I print it and frame it in the hallway',
        isCorrect: false,
        reaction: 'Tempting honestly, though texting you is way faster! 💌',
      },
    ],
  },
  {
    id: 'q3',
    question: 'Which tiny detail instantly makes my whole day better?',
    options: [
      {
        label: 'Finding an extra fry at the bottom of the bag',
        isCorrect: false,
        reaction: 'Okay that is pretty elite, second only to hearing from you! 🍟',
      },
      {
        label: 'A random laugh or notification from you',
        isCorrect: true,
        reaction: '10/10 accurate. Instant mood upgrade every single time. 💕',
      },
      {
        label: 'Every traffic light turning green',
        isCorrect: false,
        reaction: 'Green lights are nice, but your smile wins by a mile. ✨',
      },
    ],
  },
  {
    id: 'q4',
    question: 'What kind of memories do I secretly treasure the most?',
    options: [
      {
        label: 'The small, unplanned laughs nobody else noticed',
        isCorrect: true,
        reaction: 'You know me way too well. Those are pure gold. 🌟',
      },
      {
        label: 'Only super fancy events with a dress code',
        isCorrect: false,
        reaction: 'Nah, sneakers + good laughs with you beats fancy any day! 👟',
      },
      {
        label: 'Awkward group photos taken in bad lighting',
        isCorrect: false,
        reaction: 'Okay maybe those are hilarious too, I cannot deny it! 📸',
      },
    ],
  },
  {
    id: 'q5',
    question: 'Honest guess — what is my #1 wish for this New Year?',
    options: [
      {
        label: 'Winning a lifetime supply of midnight snacks',
        isCorrect: false,
        reaction: 'Snacks are cool, especially if I get to share them with you! 🍿',
      },
      {
        label: 'Creating even sweeter memories with you',
        isCorrect: true,
        reaction: 'Caught me red-handed… and wait till you see the letter! 🥹❤️',
      },
      {
        label: 'Finally learning to fold a fitted bedsheet',
        isCorrect: false,
        reaction: 'Let us be realistic, that requires actual sorcery. 🪄',
      },
    ],
  },
];

export const GIFT_BOXES: GiftBoxItem[] = [
  {
    id: 'gift-1',
    label: 'Blush Box',
    ribbonTheme: 'rose',
    title: 'A Little Compliment Token',
    message:
      'Just in case nobody reminded you today: your laugh is contagious, your kindness feels effortless, and you make people feel genuinely seen.',
  },
  {
    id: 'gift-2',
    label: 'Moonlight Box',
    ribbonTheme: 'lavender',
    title: 'Unlimited Good-Vibes Jar',
    message:
      'Redeemable anytime you need a terrible joke, a late-night rant listener, a playlist recommendation, or someone proudly in your corner.',
  },
  {
    id: 'gift-3',
    label: 'Starlight Special',
    ribbonTheme: 'gold',
    title: 'Pure Peace & Beauty ✨',
    image: photoSleepingBeauty,
    imageAlt: 'A peaceful moment of you',
    imagePosition: '45% 45%',
    message:
      'Even when the whole world goes quiet and you are fast asleep, you still look effortlessly radiant. Somehow you make even stillness feel like magic. ❤️',
    isSpecial: true,
    voucherTitle: 'Golden Date Pass',
    voucherDetail: 'Admits One Incredible Human · Coffee, Dessert, Stargazing & Endless Laughs',
    voucherCode: 'NY-2027-WISH',
  },
];

export const LETTER_PARAGRAPHS: string[] = [
  'Hey Bestie! ❤️',
  "I don't know how to explain how special you have become to me. Sometimes the smallest moments create the most beautiful memories.",
  'Thank you for being part of my journey. I hope this New Year brings you endless happiness, smiles and beautiful memories.',
  'And honestly, I have one little wish for this New Year...',
];

export const DATE_VIBES: DateVibeOption[] = [
  {
    id: 'sunset-coffee',
    label: 'Sunset Coffee & Walk',
    subtitle: 'Warm cups, golden skies & nowhere to rush',
    timeHint: 'Golden Hour',
  },
  {
    id: 'dinner-stargaze',
    label: 'Cozy Dinner & Stargazing',
    subtitle: 'Fairy lights, good food & wishes under the stars',
    timeHint: 'Evening Magic',
  },
  {
    id: 'movie-icecream',
    label: 'Movie & Ice Cream',
    subtitle: 'Popcorn debates & late-night sweet scoops',
    timeHint: 'Cozy Night',
  },
  {
    id: 'surprise-me',
    label: 'Surprise Me!',
    subtitle: 'Let me plan a little twilight adventure for us',
    timeHint: 'Mystery Evening',
  },
];
