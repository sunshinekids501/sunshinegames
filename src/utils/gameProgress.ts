import { GameId } from '../types/game';
import { MAZE_LEVELS } from '../games/bunny-maze/mazeLevels';
import { LEVELS as MEMORY_LEVELS } from '../games/animal-memory/animalMemoryData';
import { MONSTER_LEVELS } from '../games/hungry-monster/monsterData';
import { ANIMAL_LEVELS } from '../games/animal-word-hunt/animalData';

const PROGRESS_STORAGE_KEY = 'tinytots_game_progress';

export interface GameCardProgress {
  completed: number;
  total: number;
  percent: number;
  stars: number; // 0 to 3 display stars for hub card
  label: string;
}

type StoredActivityMap = Partial<Record<GameId, number>>;

function loadActivityMap(): StoredActivityMap {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function recordGameProgress(gameId: GameId, increment = 1): void {
  try {
    const map = loadActivityMap();
    const current = typeof map[gameId] === 'number' ? map[gameId]! : 0;
    map[gameId] = current + increment;
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore localStorage quota/privacy errors
  }
}

function readStarsRecord(key: string): { completedLevels: number; totalStars: number } {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { completedLevels: 0, totalStars: 0 };
    const parsed = JSON.parse(raw) as Record<string, number>;
    const values = Object.values(parsed).filter((v) => typeof v === 'number' && v > 0);
    return {
      completedLevels: values.length,
      totalStars: values.reduce((sum, v) => sum + v, 0)
    };
  } catch {
    return { completedLevels: 0, totalStars: 0 };
  }
}

function readCompletedArray(key: string): number {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

function toDisplayStars(ratio: number): number {
  if (ratio <= 0) return 0;
  if (ratio >= 0.8) return 3;
  if (ratio >= 0.4) return 2;
  return 1;
}

export function getGameCardProgress(gameId: GameId): GameCardProgress {
  const activity = loadActivityMap();
  const count = activity[gameId] ?? 0;

  switch (gameId) {
    case 'animal-memory': {
      const total = MEMORY_LEVELS.length;
      const { completedLevels, totalStars } = readStarsRecord('tinytots_memory_stars');
      const percent = Math.min(100, Math.round((completedLevels / total) * 100));
      return {
        completed: completedLevels,
        total,
        percent,
        stars: toDisplayStars(completedLevels / total),
        label: completedLevels > 0 ? `${completedLevels}/${total} · ${totalStars}★` : `0/${total} levels`
      };
    }

    case 'hungry-monster': {
      const total = MONSTER_LEVELS.length;
      const { completedLevels, totalStars } = readStarsRecord('tinytots_monster_stars');
      const percent = Math.min(100, Math.round((completedLevels / total) * 100));
      return {
        completed: completedLevels,
        total,
        percent,
        stars: toDisplayStars(completedLevels / total),
        label: completedLevels > 0 ? `${completedLevels}/${total} · ${totalStars}★` : `0/${total} levels`
      };
    }

    case 'bunny-maze': {
      const total = MAZE_LEVELS.length;
      const completed = Math.min(total, readCompletedArray('tinytots_bunny_maze_completed'));
      const percent = Math.min(100, Math.round((completed / total) * 100));
      return {
        completed,
        total,
        percent,
        stars: toDisplayStars(completed / total),
        label: `${completed}/${total} mazes`
      };
    }

    case 'animal-detective': {
      const goal = 5;
      let gardens = count;
      try {
        const raw = localStorage.getItem('tinytots_animal_detective_completed');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed === 'number' && parsed >= 0) {
            gardens = parsed;
          }
        }
      } catch {
        // Ignore storage errors
      }
      const percent = Math.min(100, Math.round((gardens / goal) * 100));
      return {
        completed: gardens,
        total: goal,
        percent,
        stars: toDisplayStars(gardens / goal),
        label: gardens > 0 ? `${gardens} ${gardens === 1 ? 'garden' : 'gardens'}` : 'Not started'
      };
    }

    case 'build-a-bridge': {
      const total = 8;
      const completed = Math.min(total, readCompletedArray('tinytots_build_bridge_completed'));
      const percent = Math.min(100, Math.round((completed / total) * 100));
      return {
        completed,
        total,
        percent,
        stars: toDisplayStars(completed / total),
        label: `${completed}/${total} bridges`
      };
    }

    case 'animal-word-hunt': {
      const total = ANIMAL_LEVELS.length;
      const completed = Math.min(total, count);
      const percent = Math.min(100, Math.round((completed / total) * 100));
      return {
        completed,
        total,
        percent,
        stars: toDisplayStars(count / total),
        label: count > 0 ? `${completed}/${total} hunts` : `0/${total} hunts`
      };
    }

    case 'letties': {
      const goal = 10;
      const percent = Math.min(100, Math.round((count / goal) * 100));
      return {
        completed: count,
        total: goal,
        percent,
        stars: toDisplayStars(count / goal),
        label: count > 0 ? `${count} ${count === 1 ? 'word' : 'words'}` : 'Not started'
      };
    }

    case 'shape-train': {
      const goal = 5;
      const percent = Math.min(100, Math.round((count / goal) * 100));
      return {
        completed: count,
        total: goal,
        percent,
        stars: toDisplayStars(count / goal),
        label: count > 0 ? `${count} ${count === 1 ? 'train' : 'trains'}` : 'Not started'
      };
    }

    case 'bubble-pop': {
      const goal = 5;
      const percent = Math.min(100, Math.round((count / goal) * 100));
      return {
        completed: count,
        total: goal,
        percent,
        stars: toDisplayStars(count / goal),
        label: count > 0 ? `${count} ${count === 1 ? 'stage' : 'stages'}` : 'Not started'
      };
    }

    case 'storybook': {
      const goal = 1;
      const percent = count > 0 ? 100 : 0;
      return {
        completed: count,
        total: goal,
        percent,
        stars: count > 0 ? 3 : 0,
        label: count > 0 ? `Read ${count}×` : 'Ready to read'
      };
    }

    case 'guess-my-animal': {
      const goal = 5;
      const percent = Math.min(100, Math.round((count / goal) * 100));
      return {
        completed: count,
        total: goal,
        percent,
        stars: toDisplayStars(count / goal),
        label: count > 0 ? `${count} ${count === 1 ? 'round' : 'rounds'}` : '2-player'
      };
    }

    case 'whats-missing': {
      const goal = 5;
      let rounds = count;
      try {
        const raw = localStorage.getItem('tinytots_whats_missing_rounds');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed === 'number' && parsed >= 0) {
            rounds = parsed;
          }
        }
      } catch {
        // Ignore storage errors
      }
      const percent = Math.min(100, Math.round((rounds / goal) * 100));
      return {
        completed: rounds,
        total: goal,
        percent,
        stars: toDisplayStars(rounds / goal),
        label: rounds > 0 ? `${rounds} ${rounds === 1 ? 'round' : 'rounds'}` : '2-player'
      };
    }

    default:
      return {
        completed: 0,
        total: 1,
        percent: 0,
        stars: 0,
        label: 'Not started'
      };
  }
}
