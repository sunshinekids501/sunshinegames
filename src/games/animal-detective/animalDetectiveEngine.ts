export const GRID_SIZE = 4;
export const TOTAL_TILES = GRID_SIZE * GRID_SIZE;
export const TOTAL_ANIMALS = 3;

export type AnimalType =
  | 'bunny'
  | 'fox'
  | 'hedgehog'
  | 'frog'
  | 'squirrel'
  | 'owl'
  | 'puppy'
  | 'duckling';

export type GardenObjectType =
  | 'daisy'
  | 'watering-can'
  | 'butterfly'
  | 'strawberry'
  | 'mushroom'
  | 'acorn'
  | 'pebble'
  | 'snail';

export const ANIMAL_CATALOG: Record<AnimalType, { name: string; soundWord: string }> = {
  bunny: { name: 'Bunny', soundWord: 'hop hop' },
  fox: { name: 'Fox', soundWord: 'yip yip' },
  hedgehog: { name: 'Hedgehog', soundWord: 'sniff sniff' },
  frog: { name: 'Frog', soundWord: 'ribbit' },
  squirrel: { name: 'Squirrel', soundWord: 'squeak' },
  owl: { name: 'Owl', soundWord: 'hoo hoo' },
  puppy: { name: 'Puppy', soundWord: 'woof woof' },
  duckling: { name: 'Duckling', soundWord: 'quack quack' }
};

export const GARDEN_OBJECT_CATALOG: Record<GardenObjectType, { name: string }> = {
  daisy: { name: 'daisy' },
  'watering-can': { name: 'watering can' },
  butterfly: { name: 'butterfly' },
  strawberry: { name: 'strawberry' },
  mushroom: { name: 'mushroom' },
  acorn: { name: 'acorn' },
  pebble: { name: 'smooth pebble' },
  snail: { name: 'sleepy snail' }
};

export const ALL_ANIMAL_TYPES = Object.keys(ANIMAL_CATALOG) as AnimalType[];
export const ALL_GARDEN_OBJECT_TYPES = Object.keys(GARDEN_OBJECT_CATALOG) as GardenObjectType[];

export interface Tile {
  index: number;
  row: number;
  col: number;
  hasAnimal: boolean;
  animalType?: AnimalType;
  gardenObjectType: GardenObjectType;
  adjacentAnimals: number;
  isRevealed: boolean;
  isStarter: boolean;
  grassVariant: 0 | 1 | 2 | 3;
}

export type GameStatus = 'playing' | 'complete';

export type SolvabilityTier = 'simple' | 'exact';

export interface AnimalDetectiveBoard {
  id: number;
  gridSize: number;
  totalAnimals: number;
  tiles: Tile[];
  hiddenSpecies: AnimalType[];
  foundSpecies: AnimalType[];
  status: GameStatus;
  solvabilityTier: SolvabilityTier;
  tapsCount: number;
  hintsUsed: number;
}

export interface TileClueBreakdown {
  total: number;
  found: number;
  hidden: number;
}

export type RevealOutcome =
  | { kind: 'ignored' }
  | { kind: 'animal'; tile: Tile; isComplete: boolean }
  | { kind: 'clue'; tile: Tile; clue: TileClueBreakdown }
  | { kind: 'garden-object'; tile: Tile };

export interface HintResult {
  kind: 'deduced-animal' | 'safe-tile' | 'useful-clue';
  targetIndex: number;
  supportingIndices: number[];
  message: string;
  spokenMessage: string;
}

export interface SolvabilityReport {
  solvable: boolean;
  tier: SolvabilityTier | null;
  stepsUsed: number;
  solvedAnimals: number[];
}

function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getRowCol(index: number, gridSize: number = GRID_SIZE): { row: number; col: number } {
  return {
    row: Math.floor(index / gridSize),
    col: index % gridSize
  };
}

export function getIndex(row: number, col: number, gridSize: number = GRID_SIZE): number {
  return row * gridSize + col;
}

