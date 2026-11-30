// Types and data definitions for Bubble Pop game

export type BubbleType = 'regular' | 'large' | 'golden' | 'rainbow';
export type BubbleSize = 'small' | 'medium' | 'large' | 'giant';

export interface StageConfig {
  stage: number;
  name: string;
  subtitle: string;
  icon: string;
  targetScore: number;
  spawnIntervalMs: number;
  speedMinSec: number;
  speedMaxSec: number;
  sizes: BubbleSize[];
  specialProbabilities: {
    large: number;
    golden: number;
    rainbow: number;
    surprise: number;
  };
  badgeColor: string;
  praisePhrases: string[];
}

export interface SurpriseItem {
  emoji: string;
  label: string;
  soundText: string;
}

export const SURPRISE_ITEMS: SurpriseItem[] = [
  { emoji: '🐥', label: 'Cute Duckling', soundText: 'Quack quack!' },
  { emoji: '⭐', label: 'Shining Star', soundText: 'Super star!' },
  { emoji: '💖', label: 'Happy Heart', soundText: 'Sweet love!' },
  { emoji: '🐱', label: 'Playful Kitty', soundText: 'Meow meow!' },
  { emoji: '🐶', label: 'Happy Puppy', soundText: 'Woof woof!' },
  { emoji: '🐸', label: 'Bouncy Frog', soundText: 'Ribbit ribbit!' },
  { emoji: '🦄', label: 'Magic Unicorn', soundText: 'Magical unicorn!' },
  { emoji: '🐬', label: 'Friendly Dolphin', soundText: 'Splash splash!' },
  { emoji: '🌈', label: 'Magic Rainbow', soundText: 'Rainbow magic!' },
  { emoji: '🍭', label: 'Sweet Lollipop', soundText: 'Yummy yummy!' },
  { emoji: '🧸', label: 'Cuddly Teddy', soundText: 'Cuddly bear!' },
  { emoji: '🦋', label: 'Pretty Butterfly', soundText: 'Flutter butterfly!' },
  { emoji: '🍓', label: 'Sweet Strawberry', soundText: 'Sweet berry!' }
];

export const BUBBLE_STAGES: StageConfig[] = [
  {
    stage: 1,
    name: 'Warm Up',
    subtitle: 'Big, gentle floating bubbles. Tap to pop!',
    icon: '🎈',
    targetScore: 100,
    spawnIntervalMs: 1350,
    speedMinSec: 7.5,
    speedMaxSec: 9.5,
    sizes: ['large', 'giant'],
    specialProbabilities: {
      large: 0.5,
      golden: 0.0,
      rainbow: 0.0,
      surprise: 0.15
    },
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    praisePhrases: ['Pop!', 'Nice tap!', 'Great job!', 'Keep going!']
  },
  {
    stage: 2,
    name: 'Bubble Party',
    subtitle: 'Lots of cheerful, colourful bubbles floating together!',
    icon: '🎉',
    targetScore: 250,
    spawnIntervalMs: 1000,
    speedMinSec: 5.5,
    speedMaxSec: 7.5,
    sizes: ['medium', 'large', 'giant'],
    specialProbabilities: {
      large: 0.35,
      golden: 0.08,
      rainbow: 0.04,
      surprise: 0.25
    },
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    praisePhrases: ['Bubble Party!', 'Super pop!', 'Colourful!', 'Wonderful!']
  },
  {
    stage: 3,
    name: 'Speedy Bubbles',
    subtitle: 'Zippy, bouncy bubbles moving faster! Can you catch them?',
    icon: '⚡',
    targetScore: 450,
    spawnIntervalMs: 820,
    speedMinSec: 3.8,
    speedMaxSec: 5.6,
    sizes: ['small', 'medium', 'large'],
    specialProbabilities: {
      large: 0.25,
      golden: 0.12,
      rainbow: 0.08,
      surprise: 0.3
    },
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    praisePhrases: ['So speedy!', 'Fast fingers!', 'Zoom zoom!', 'Awesome!']
  },
  {
    stage: 4,
    name: 'Special Surprise',
    subtitle: 'Sparkling golden & rainbow bubbles with hidden treasures!',
    icon: '✨',
    targetScore: 700,
    spawnIntervalMs: 750,
    speedMinSec: 4.5,
    speedMaxSec: 6.8,
    sizes: ['medium', 'large', 'giant'],
    specialProbabilities: {
      large: 0.3,
      golden: 0.22,
      rainbow: 0.16,
      surprise: 0.45
    },
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    praisePhrases: ['Magic burst!', 'Golden bubble!', 'Rainbow sparkle!', 'Incredible!']
  },
  {
    stage: 5,
    name: 'Bubble Frenzy',
    subtitle: 'A joyful frenzy of mega bubbles and rainbow surprises!',
    icon: '🌪️',
    targetScore: 1000,
    spawnIntervalMs: 600,
    speedMinSec: 3.4,
    speedMaxSec: 5.8,
    sizes: ['small', 'medium', 'large', 'giant'],
    specialProbabilities: {
      large: 0.3,
      golden: 0.18,
      rainbow: 0.18,
      surprise: 0.5
    },
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    praisePhrases: ['Bubble Frenzy!', 'Spectacular!', 'Super champion!', 'You did it!']
  }
];

