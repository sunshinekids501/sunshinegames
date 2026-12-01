export interface GridPosition {
  row: number;
  col: number;
}

export interface MazeLevel {
  id: number;
  title: string;
  size: 5 | 6 | 7;
  difficultyLabel: string;
  /** 0 = walkable path, 1 = hedge wall */
  grid: number[][];
  start: GridPosition;
  goal: GridPosition;
}

export const MAZE_LEVELS: MazeLevel[] = [
  {
    id: 1,
    title: 'Sunny Garden Path',
    size: 5,
    difficultyLabel: 'Easy · 5×5',
    grid: [
      [0, 0, 0, 1, 0],
      [1, 1, 0, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 0, 0, 0]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 4, col: 4 }
  },
  {
    id: 2,
    title: 'Clover Corner',
    size: 5,
    difficultyLabel: 'Easy · 5×5',
    grid: [
      [0, 0, 1, 0, 0],
      [1, 0, 1, 0, 1],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 4, col: 3 }
  },
  {
    id: 3,
    title: 'Winding Meadow',
    size: 5,
    difficultyLabel: 'Easy+ · 5×5',
    grid: [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 1, 0],
      [1, 1, 0, 1, 1],
      [0, 0, 0, 0, 0]
    ],
    start: { row: 0, col: 4 },
    goal: { row: 4, col: 4 }
  },
  {
    id: 4,
    title: 'Berry Bush Trail',
    size: 6,
    difficultyLabel: 'Medium · 6×6',
    grid: [
      [0, 0, 0, 1, 0, 0],
      [1, 1, 0, 1, 0, 1],
      [0, 0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 0],
      [0, 0, 0, 1, 0, 0],
      [1, 1, 0, 1, 0, 1]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 5, col: 2 }
  },
  {
    id: 5,
    title: 'Daisy Turns',
    size: 6,
    difficultyLabel: 'Medium · 6×6',
    grid: [
      [0, 0, 0, 1, 0, 0],
      [0, 1, 0, 1, 0, 1],
      [0, 1, 0, 0, 0, 0],
      [0, 1, 0, 1, 1, 0],
      [1, 1, 0, 0, 1, 0],
      [0, 0, 0, 1, 0, 0]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 5, col: 4 }
  },
  {
    id: 6,
    title: 'Butterfly Hedges',
    size: 7,
    difficultyLabel: 'Challenge · 7×7',
    grid: [
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 0, 1, 0],
      [0, 0, 0, 0, 0, 1, 0],
      [0, 1, 1, 1, 0, 1, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 1, 1, 0],
      [0, 0, 0, 1, 0, 0, 0]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 6, col: 4 }
  },
  {
    id: 7,
    title: 'Hopscotch Hedge',
    size: 7,
    difficultyLabel: 'Challenge · 7×7',
    grid: [
      [0, 0, 1, 0, 0, 0, 0],
      [1, 0, 1, 0, 1, 1, 0],
      [0, 0, 0, 0, 0, 1, 0],
      [0, 1, 1, 1, 0, 1, 0],
      [0, 1, 0, 0, 0, 1, 0],
      [0, 1, 0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0, 0, 0]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 6, col: 6 }
  },
  {
    id: 8,
    title: 'Grand Carrot Quest',
    size: 7,
    difficultyLabel: 'Master · 7×7',
    grid: [
      [0, 0, 0, 0, 1, 0, 0],
      [0, 1, 1, 0, 1, 0, 1],
      [0, 1, 0, 0, 0, 0, 0],
      [0, 1, 0, 1, 1, 1, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 0, 1, 1],
      [0, 0, 0, 1, 0, 0, 0]
    ],
    start: { row: 0, col: 0 },
    goal: { row: 6, col: 6 }
  }
];