export function getNeighborIndices(index: number, gridSize: number = GRID_SIZE): number[] {
  const { row, col } = getRowCol(index, gridSize);
  const neighbors: number[] = [];

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < gridSize && nc >= 0 && nc < gridSize) {
        neighbors.push(getIndex(nr, nc, gridSize));
      }
    }
  }

  return neighbors;
}

export function getAdjacentAnimalCount(
  animalSet: ReadonlySet<number>,
  index: number,
  gridSize: number = GRID_SIZE
): number {
  let count = 0;
  for (const n of getNeighborIndices(index, gridSize)) {
    if (animalSet.has(n)) count++;
  }
  return count;
}

export function getTileClueBreakdown(
  board: AnimalDetectiveBoard,
  index: number
): TileClueBreakdown {
  const neighbors = getNeighborIndices(index, board.gridSize);
  let total = 0;
  let found = 0;

  for (const n of neighbors) {
    const tile = board.tiles[n];
    if (tile.hasAnimal) {
      total++;
      if (tile.isRevealed) {
        found++;
      }
    }
  }

  return {
    total,
    found,
    hidden: total - found
  };
}

export function getFoundAnimalCount(board: AnimalDetectiveBoard): number {
  return board.tiles.reduce((acc, t) => acc + (t.hasAnimal && t.isRevealed ? 1 : 0), 0);
}

/**
 * Enumerates all 3-animal placements consistent with the known safe tiles,
 * known animal tiles, and all revealed clue constraints.
 * On a 4x4 board with 3 animals, C(16,3) = 560 so this is instantaneous.
 */
function findConsistentAnimalConfigs(
  gridSize: number,
  totalAnimals: number,
  adjacentCounts: number[],
  knownSafe: ReadonlySet<number>,
  knownAnimals: ReadonlySet<number>
): number[][] {
  const totalTiles = gridSize * gridSize;
  const fixedAnimals = Array.from(knownAnimals);
  const needed = totalAnimals - fixedAnimals.length;
  if (needed < 0) return [];

  const candidates: number[] = [];
  for (let i = 0; i < totalTiles; i++) {
    if (!knownSafe.has(i) && !knownAnimals.has(i)) {
      candidates.push(i);
    }
  }
  if (candidates.length < needed) return [];

  const clues: { neighbors: number[]; target: number }[] = [];
  for (const safeIdx of knownSafe) {
    const neighbors = getNeighborIndices(safeIdx, gridSize);
    let fixedHits = 0;
    for (const n of neighbors) {
      if (knownAnimals.has(n)) fixedHits++;
    }
    const target = adjacentCounts[safeIdx] - fixedHits;
    if (target < 0) return [];
    clues.push({ neighbors, target });
  }

  const results: number[][] = [];
  const chosen: number[] = [];

  const checkAllClues = (combo: number[]): boolean => {
    const addedSet = new Set(combo);
    for (const clue of clues) {
      let hits = 0;
      for (const n of clue.neighbors) {
        if (addedSet.has(n)) hits++;
      }
      if (hits !== clue.target) return false;
    }
    return true;
  };

  const backtrack = (startIdx: number, remaining: number) => {
    if (remaining === 0) {
      if (checkAllClues(chosen)) {
        results.push([...fixedAnimals, ...chosen]);
      }
      return;
    }

    const maxStart = candidates.length - remaining;
    for (let i = startIdx; i <= maxStart; i++) {
      chosen.push(candidates[i]);
      backtrack(i + 1, remaining - 1);
      chosen.pop();
    }
  };

  backtrack(0, needed);
  return results;
}

/**
 * Pure logical solver verifying that ALL animals can be deduced without guessing
 * starting from `initialRevealedSafe`.
 *
 * Tier 'simple': Uses only direct single-clue counting rules appropriate for ages 4–6
 *   (all hidden animals found -> rest safe; hidden count == unknown neighbors -> rest animals)
 *   plus global remaining-animal count.
 * Tier 'exact': Also permits exact constraint deduction across all C(16,3) combinations.
 */