export interface BubbleColorDef {
  name: string;
  background: string;
  border: string;
  shadow: string;
  particleColors: string[];
}

export const REGULAR_BUBBLE_COLORS: BubbleColorDef[] = [
  {
    name: 'Sky Blue',
    background: 'radial-gradient(circle at 35% 30%, rgba(224, 242, 254, 0.8) 0%, rgba(56, 189, 248, 0.45) 55%, rgba(14, 165, 233, 0.65) 100%)',
    border: '2px solid rgba(186, 230, 253, 0.85)',
    shadow: 'inset 0 0 16px rgba(255, 255, 255, 0.8), inset -4px -4px 12px rgba(2, 132, 199, 0.3), 0 6px 20px rgba(56, 189, 248, 0.35)',
    particleColors: ['#38bdf8', '#7dd3fc', '#bae6fd', '#0284c7', '#ffffff']
  },
  {
    name: 'Bubblegum Pink',
    background: 'radial-gradient(circle at 35% 30%, rgba(253, 232, 243, 0.8) 0%, rgba(244, 114, 182, 0.45) 55%, rgba(219, 39, 119, 0.65) 100%)',
    border: '2px solid rgba(251, 207, 232, 0.85)',
    shadow: 'inset 0 0 16px rgba(255, 255, 255, 0.8), inset -4px -4px 12px rgba(190, 24, 93, 0.3), 0 6px 20px rgba(244, 114, 182, 0.35)',
    particleColors: ['#f472b6', '#fbcfe8', '#f43f5e', '#fb7185', '#ffffff']
  },
  {
    name: 'Mint Lime',
    background: 'radial-gradient(circle at 35% 30%, rgba(220, 252, 231, 0.8) 0%, rgba(52, 211, 153, 0.45) 55%, rgba(16, 185, 129, 0.65) 100%)',
    border: '2px solid rgba(167, 243, 208, 0.85)',
    shadow: 'inset 0 0 16px rgba(255, 255, 255, 0.8), inset -4px -4px 12px rgba(5, 150, 105, 0.3), 0 6px 20px rgba(52, 211, 153, 0.35)',
    particleColors: ['#34d399', '#a7f3d0', '#10b981', '#6ee7b7', '#ffffff']
  },
  {
    name: 'Sunny Gold',
    background: 'radial-gradient(circle at 35% 30%, rgba(254, 249, 195, 0.8) 0%, rgba(250, 204, 21, 0.45) 55%, rgba(234, 179, 8, 0.65) 100%)',
    border: '2px solid rgba(254, 240, 138, 0.85)',
    shadow: 'inset 0 0 16px rgba(255, 255, 255, 0.8), inset -4px -4px 12px rgba(202, 138, 4, 0.3), 0 6px 20px rgba(250, 204, 21, 0.35)',
    particleColors: ['#facc15', '#fef08a', '#eab308', '#f59e0b', '#ffffff']
  },
  {
    name: 'Lavender Violet',
    background: 'radial-gradient(circle at 35% 30%, rgba(243, 232, 255, 0.8) 0%, rgba(192, 132, 252, 0.45) 55%, rgba(147, 51, 234, 0.65) 100%)',
    border: '2px solid rgba(233, 213, 255, 0.85)',
    shadow: 'inset 0 0 16px rgba(255, 255, 255, 0.8), inset -4px -4px 12px rgba(126, 34, 206, 0.3), 0 6px 20px rgba(192, 132, 252, 0.35)',
    particleColors: ['#c084fc', '#e9d5ff', '#a855f7', '#9333ea', '#ffffff']
  },
  {
    name: 'Coral Orange',
    background: 'radial-gradient(circle at 35% 30%, rgba(255, 237, 213, 0.8) 0%, rgba(251, 146, 60, 0.45) 55%, rgba(234, 88, 12, 0.65) 100%)',
    border: '2px solid rgba(254, 215, 170, 0.85)',
    shadow: 'inset 0 0 16px rgba(255, 255, 255, 0.8), inset -4px -4px 12px rgba(194, 65, 12, 0.3), 0 6px 20px rgba(251, 146, 60, 0.35)',
    particleColors: ['#fb923c', '#fed7aa', '#f97316', '#ea580c', '#ffffff']
  }
];

