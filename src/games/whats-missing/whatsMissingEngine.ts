export type PlayerId = 1 | 2;

export type DifficultyId = 'easy' | 'medium' | 'hard';

export type ObjectId =
  | 'cat'
  | 'duck'
  | 'frog'
  | 'turtle'
  | 'ladybug'
  | 'apple'
  | 'banana'
  | 'strawberry'
  | 'cupcake'
  | 'carrot'
  | 'ball'
  | 'car'
  | 'robot'
  | 'kite'
  | 'drum'
  | 'sun'
  | 'rainbow'
  | 'star'
  | 'flower'
  | 'umbrella';

export interface GameObjectDef {
  id: ObjectId;
  name: string;
  category: 'animal' | 'fruit' | 'toy' | 'nature';
}

export const GAME_OBJECTS: GameObjectDef[] = [
  // Animals
  { id: 'cat', name: 'Cat', category: 'animal' },
  { id: 'duck', name: 'Duck', category: 'animal' },
  { id: 'frog', name: 'Frog', category: 'animal' },
  { id: 'turtle', name: 'Turtle', category: 'animal' },
  { id: 'ladybug', name: 'Ladybug', category: 'animal' },
  // Fruits & Treats
  { id: 'apple', name: 'Apple', category: 'fruit' },
  { id: 'banana', name: 'Banana', category: 'fruit' },
  { id: 'strawberry', name: 'Berry', category: 'fruit' },
  { id: 'cupcake', name: 'Cupcake', category: 'fruit' },
  { id: 'carrot', name: 'Carrot', category: 'fruit' },
  // Toys
  { id: 'ball', name: 'Ball', category: 'toy' },
  { id: 'car', name: 'Car', category: 'toy' },
  { id: 'robot', name: 'Robot', category: 'toy' },
  { id: 'kite', name: 'Kite', category: 'toy' },
  { id: 'drum', name: 'Drum', category: 'toy' },
  // Nature & Fun
  { id: 'sun', name: 'Sun', category: 'nature' },
  { id: 'rainbow', name: 'Rainbow', category: 'nature' },
  { id: 'star', name: 'Star', category: 'nature' },
  { id: 'flower', name: 'Flower', category: 'nature' },
  { id: 'umbrella', name: 'Umbrella', category: 'nature' }
];

export const OBJECT_MAP: Record<ObjectId, GameObjectDef> = GAME_OBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ObjectId, GameObjectDef>
);

export interface DifficultyConfig {
  id: DifficultyId;
  label: string;
  shortDesc: string;
  minObjects: number;
  maxObjects: number;
  removeOptions: number[];
  memorizeSeconds: number;
}

export const DIFFICULTIES: Record<DifficultyId, DifficultyConfig> = {
  easy: {
    id: 'easy',
    label: 'Easy',
    shortDesc: '3 things · hide 1',
    minObjects: 3,
    maxObjects: 3,
    removeOptions: [1],
    memorizeSeconds: 5
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    shortDesc: '5 things · hide 1',
    minObjects: 5,
    maxObjects: 5,
    removeOptions: [1],
    memorizeSeconds: 5
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    shortDesc: '6–8 things · hide 1–2',
    minObjects: 6,
    maxObjects: 8,
    removeOptions: [1, 2],
    memorizeSeconds: 5
  }
};

export type GamePhase =
  | 'setup'
  | 'memorize'
  | 'hide-curtain'
  | 'secret-hide'
  | 'pass-device'
  | 'guess'
  | 'reveal';

export interface RoundResult {
  guessedIds: ObjectId[];
  hiddenIds: ObjectId[];
  correctIds: ObjectId[];
  missedIds: ObjectId[];
  isPerfect: boolean;
  pointsEarned: number;
}

