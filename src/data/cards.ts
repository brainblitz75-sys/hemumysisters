export type CardCategory = 'Blessings' | 'Memories' | 'Dreams' | 'Promises';

export type EmblemKind =
  | 'starburst'
  | 'crescent'
  | 'lotus'
  | 'lantern'
  | 'crown'
  | 'infinity'
  | 'spark'
  | 'comet';

export interface PlaycardItem {
  id: string;
  roman: string;
  suit: string;
  category: CardCategory;
  title: string;
  subtitle: string;
  message: string;
  signoff: string;
  emblem: EmblemKind;
  accent: 'gold' | 'rose';
  isCustom?: boolean;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  subtitle: string;
  kind: 'audio' | 'synth';
  src?: string;
  synthMode?: 'midnight' | 'golden';
  durationLabel: string;
}

export interface PromiseItem {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface WishNote {
  id: string;
  author: string;
  mood: 'Love' | 'Laughter' | 'Blessing' | 'Adventure';
  message: string;
  createdAt: string;
}

export const UPLOADED_SONG_URL =
  '/assets/aistudio/Kudmayi_X_Zaalima_Full_Version_Instagram_Viral_Song_Mashup_478586ee.mp3';

export const DEFAULT_TRACKS: TrackItem[] = [
  {
    id: 'kudmayi-zaalima',
    title: 'Kudmayi × Zaalima',
    artist: 'Dedicated Mashup for Hemu',
    subtitle: 'Uploaded Celebration Track · Full Version',
    kind: 'audio',
    src: UPLOADED_SONG_URL,
    durationLabel: 'Mashup',
  },
  {
    id: 'midnight-chimes',
    title: 'Midnight Velvet Chimes',
    artist: 'New Year Instrumental',
    subtitle: 'Soft Celestial Keys · Generative Audio',
    kind: 'synth',
    synthMode: 'midnight',
    durationLabel: 'Loop',
  },
  {
    id: 'golden-horizon',
    title: 'Golden Horizon 2027',
    artist: 'Warm Evening Suite',
    subtitle: 'Gentle Acoustic Pads · Generative Audio',
    kind: 'synth',
    synthMode: 'golden',
    durationLabel: 'Loop',
  },
];

export const INITIAL_PLAYCARDS: PlaycardItem[] = [
  {
    id: 'card-1',
    roman: 'I',
    suit: '✦',
    category: 'Blessings',
    title: 'Endless Light Ahead',
    subtitle: 'First Card of 2027',
    message:
      'Dear Hemu, may 2027 greet you with calm mornings, golden afternoons, and the kind of deep happiness that stays with you through every season. You deserve every single bright chapter waiting for you.',
    signoff: 'Always rooting for you',
    emblem: 'starburst',
    accent: 'gold',
  },
  {
    id: 'card-2',
    roman: 'II',
    suit: '♥',
    category: 'Memories',
    title: 'Unmatched Laughter',
    subtitle: 'The Best Part of Home',
    message:
      'No matter how busy life gets, one laugh or random conversation with you resets everything. Thank you for turning ordinary days into stories we will still be smiling about ten years from now.',
    signoff: 'To many more silly jokes',
    emblem: 'lotus',
    accent: 'rose',
  },
  {
    id: 'card-3',
    roman: 'III',
    suit: '◆',
    category: 'Dreams',
    title: 'Every Bold Ambition',
    subtitle: 'Zero Holding Back',
    message:
      'Here is to every plan, milestone, and secret dream written in your mind for 2027. Walk into rooms knowing your worth — you have the grace, grit, and heart to make incredible things happen.',
    signoff: 'Dream as big as you want',
    emblem: 'crown',
    accent: 'gold',
  },
  {
    id: 'card-4',
    roman: 'IV',
    suit: '☾',
    category: 'Blessings',
    title: 'Peace & Soft Days',
    subtitle: 'Rest Is A Gift Too',
    message:
      'May your mind feel light, your sleep feel restful, and your spirit feel fiercely protected this year. Whenever the world feels loud, take your time and remember you never have to carry anything alone.',
    signoff: 'Peace first, always',
    emblem: 'crescent',
    accent: 'rose',
  },
  {
    id: 'card-5',
    roman: 'V',
    suit: '✧',
    category: 'Promises',
    title: 'Always One Call Away',
    subtitle: 'Permanent Guarantee',
    message:
      'Good news, bad news, late-night cravings, or just sitting in silence — consider me permanently on speed dial throughout 2027 and every year after. No appointment required.',
    signoff: 'Rain or shine',
    emblem: 'infinity',
    accent: 'gold',
  },
  {
    id: 'card-6',
    roman: 'VI',
    suit: '❖',
    category: 'Memories',
    title: 'Our Kind of Magic',
    subtitle: 'Brother-Sister Bond',
    message:
      'Even when we tease each other endlessly, having a sister like you is the quiet luck of a lifetime. I am genuinely proud of the person you are becoming every single day, Hemu.',
    signoff: 'Lucky to call you sis',
    emblem: 'lantern',
    accent: 'rose',
  },
  {
    id: 'card-7',
    roman: 'VII',
    suit: '★',
    category: 'Dreams',
    title: 'New Places & Stories',
    subtitle: 'Passports & Playlists',
    message:
      'May 2027 bring unexpected road trips, unforgettable music, favorite dishes shared late at night, and photos that instantly take you back to how good the moment felt.',
    signoff: 'Save me a window seat',
    emblem: 'comet',
    accent: 'gold',
  },
  {
    id: 'card-8',
    roman: 'VIII',
    suit: '✦',
    category: 'Promises',
    title: 'Keep Shining, Hemu',
    subtitle: 'The Final Ace',
    message:
      'Happy New Year 2027! Whatever surprises this year holds, promise to keep being unapologetically yourself — warm, sharp, kind, and unforgettable. The best is truly yet to come.',
    signoff: 'Happy 2027, Hemu!',
    emblem: 'spark',
    accent: 'rose',
  },
];

export const INITIAL_PROMISES: PromiseItem[] = [
  {
    id: 'p1',
    number: '01',
    title: 'One guaranteed treat day',
    detail: 'Your choice of cafe, dinner, or dessert outing in 2027 — no arguing allowed.',
  },
  {
    id: 'p2',
    number: '02',
    title: 'Zero missed celebrations',
    detail: 'Every win, big or small, gets cheered for like a championship final.',
  },
  {
    id: 'p3',
    number: '03',
    title: 'Honest backup anytime',
    detail: 'Whenever you need advice, patience, or someone strictly on your side — I am there.',
  },
  {
    id: 'p4',
    number: '04',
    title: 'More unhurried time together',
    detail: 'Less rushing past each other, more drives, songs on repeat, and real conversations.',
  },
];

export const INITIAL_WISHES: WishNote[] = [
  {
    id: 'w1',
    author: 'Your Brother',
    mood: 'Love',
    message:
      'Happy New Year 2027, Hemu! Wishing you a year filled with pure laughter, good health, and every happiness your heart secretly wishes for.',
    createdAt: 'Dec 31, 2026',
  },
  {
    id: 'w2',
    author: 'Family Note',
    mood: 'Blessing',
    message:
      'May every step you take this year lead you closer to peace, joy, and bright new beginnings. Keep smiling the way you always do.',
    createdAt: 'Dec 31, 2026',
  },
  {
    id: 'w3',
    author: '2027 Toast',
    mood: 'Adventure',
    message:
      'To late-night playlists, spontaneous plans, glowing confidence, and a year you will remember forever. Cheers to you, Hemu!',
    createdAt: 'Jan 1, 2027',
  },
];