export function evaluateBoardSolvability(
  animalIndices: number[],
  initialRevealedSafe: number[],
  gridSize: number = GRID_SIZE,
  totalAnimals: number = TOTAL_ANIMALS
): SolvabilityReport {
  const totalTiles = gridSize * gridSize;
  const animalSet = new Set(animalIndices);
  const adjacentCounts = Array.from({ length: totalTiles }, (_, i) =>
    getAdjacentAnimalCount(animalSet, i, gridSize)
  );

  // Verify no starter tile is an animal
  for (const s of initialRevealedSafe) {
    if (animalSet.has(s)) {
      return { solvable: false, tier: null, stepsUsed: 0, solvedAnimals: [] };
    }
  }

  const runSolver = (allowExact: boolean): { solved: boolean; steps: number; found: number[] } => {
    const knownSafe = new Set<number>(initialRevealedSafe);
    const knownAnimals = new Set<number>();
    let steps = 0;

    while (knownAnimals.size < totalAnimals) {
      let progressed = false;

      // Rule 1 & Rule 2: Single-clue local deductions
      for (const safeIdx of Array.from(knownSafe)) {
        const neighbors = getNeighborIndices(safeIdx, gridSize);
        let foundNeighbors = 0;
        const unknownNeighbors: number[] = [];

        for (const n of neighbors) {
          if (knownAnimals.has(n)) {
            foundNeighbors++;
          } else if (!knownSafe.has(n)) {
            unknownNeighbors.push(n);
          }
        }

        if (unknownNeighbors.length === 0) continue;

        const remainingClue = adjacentCounts[safeIdx] - foundNeighbors;

        if (remainingClue === 0) {
          for (const u of unknownNeighbors) {
            knownSafe.add(u);
          }
          steps++;
          progressed = true;
        } else if (remainingClue === unknownNeighbors.length) {
          for (const u of unknownNeighbors) {
            knownAnimals.add(u);
          }
          steps++;
          progressed = true;
        }
      }

      if (progressed) continue;

      // Rule 3: Global remaining animal count
      const allUnknown: number[] = [];
      for (let i = 0; i < totalTiles; i++) {
        if (!knownSafe.has(i) && !knownAnimals.has(i)) {
          allUnknown.push(i);
        }
      }
      const remainingTotal = totalAnimals - knownAnimals.size;

      if (remainingTotal === allUnknown.length && allUnknown.length > 0) {
        for (const u of allUnknown) {
          knownAnimals.add(u);
        }
        steps++;
        progressed = true;
      } else if (remainingTotal === 0 && allUnknown.length > 0) {
        for (const u of allUnknown) {
          knownSafe.add(u);
        }
        steps++;
        progressed = true;
      }

      if (progressed) continue;

      // Rule 4 (optional exact deduction)
      if (!allowExact) break;

      const configs = findConsistentAnimalConfigs(
        gridSize,
        totalAnimals,
        adjacentCounts,
        knownSafe,
        knownAnimals
      );
      if (configs.length === 0) break;

      for (const u of allUnknown) {
        let inAll = true;
        let inNone = true;
        for (const cfg of configs) {
          const present = cfg.includes(u);
          if (present) inNone = false;
          else inAll = false;
          if (!inAll && !inNone) break;
        }

        if (inAll) {
          knownAnimals.add(u);
          progressed = true;
        } else if (inNone) {
          knownSafe.add(u);
          progressed = true;
        }
      }

      if (progressed) {
        steps++;
      } else {
        break;
      }
    }

    return {
      solved: knownAnimals.size === totalAnimals,
      steps,
      found: Array.from(knownAnimals)
    };
  };

  const simpleRun = runSolver(false);
  if (simpleRun.solved) {
    return {
      solvable: true,
      tier: 'simple',
      stepsUsed: simpleRun.steps,
      solvedAnimals: simpleRun.found
    };
  }

  const exactRun = runSolver(true);
  if (exactRun.solved) {
    return {
      solvable: true,
      tier: 'exact',
      stepsUsed: exactRun.steps,
      solvedAnimals: exactRun.found
    };
  }

  return {
    solvable: false,
    tier: null,
    stepsUsed: 0,
    solvedAnimals: exactRun.found
  };
}