export interface RoundState {
  roundNumber: number;
  difficulty: DifficultyId;
  creator: PlayerId;
  guesser: PlayerId;
  memorizeSeconds: number;
  removeCount: number;
  /** Full collection shown to the creator during memorize phase */
  originalObjects: ObjectId[];
  /** Objects secretly chosen by the creator to remove (hidden during pass-device & guess) */
  hiddenIds: ObjectId[];
  /** Shuffled remaining objects shown to the guesser (never reveals missing slot position) */
  remainingObjects: ObjectId[];
  /** Multiple choice options shown to the guesser (all hiddenIds + fresh distractors) */
  answerOptions: ObjectId[];
  /** Currently selected answer option IDs by the guesser */
  selectedGuessIds: ObjectId[];
  result: RoundResult | null;
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function otherPlayer(player: PlayerId): PlayerId {
  return player === 1 ? 2 : 1;
}

/**
 * Generates a fresh round with a colorful mix across categories.
 */
export function createRound(
  difficulty: DifficultyId,
  creator: PlayerId,
  roundNumber: number,
  rng: () => number = Math.random
): RoundState {
  const cfg = DIFFICULTIES[difficulty];
  const objectCount =
    cfg.minObjects === cfg.maxObjects
      ? cfg.minObjects
      : cfg.minObjects + Math.floor(rng() * (cfg.maxObjects - cfg.minObjects + 1));

  const removeCount =
    cfg.removeOptions[Math.floor(rng() * cfg.removeOptions.length)] || 1;

  // Pick a colorful mix: try to pull from different categories first
  const byCategory: Record<GameObjectDef['category'], ObjectId[]> = {
    animal: shuffle(GAME_OBJECTS.filter(o => o.category === 'animal').map(o => o.id), rng),
    fruit: shuffle(GAME_OBJECTS.filter(o => o.category === 'fruit').map(o => o.id), rng),
    toy: shuffle(GAME_OBJECTS.filter(o => o.category === 'toy').map(o => o.id), rng),
    nature: shuffle(GAME_OBJECTS.filter(o => o.category === 'nature').map(o => o.id), rng)
  };

  const catOrder = shuffle(['animal', 'fruit', 'toy', 'nature'] as const, rng);
  const picked: ObjectId[] = [];
  let cursor = 0;

  while (picked.length < objectCount) {
    const cat = catOrder[cursor % catOrder.length];
    const pool = byCategory[cat];
    if (pool.length > 0) {
      picked.push(pool.shift()!);
    }
    cursor++;
    if (cursor > 40) break;
  }

  return {
    roundNumber,
    difficulty,
    creator,
    guesser: otherPlayer(creator),
    memorizeSeconds: cfg.memorizeSeconds,
    removeCount,
    originalObjects: shuffle(picked, rng),
    hiddenIds: [],
    remainingObjects: [],
    answerOptions: [],
    selectedGuessIds: [],
    result: null
  };
}

/**
 * Toggles an object in the creator's secret removal selection.
 * Never exceeds `round.removeCount`.
 */
export function toggleSecretSelection(round: RoundState, id: ObjectId): RoundState {
  if (!round.originalObjects.includes(id)) return round;

  const exists = round.hiddenIds.includes(id);
  let nextHidden: ObjectId[];

  if (exists) {
    nextHidden = round.hiddenIds.filter(item => item !== id);
  } else if (round.removeCount === 1) {
    // Smooth 1-tap swap on single-item rounds
    nextHidden = [id];
  } else if (round.hiddenIds.length < round.removeCount) {
    nextHidden = [...round.hiddenIds, id];
  } else {
    // Replace oldest pick so kids never feel stuck
    nextHidden = [...round.hiddenIds.slice(1), id];
  }

  return {
    ...round,
    hiddenIds: nextHidden
  };
}

/**
 * Finalizes the creator's secret removal choices, prepares the shuffled
 * remaining tray and distractor-filled multiple-choice answer options.
 * None of the distractors appear in the original tray.
 */
export function lockHiddenChoices(
  round: RoundState,
  rng: () => number = Math.random
): RoundState {
  if (round.hiddenIds.length !== round.removeCount) return round;

  const hiddenSet = new Set(round.hiddenIds);
  const originalSet = new Set(round.originalObjects);

  // Shuffle remaining items so the missing spot position gives no accidental hint
  const remainingObjects = shuffle(
    round.originalObjects.filter(id => !hiddenSet.has(id)),
    rng
  );

  // Always offer 4 options when 1 item is hidden, and 5 options when 2 items are hidden
  const totalOptions = round.removeCount === 1 ? 4 : 5;
  const distractorNeeded = Math.max(0, totalOptions - round.hiddenIds.length);

  const distractorPool = shuffle(
    GAME_OBJECTS.map(o => o.id).filter(id => !originalSet.has(id)),
    rng
  );

  const distractors = distractorPool.slice(0, distractorNeeded);
  const answerOptions = shuffle([...round.hiddenIds, ...distractors], rng);

  return {
    ...round,
    remainingObjects,
    answerOptions,
    selectedGuessIds: [],
    result: null
  };
}

/**
 * Toggles a guess option for Player 2 / the guesser.
 */
export function toggleGuessSelection(round: RoundState, id: ObjectId): RoundState {
  if (!round.answerOptions.includes(id)) return round;

  const exists = round.selectedGuessIds.includes(id);
  let nextSelected: ObjectId[];

  if (exists) {
    nextSelected = round.selectedGuessIds.filter(item => item !== id);
  } else if (round.removeCount === 1) {
    nextSelected = [id];
  } else if (round.selectedGuessIds.length < round.removeCount) {
    nextSelected = [...round.selectedGuessIds, id];
  } else {
    return round;
  }

  return {
    ...round,
    selectedGuessIds: nextSelected
  };
}

/**
 * Evaluates the guesser's answer with encouraging scoring (no penalties).
 */
export function evaluateGuess(round: RoundState): RoundState {
  const hiddenSet = new Set(round.hiddenIds);
  const guessedIds = [...round.selectedGuessIds];
  const correctIds = guessedIds.filter(id => hiddenSet.has(id));
  const missedIds = round.hiddenIds.filter(id => !guessedIds.includes(id));
  const isPerfect = correctIds.length === round.hiddenIds.length;

  return {
    ...round,
    result: {
      guessedIds,
      hiddenIds: [...round.hiddenIds],
      correctIds,
      missedIds,
      isPerfect,
      pointsEarned: correctIds.length
    }
  };
}
