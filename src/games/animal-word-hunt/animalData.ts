export interface AnimalWord {
  word: string;
  emoji: string;
  hint: string;
  soundDescription: string;
}

export interface LevelConfig {
  id: number;
  title: string;
  theme: string;
  gridSize: number; // e.g. 5 for 5x5
  words: string[]; // words to place
}

export const ANIMAL_DICTIONARY: Record<string, { emoji: string; sound: string }> = {
  CAT: { emoji: '🐱', sound: 'Meow!' },
  DOG: { emoji: '🐶', sound: 'Woof!' },
  COW: { emoji: '🐮', sound: 'Moo!' },
  PIG: { emoji: '🐷', sound: 'Oink!' },
  LION: { emoji: '🦁', sound: 'Roar!' },
  BEAR: { emoji: '🐻', sound: 'Grrr!' },
  ZEBRA: { emoji: '🦓', sound: 'Neigh!' },
  TIGER: { emoji: '🐅', sound: 'Rawr!' },
  HORSE: { emoji: '🐴', sound: 'Neigh!' },
  MONKEY: { emoji: '🐵', sound: 'Ooh ooh aah aah!' },
  FROG: { emoji: '🐸', sound: 'Ribbit!' },
  DUCK: { emoji: '🦆', sound: 'Quack!' },
  FOX: { emoji: '🦊', sound: 'Ring-ding-ding!' },
  OWL: { emoji: '🦉', sound: 'Hoot!' },
  BEE: { emoji: '🐝', sound: 'Buzz!' },
  SHEEP: { emoji: '🐑', sound: 'Baa!' },
  GOAT: { emoji: '🐐', sound: 'Baa!' },
  ELEPHANT: { emoji: '🐘', sound: 'Trumpet!' },
  GIRAFFE: { emoji: '🦒', sound: 'Hum!' },
  RABBIT: { emoji: '🐰', sound: 'Thump!' }
};