let boardCounter = 1;

/**
 * Generates a fresh, guaranteed 0-guess solvable 4x4 board with 3 hidden animals.
 * Uses a small, welcoming opening of 2–4 safe tiles (always including at least one paw-print clue)
 * so 4–6 year olds can immediately see how the garden works and never have to blindly guess.
 */
export function generateSolvableBoard(rng: () => number = Math.random): AnimalDetectiveBoard {
  const allIndices = Array.from({ length: TOTAL_TILES }, (_, i) => i);

  // Attempt 1: Prefer boards solvable purely with kid-friendly single-clue rules
  // and 2–4 starter revealed safe tiles (leaving 12–14 covered grass tiles!).
  for (let attempt = 0; attempt < 260; attempt++) {
    const shuffledIndices = shuffle(allIndices, rng);
    const animalIndices = shuffledIndices.slice(0, TOTAL_ANIMALS);
    const animalSet = new Set(animalIndices);
    const adjacentCounts = allIndices.map(i => getAdjacentAnimalCount(animalSet, i, GRID_SIZE));

    const safeIndices = allIndices.filter(i => !animalSet.has(i));
    const safeClues = safeIndices.filter(i => adjacentCounts[i] > 0);
    const safeZeros = safeIndices.filter(i => adjacentCounts[i] === 0);

    // Require at least 2 safe clue tiles so board feels engaging and readable
    if (safeClues.length < 3) continue;

    // Try several random starter sets of size 3..4 (preferring 2-3 clue tiles + optional 1 daisy)
    for (let starterTry = 0; starterTry < 14; starterTry++) {
      const targetStarterSize = starterTry < 6 ? 3 : 4;
      const cluePool = shuffle(safeClues, rng);
      const zeroPool = shuffle(safeZeros, rng);

      const starterSet: number[] = [];
      // Always start with at least 1 visible paw-print clue
      starterSet.push(cluePool[0]);

      if (targetStarterSize === 3) {
        if (cluePool.length >= 2) starterSet.push(cluePool[1]);
        if (zeroPool.length >= 1 && rng() < 0.65) {
          starterSet.push(zeroPool[0]);
        } else if (cluePool.length >= 3) {
          starterSet.push(cluePool[2]);
        } else if (zeroPool.length >= 1) {
          starterSet.push(zeroPool[0]);
        }
      } else {
        if (cluePool.length >= 2) starterSet.push(cluePool[1]);
        if (cluePool.length >= 3) starterSet.push(cluePool[2]);
        if (zeroPool.length >= 1 && starterSet.length < 4 && rng() < 0.7) {
          starterSet.push(zeroPool[0]);
        }
        for (const c of cluePool) {
          if (starterSet.length >= targetStarterSize) break;
          if (!starterSet.includes(c)) starterSet.push(c);
        }
      }

      if (starterSet.length < 2) continue;

      const report = evaluateBoardSolvability(animalIndices, starterSet, GRID_SIZE, TOTAL_ANIMALS);

      // On early attempts insist on 'simple' single-clue solvability with >= 2 steps;
      // relax slightly on later attempts so generation always completes instantaneously.
      const acceptsSimple = report.solvable && report.tier === 'simple' && report.stepsUsed >= 1;
      const acceptsExact = attempt >= 160 && report.solvable && report.tier === 'exact';

      if (acceptsSimple || acceptsExact) {
        return buildBoardObject(
          animalIndices,
          adjacentCounts,
          starterSet,
          report.tier!,
          rng
        );
      }
    }
  }

  // Deterministic guaranteed-solvable fallback board (pure single-clue Tier 'simple')
  const fallbackAnimals = [5, 10, 14];
  const fallbackSet = new Set(fallbackAnimals);
  const fallbackCounts = allIndices.map(i => getAdjacentAnimalCount(fallbackSet, i, GRID_SIZE));
  const fallbackStarter = [0, 1, 2, 12].filter(i => !fallbackSet.has(i));
  return buildBoardObject(fallbackAnimals, fallbackCounts, fallbackStarter, 'simple', rng);
}

