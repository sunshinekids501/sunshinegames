export type GameId = 'word-quartiles' | 'letter-match' | 'number-train' | 'animal-memory';

export interface GameDefinition {
  id: GameId;
  title: string;
  description: string;
  age: string;
  icon: string;
  color: string;
  badge: string;
  isAvailable: boolean;
}

export interface WordPuzzle {
  id: string;
  word: string;
  category: 'animals' | 'food' | 'nature';
  categoryLabel: string;
  emoji: string;
  tiles: string[]; // e.g. ['CA', 'T'] or ['D', 'O', 'G']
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