export const ANIMAL_LEVELS: LevelConfig[] = [
  {
    id: 1,
    title: 'Farm Friends',
    theme: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    gridSize: 5,
    words: ['CAT', 'DOG', 'COW', 'PIG']
  },
  {
    id: 2,
    title: 'Barnyard Buddies',
    theme: 'bg-amber-100 text-amber-900 border-amber-300',
    gridSize: 5,
    words: ['DUCK', 'SHEEP', 'GOAT', 'FROG']
  },
  {
    id: 3,
    title: 'Wild Safari',
    theme: 'bg-orange-100 text-orange-900 border-orange-300',
    gridSize: 6,
    words: ['LION', 'BEAR', 'ZEBRA', 'FOX']
  },
  {
    id: 4,
    title: 'Jungle Explorers',
    theme: 'bg-lime-100 text-lime-900 border-lime-300',
    gridSize: 6,
    words: ['TIGER', 'MONKEY', 'OWL', 'HORSE']
  },
  {
    id: 5,
    title: 'Safari Grandmasters',
    theme: 'bg-purple-100 text-purple-900 border-purple-300',
    gridSize: 8,
    words: ['ELEPHANT', 'GIRAFFE', 'RABBIT']
  }
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const LEVEL_THEMES = [
  { title: 'Sunny Meadow', theme: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  { title: 'Happy Barnyard', theme: 'bg-amber-100 text-amber-900 border-amber-300' },
  { title: 'Wild Safari', theme: 'bg-orange-100 text-orange-900 border-orange-300' },
  { title: 'Jungle Explorers', theme: 'bg-lime-100 text-lime-900 border-lime-300' },
  { title: 'Grand Animal Quest', theme: 'bg-purple-100 text-purple-900 border-purple-300' }
];

export function createRandomizedLevels(): LevelConfig[] {
  const allAnimals = Object.keys(ANIMAL_DICTIONARY);
  const shortAnimals = shuffleArray(allAnimals.filter(w => w.length <= 5));
  const sixLetterAnimals = shuffleArray(allAnimals.filter(w => w.length === 6));
  const longAnimals = shuffleArray(allAnimals.filter(w => w.length >= 7));

  const level1Words = shortAnimals.slice(0, 4);
  const level2Words = shortAnimals.slice(4, 8);

  const mediumPool = shuffleArray([...shortAnimals.slice(8), ...sixLetterAnimals]);
  const level3Words = mediumPool.slice(0, 4);
  const level4Words = mediumPool.slice(4, 8);

  const level5Pool = shuffleArray([...longAnimals, ...mediumPool.slice(8)]);
  const level5Words = level5Pool.slice(0, 4);

  const wordSets = [
    { gridSize: 5, words: level1Words },
    { gridSize: 5, words: level2Words },
    { gridSize: 6, words: level3Words },
    { gridSize: 6, words: level4Words },
    { gridSize: 8, words: level5Words }
  ];

  const shuffledThemes = shuffleArray(LEVEL_THEMES);

  return wordSets.map((set, idx) => ({
    id: idx + 1,
    title: shuffledThemes[idx].title,
    theme: shuffledThemes[idx].theme,
    gridSize: set.gridSize,
    words: shuffleArray(set.words)
  }));
}

export interface GridCell {
  char: string;
  row: number;
  col: number;
}

export interface PlacedWord {
  word: string;
  path: { row: number; col: number }[];
}

export interface GeneratedPuzzle {
  grid: string[][];
  placedWords: PlacedWord[];
}

function tryPlaceAllWords(size: number, words: string[]): GeneratedPuzzle | null {
  const grid: string[][] = Array(size).fill(null).map(() => Array(size).fill(''));
  const placedWords: PlacedWord[] = [];

  // Strictly rows or columns only (no diagonals)
  const directions = [
    { r: 0, c: 1 },  // Horizontal right (row)
    { r: 0, c: -1 }, // Horizontal left (row)
    { r: 1, c: 0 },  // Vertical down (column)
    { r: -1, c: 0 }  // Vertical up (column)
  ];

  // Place longer words first for higher success rate
  const sortedWords = [...words].sort((a, b) => b.length - a.length);

  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;

    while (!placed && attempts < 150) {
      attempts++;
      const dir = directions[Math.floor(Math.random() * directions.length)];

      const minR = dir.r === -1 ? word.length - 1 : 0;
      const maxR = dir.r === 1 ? size - word.length + 1 : size;
      const minC = dir.c === -1 ? word.length - 1 : 0;
      const maxC = dir.c === 1 ? size - word.length + 1 : size;

      if (maxR <= minR || maxC <= minC) continue;

      const startR = minR + Math.floor(Math.random() * (maxR - minR));
      const startC = minC + Math.floor(Math.random() * (maxC - minC));

      let canPlace = true;
      const path: { row: number; col: number }[] = [];

      for (let i = 0; i < word.length; i++) {
        const r = startR + (dir.r * i);
        const c = startC + (dir.c * i);
        if (r < 0 || r >= size || c < 0 || c >= size) {
          canPlace = false;
          break;
        }
        const current = grid[r][c];
        if (current !== '' && current !== word[i]) {
          canPlace = false;
          break;
        }
        path.push({ row: r, col: c });
      }

      if (canPlace && path.length === word.length) {
        for (let i = 0; i < word.length; i++) {
          grid[path[i].row][path[i].col] = word[i];
        }
        placedWords.push({ word, path });
        placed = true;
      }
    }

    if (!placed) {
      return null;
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  return { grid, placedWords };
}

export function generatePuzzle(level: LevelConfig): GeneratedPuzzle {
  const size = level.gridSize;

  for (let attempt = 0; attempt < 40; attempt++) {
    const result = tryPlaceAllWords(size, level.words);
    if (result) {
      return result;
    }
  }

  // Deterministic safe fallback (place each word in its own row)
  const grid: string[][] = Array(size).fill(null).map(() => Array(size).fill(''));
  const placedWords: PlacedWord[] = [];
  level.words.slice(0, size).forEach((word, rowIdx) => {
    const path: { row: number; col: number }[] = [];
    for (let c = 0; c < word.length && c < size; c++) {
      grid[rowIdx][c] = word[c];
      path.push({ row: rowIdx, col: c });
    }
    placedWords.push({ word, path });
  });

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  return { grid, placedWords };
}