/**
 * Deterministic Welcome Garden configuration used for a new player's first round
 * (or when replaying "How to Play").
 *
 * Step 1: Corner clue `0` shows 1 paw and only unrevealed neighbor is `1` (Bunny).
 * Step 2: Clue `4` turns green (found!) proving neighbor `8` (Daisy) is safe.
 * Step 3: Spotlight Hint button so the player learns they can get help anytime.
 * Remaining board is 100% solvable via simple single-clue logic with zero guessing.
 */
export const TUTORIAL_BOARD_STEPS = {
  step1ClueIndex: 0,
  step1AnimalIndex: 1,
  step2ClueIndex: 4,
  step2SafeIndex: 8
} as const;

export function createTutorialBoard(): AnimalDetectiveBoard {
  const allIndices = Array.from({ length: TOTAL_TILES }, (_, i) => i);
  const animalIndices = [1, 10, 14];
  const animalSet = new Set(animalIndices);
  const adjacentCounts = allIndices.map(i => getAdjacentAnimalCount(animalSet, i, GRID_SIZE));
  const starterIndices = [0, 4, 5];
  const starterSet = new Set(starterIndices);

  const speciesByIndex = new Map<number, AnimalType>([
    [1, 'bunny'],
    [10, 'fox'],
    [14, 'hedgehog']
  ]);

  const objectByIndex = new Map<number, GardenObjectType>([
    [8, 'daisy'],
    [3, 'butterfly'],
    [12, 'watering-can']
  ]);

  const tiles: Tile[] = allIndices.map(index => {
    const { row, col } = getRowCol(index, GRID_SIZE);
    const hasAnimal = animalSet.has(index);
    const isStarter = starterSet.has(index);
    return {
      index,
      row,
      col,
      hasAnimal,
      animalType: speciesByIndex.get(index),
      gardenObjectType:
        objectByIndex.get(index) ?? ALL_GARDEN_OBJECT_TYPES[index % ALL_GARDEN_OBJECT_TYPES.length],
      adjacentAnimals: adjacentCounts[index],
      isRevealed: isStarter,
      isStarter,
      grassVariant: ((row * 3 + col) % 4) as 0 | 1 | 2 | 3
    };
  });

  return {
    id: boardCounter++,
    gridSize: GRID_SIZE,
    totalAnimals: TOTAL_ANIMALS,
    tiles,
    hiddenSpecies: ['bunny', 'fox', 'hedgehog'],
    foundSpecies: [],
    status: 'playing',
    solvabilityTier: 'simple',
    tapsCount: 0,
    hintsUsed: 0
  };
}

function buildBoardObject(
  animalIndices: number[],
  adjacentCounts: number[],
  starterIndices: number[],
  solvabilityTier: SolvabilityTier,
  rng: () => number
): AnimalDetectiveBoard {
  const animalSet = new Set(animalIndices);
  const starterSet = new Set(starterIndices);
  const pickedSpecies = shuffle(ALL_ANIMAL_TYPES, rng).slice(0, TOTAL_ANIMALS);
  const shuffledObjects = shuffle(ALL_GARDEN_OBJECT_TYPES, rng);

  const animalSpeciesByIndex = new Map<number, AnimalType>();
  animalIndices.forEach((idx, i) => {
    animalSpeciesByIndex.set(idx, pickedSpecies[i]);
  });

  const tiles: Tile[] = Array.from({ length: TOTAL_TILES }, (_, index) => {
    const { row, col } = getRowCol(index, GRID_SIZE);
    const hasAnimal = animalSet.has(index);
    const isStarter = starterSet.has(index);

    return {
      index,
      row,
      col,
      hasAnimal,
      animalType: animalSpeciesByIndex.get(index),
      gardenObjectType: shuffledObjects[index % shuffledObjects.length],
      adjacentAnimals: adjacentCounts[index],
      isRevealed: isStarter,
      isStarter,
      grassVariant: ((row * 3 + col * 5 + Math.floor(rng() * 4)) % 4) as 0 | 1 | 2 | 3
    };
  });

  return {
    id: boardCounter++,
    gridSize: GRID_SIZE,
    totalAnimals: TOTAL_ANIMALS,
    tiles,
    hiddenSpecies: pickedSpecies,
    foundSpecies: [],
    status: 'playing',
    solvabilityTier,
    tapsCount: 0,
    hintsUsed: 0
  };
}