export const GOLDEN_BUBBLE_STYLE: BubbleColorDef = {
  name: 'Golden Radiance',
  background: 'radial-gradient(circle at 35% 25%, rgba(255, 255, 235, 0.95) 0%, rgba(253, 224, 71, 0.7) 45%, rgba(234, 179, 8, 0.85) 85%, rgba(180, 83, 9, 0.8) 100%)',
  border: '3px solid rgba(254, 240, 138, 0.95)',
  shadow: 'inset 0 0 20px rgba(255, 255, 255, 0.9), inset -6px -6px 14px rgba(180, 83, 9, 0.4), 0 0 30px rgba(250, 204, 21, 0.8)',
  particleColors: ['#fde047', '#facc15', '#fbbf24', '#f59e0b', '#ffffff', '#ffd700']
};

export const RAINBOW_BUBBLE_STYLE: BubbleColorDef = {
  name: 'Prismatic Rainbow',
  background: 'radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.9) 0%, rgba(244, 114, 182, 0.6) 25%, rgba(250, 204, 21, 0.6) 50%, rgba(56, 189, 248, 0.6) 75%, rgba(168, 85, 247, 0.75) 100%)',
  border: '3px solid rgba(255, 255, 255, 0.95)',
  shadow: 'inset 0 0 22px rgba(255, 255, 255, 0.9), 0 0 32px rgba(244, 114, 182, 0.7), 0 0 20px rgba(56, 189, 248, 0.7)',
  particleColors: ['#f43f5e', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a855f7', '#ffffff']
};

export interface BubbleModel {
  id: string;
  xPercent: number; // 5 to 88%
  sizePx: number;
  sizeCategory: BubbleSize;
  type: BubbleType;
  points: number;
  durationSec: number;
  sway1: number;
  sway2: number;
  sway3: number;
  colorDef: BubbleColorDef;
  surprise: SurpriseItem | null;
  createdAt: number;
  popped: boolean;
}

export interface PopParticle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  shape: 'circle' | 'star' | 'droplet';
}

export interface FloatingScore {
  id: string;
  x: number;
  y: number;
  points: number;
  isSpecial?: boolean;
}

export interface ActiveSurprise {
  id: string;
  x: number;
  y: number;
  emoji: string;
  label: string;
}
