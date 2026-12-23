export type GameId = 'letties' | 'word-quartiles' | 'animal-word-hunt' | 'hungry-monster' | 'letter-match' | 'number-train' | 'animal-memory' | 'bubble-pop' | 'shape-train' | 'guess-my-animal' | 'bunny-maze' | 'animal-detective' | 'whats-missing' | 'build-a-bridge' | 'storybook';

export type GameCategoryId = 'reading-stories' | 'math-logic' | 'play-discover';

export interface GameCategory {
  id: GameCategoryId;
  title: string;
  subtitle: string;
}

export interface GameDefinition {
  id: GameId;
  title: string;
  description: string;
  parentSummary: string;
  age: string;
  icon: string;
  color: string;
  bandClass: string;
  borderClass: string;
  accentTextClass: string;
  badge: string;
  category: GameCategoryId;
  thumbnailSrc?: string;
  isAvailable: boolean;
}

export interface WordPuzzle {
  id: string;
  word: string;
  category: 'animals' | 'food' | 'nature';
  categoryLabel: string;
  emoji: string;
  correctTiles: string[]; // The exact tiles that form the word, e.g. ['CA', 'T']
  distractorPool: string[]; // Distractor tiles, 2 will be chosen per puzzle
  hint: string;
}

export interface Sticker {
  id: string;
  name: string;
  emoji: string;
  bgColor: string;
  unlockedAt?: number;
}

export interface UserStats {
  score: number;
  wordsCompleted: number;
  earnedStickers: string[]; // sticker IDs
  soundEnabled: boolean;
}