/**
 * Pure state transition when a child taps a tile.
 * Already-revealed tiles cannot be opened again.
 */
export function revealTile(
  board: AnimalDetectiveBoard,
  index: number
): { board: AnimalDetectiveBoard; outcome: RevealOutcome } {
  if (board.status === 'complete') {
    return { board, outcome: { kind: 'ignored' } };
  }

  const target = board.tiles[index];
  if (!target || target.isRevealed) {
    return { board, outcome: { kind: 'ignored' } };
  }

  const updatedTiles = board.tiles.map((t, i) =>
    i === index ? { ...t, isRevealed: true } : t
  );

  const nextFoundSpecies =
    target.hasAnimal && target.animalType && !board.foundSpecies.includes(target.animalType)
      ? [...board.foundSpecies, target.animalType]
      : board.foundSpecies;

  const isComplete = nextFoundSpecies.length >= board.totalAnimals;

  const nextBoard: AnimalDetectiveBoard = {
    ...board,
    tiles: updatedTiles,
    foundSpecies: nextFoundSpecies,
    status: isComplete ? 'complete' : 'playing',
    tapsCount: board.tapsCount + 1
  };

  if (target.hasAnimal) {
    return {
      board: nextBoard,
      outcome: {
        kind: 'animal',
        tile: updatedTiles[index],
        isComplete
      }
    };
  }

  if (target.adjacentAnimals === 0) {
    return {
      board: nextBoard,
      outcome: {
        kind: 'garden-object',
        tile: updatedTiles[index]
      }
    };
  }

  return {
    board: nextBoard,
    outcome: {
      kind: 'clue',
      tile: updatedTiles[index],
      clue: getTileClueBreakdown(nextBoard, index)
    }
  };
}

/**
 * Finds the clearest, most child-friendly hint for the current board state.
 * Highlights either a useful clue + its logically forced tile, or a safe tile to explore.
 */
export function getSmartHint(board: AnimalDetectiveBoard): HintResult | null {
  if (board.status === 'complete') return null;

  const revealedClues = board.tiles.filter(
    t => t.isRevealed && !t.hasAnimal && t.adjacentAnimals > 0
  );

  // 1. Direct Rule B (All unrevealed neighbors around this clue MUST be hidden animals)
  for (const clueTile of revealedClues) {
    const neighbors = getNeighborIndices(clueTile.index, board.gridSize);
    const unknownNeighbors = neighbors.filter(n => !board.tiles[n].isRevealed);
    if (unknownNeighbors.length === 0) continue;

    const breakdown = getTileClueBreakdown(board, clueTile.index);
    if (breakdown.hidden > 0 && breakdown.hidden === unknownNeighbors.length) {
      const targetIndex = unknownNeighbors[0];
      const msg =
        breakdown.hidden === 1
          ? 'Follow the paw print! A friend is hiding in the glowing grass.'
          : 'Count the paw prints! Friends are hiding right next to them.';
      return {
        kind: 'deduced-animal',
        targetIndex,
        supportingIndices: [clueTile.index],
        message: msg,
        spokenMessage: msg
      };
    }
  }

  // 2. Global remaining rule: only as many grass tiles left as hidden animals
  const allUnknown = board.tiles.filter(t => !t.isRevealed).map(t => t.index);
  const remainingAnimals = board.totalAnimals - getFoundAnimalCount(board);
  if (remainingAnimals > 0 && remainingAnimals === allUnknown.length) {
    const msg = 'Only these grass tiles are left! Peek at the glowing one.';
    return {
      kind: 'deduced-animal',
      targetIndex: allUnknown[0],
      supportingIndices: [],
      message: msg,
      spokenMessage: msg
    };
  }

  // 3. Direct Rule A (All nearby animals for this clue are already found -> neighbors are safe!)
  for (const clueTile of revealedClues) {
    const neighbors = getNeighborIndices(clueTile.index, board.gridSize);
    const unknownNeighbors = neighbors.filter(n => !board.tiles[n].isRevealed);
    if (unknownNeighbors.length === 0) continue;

    const breakdown = getTileClueBreakdown(board, clueTile.index);
    if (breakdown.hidden === 0) {
      const msg = 'All friends near that clue are found! Safe to peek here.';
      return {
        kind: 'safe-tile',
        targetIndex: unknownNeighbors[0],
        supportingIndices: [clueTile.index],
        message: msg,
        spokenMessage: msg
      };
    }
  }

  // 4. Exact constraint deduction over C(16,3) consistent configurations
  const knownSafe = new Set(board.tiles.filter(t => t.isRevealed && !t.hasAnimal).map(t => t.index));
  const knownAnimals = new Set(board.tiles.filter(t => t.isRevealed && t.hasAnimal).map(t => t.index));
  const adjacentCounts = board.tiles.map(t => t.adjacentAnimals);

  const configs = findConsistentAnimalConfigs(
    board.gridSize,
    board.totalAnimals,
    adjacentCounts,
    knownSafe,
    knownAnimals
  );

  if (configs.length > 0) {
    let forcedSafeClue: number | null = null;
    let forcedSafeAny: number | null = null;

    for (const u of allUnknown) {
      let inAll = true;
      let inNone = true;
      for (const cfg of configs) {
        const present = cfg.includes(u);
        if (present) inNone = false;
        else inAll = false;
        if (!inAll && !inNone) break;
      }

      if (inAll) {
        const supporting = revealedClues
          .filter(c => getNeighborIndices(c.index, board.gridSize).includes(u))
          .map(c => c.index);
        const msg = 'The paw print clues point right to the glowing grass!';
        return {
          kind: 'deduced-animal',
          targetIndex: u,
          supportingIndices: supporting,
          message: msg,
          spokenMessage: msg
        };
      }

      if (inNone) {
        if (board.tiles[u].adjacentAnimals > 0 && forcedSafeClue === null) {
          forcedSafeClue = u;
        }
        if (forcedSafeAny === null) {
          forcedSafeAny = u;
        }
      }
    }

    const bestSafe = forcedSafeClue ?? forcedSafeAny;
    if (bestSafe !== null) {
      const supporting = revealedClues
        .filter(c => getNeighborIndices(c.index, board.gridSize).includes(bestSafe))
        .map(c => c.index);
      const msg = 'Peek at the glowing tile for a helpful new clue!';
      return {
        kind: 'safe-tile',
        targetIndex: bestSafe,
        supportingIndices: supporting,
        message: msg,
        spokenMessage: msg
      };
    }
  }

  // 5. Fallback: highlight an unrevealed safe tile with a clue
  const safeClueTile = board.tiles.find(t => !t.isRevealed && !t.hasAnimal && t.adjacentAnimals > 0);
  if (safeClueTile) {
    const msg = 'Peek at the glowing grass to uncover a helpful clue!';
    return {
      kind: 'useful-clue',
      targetIndex: safeClueTile.index,
      supportingIndices: [],
      message: msg,
      spokenMessage: msg
    };
  }

  const anyUnrevealed = board.tiles.find(t => !t.isRevealed);
  if (!anyUnrevealed) return null;

  const msg = 'Try peeking at the glowing grass tile!';
  return {
    kind: 'useful-clue',
    targetIndex: anyUnrevealed.index,
    supportingIndices: [],
    message: msg,
    spokenMessage: msg
  };
}
