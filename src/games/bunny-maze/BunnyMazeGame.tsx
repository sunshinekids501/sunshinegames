import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Home,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX
} from 'lucide-react';
import { UserStats } from '../../types/game';
import { speak, stopSpeech } from '../../utils/speech';
import { GridPosition, MAZE_LEVELS, MazeLevel } from './mazeLevels';
import { bunnyAudio } from './bunnyAudio';
import { BunnyCharacterSvg, CarrotGoalSvg } from './bunnyGraphics';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';

interface BunnyMazeGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
}

type Direction = 'up' | 'down' | 'left' | 'right';

const COMPLETED_STORAGE_KEY = 'tinytots_bunny_maze_completed';

function loadCompletedLevels(): number[] {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === 'number')
      : [];
  } catch {
    return [];
  }
}

export const BunnyMazeGame: React.FC<BunnyMazeGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [completedLevels, setCompletedLevels] = useState<number[]>(loadCompletedLevels);
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(() => {
    const completed = loadCompletedLevels();
    const firstUnfinished = MAZE_LEVELS.findIndex(lvl => !completed.includes(lvl.id));
    return firstUnfinished === -1 ? 0 : firstUnfinished;
  });

  const currentLevel: MazeLevel = MAZE_LEVELS[currentLevelIndex] || MAZE_LEVELS[0];

  const [bunnyPos, setBunnyPos] = useState<GridPosition>(currentLevel.start);
  const [visitedKeys, setVisitedKeys] = useState<string[]>([
    `${currentLevel.start.row}-${currentLevel.start.col}`
  ]);
  const [isHopping, setIsHopping] = useState<boolean>(false);
  const [bumpDir, setBumpDir] = useState<Direction | null>(null);
  const [isLevelComplete, setIsLevelComplete] = useState<boolean>(false);

  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  const statsRef = useRef<UserStats>(stats);
  statsRef.current = stats;

  const hopTimeoutRef = useRef<number | null>(null);
  const bumpTimeoutRef = useRef<number | null>(null);
  const introSpokenRef = useRef<boolean>(false);

  // Persist completed levels to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedLevels));
    } catch {
      // Ignore storage quota issues
    }
  }, [completedLevels]);

  // Speak short game introduction once on entry
  useEffect(() => {
    if (!introSpokenRef.current) {
      introSpokenRef.current = true;
      speak('Help the bunny find its carrot!', {
        enabled: soundEnabledRef.current
      });
    }
    return () => {
      stopSpeech();
      if (hopTimeoutRef.current) window.clearTimeout(hopTimeoutRef.current);
      if (bumpTimeoutRef.current) window.clearTimeout(bumpTimeoutRef.current);
    };
  }, []);

  // Reset bunny whenever level changes
  const resetToLevel = useCallback((levelIdx: number, announceIntro = false) => {
    const lvl = MAZE_LEVELS[levelIdx] || MAZE_LEVELS[0];
    setCurrentLevelIndex(levelIdx);
    setBunnyPos(lvl.start);
    setVisitedKeys([`${lvl.start.row}-${lvl.start.col}`]);
    setIsLevelComplete(false);
    setBumpDir(null);
    setIsHopping(false);
    if (announceIntro) {
      speak('Help the bunny find its carrot!', {
        enabled: soundEnabledRef.current
      });
    }
  }, []);

  const handleRestartLevel = useCallback(() => {
    bunnyAudio.playHop(soundEnabledRef.current);
    setBunnyPos(currentLevel.start);
    setVisitedKeys([`${currentLevel.start.row}-${currentLevel.start.col}`]);
    setIsLevelComplete(false);
    setBumpDir(null);
    setIsHopping(false);
  }, [currentLevel]);

  const handleCompleteLevel = useCallback(
    (level: MazeLevel) => {
      setIsLevelComplete(true);
      bunnyAudio.playSuccessChime(soundEnabledRef.current);

      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.6 }
      });

      speak('Yay! You found the carrot!', {
        enabled: soundEnabledRef.current
      });

      setCompletedLevels(prev => {
        if (prev.includes(level.id)) return prev;
        // Award gentle arcade points the first time a level is completed
        onUpdateStats({
          score: statsRef.current.score + 15,
          wordsCompleted: statsRef.current.wordsCompleted + 1
        });
        return [...prev, level.id];
      });
    },
    [onUpdateStats]
  );

  const attemptMove = useCallback(
    (direction: Direction) => {
      if (isLevelComplete) return;

      const delta: Record<Direction, { dr: number; dc: number }> = {
        up: { dr: -1, dc: 0 },
        down: { dr: 1, dc: 0 },
        left: { dr: 0, dc: -1 },
        right: { dr: 0, dc: 1 }
      };

      const { dr, dc } = delta[direction];
      const nextRow = bunnyPos.row + dr;
      const nextCol = bunnyPos.col + dc;

      const { size, grid, goal } = currentLevel;

      // Bounds & wall collision detection
      const outOfBounds =
        nextRow < 0 || nextRow >= size || nextCol < 0 || nextCol >= size;
      const hitWall = outOfBounds || grid[nextRow][nextCol] === 1;

      if (hitWall) {
        bunnyAudio.playWallBump(soundEnabledRef.current);
        setBumpDir(direction);
        if (bumpTimeoutRef.current) window.clearTimeout(bumpTimeoutRef.current);
        bumpTimeoutRef.current = window.setTimeout(() => {
          setBumpDir(null);
        }, 160);
        return;
      }

      // Valid walkable move
      bunnyAudio.playHop(soundEnabledRef.current);
      setBunnyPos({ row: nextRow, col: nextCol });
      const posKey = `${nextRow}-${nextCol}`;
      setVisitedKeys(prev => (prev.includes(posKey) ? prev : [...prev, posKey]));

      setIsHopping(true);
      if (hopTimeoutRef.current) window.clearTimeout(hopTimeoutRef.current);
      hopTimeoutRef.current = window.setTimeout(() => {
        setIsHopping(false);
      }, 150);

      if (nextRow === goal.row && nextCol === goal.col) {
        // Small delay so the bunny lands smoothly on the carrot tile before celebration
        window.setTimeout(() => {
          handleCompleteLevel(currentLevel);
        }, 160);
      }
    },
    [bunnyPos, currentLevel, handleCompleteLevel, isLevelComplete]
  );

  // Keyboard arrow keys (+ WASD convenience)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight'
      ) {
        e.preventDefault();
      }

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        attemptMove('up');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        attemptMove('down');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        attemptMove('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        attemptMove('right');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [attemptMove]);

  // Allow tapping an adjacent open tile directly on touch/mouse
  const handleTileTap = (row: number, col: number) => {
    if (isLevelComplete) return;
    const dr = row - bunnyPos.row;
    const dc = col - bunnyPos.col;
    if (dr === -1 && dc === 0) attemptMove('up');
    else if (dr === 1 && dc === 0) attemptMove('down');
    else if (dr === 0 && dc === -1) attemptMove('left');
    else if (dr === 0 && dc === 1) attemptMove('right');
  };

  const handleNextLevel = () => {
    stopSpeech();
    if (currentLevelIndex < MAZE_LEVELS.length - 1) {
      resetToLevel(currentLevelIndex + 1, false);
      bunnyAudio.playHop(stats.soundEnabled);
    } else {
      resetToLevel(0, true);
      bunnyAudio.playHop(stats.soundEnabled);
    }
  };

  const handleBackHome = () => {
    stopSpeech();
    onBackToHub();
  };

  // Gentle bump transform offset when tapping against a wall
  const bumpOffset =
    bumpDir === 'up'
      ? 'translateY(-4px)'
      : bumpDir === 'down'
      ? 'translateY(4px)'
      : bumpDir === 'left'
      ? 'translateX(-4px)'
      : bumpDir === 'right'
      ? 'translateX(4px)'
      : 'translate(0, 0)';

  const isLastLevel = currentLevelIndex === MAZE_LEVELS.length - 1;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 pb-8">
      {/* Compact Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-2.5 sm:py-3 rounded-3xl border-2 border-emerald-200 shadow-sm">
        <button
          type="button"
          onClick={handleBackHome}
          className="min-h-[44px] flex items-center gap-1.5 px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label="Back to Games"
        >
          <Home className="w-4 h-4" />
          <span>Games</span>
        </button>

        <div className="flex items-center gap-1.5 min-w-0 order-3 sm:order-2 w-full sm:w-auto justify-center">
          <span className="text-xl sm:text-2xl shrink-0" aria-hidden="true">🐰</span>
          <h1 className="font-heading font-bold text-base sm:text-xl text-emerald-950 whitespace-nowrap">
            Bunny Maze
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          <button
            type="button"
            onClick={() => speak('Help the bunny find its carrot!', { enabled: stats.soundEnabled })}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-sky-100 hover:bg-sky-200 text-sky-800 rounded-2xl transition-colors cursor-pointer"
            title="Hear Instruction"
            aria-label="Hear Instruction"
          >
            <Volume2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className={`min-h-[44px] min-w-[44px] px-2.5 sm:px-3 rounded-2xl font-heading font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              stats.soundEnabled
                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-500'
            }`}
            title={stats.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
            aria-label={stats.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
          >
            {stats.soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span className="hidden sm:inline">Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span className="hidden sm:inline">Muted</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleRestartLevel}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 bg-orange-100 hover:bg-orange-200 text-orange-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Restart Level"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Restart</span>
          </button>

          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Level Selector Strip (1–8 with Saved Progress) */}
      <div className="bg-white/90 rounded-3xl px-4 py-3 border-2 border-emerald-200 shadow-sm mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left">
          <p className="font-heading font-bold text-base text-emerald-950">
            Level {currentLevel.id}: {currentLevel.title}
          </p>
          <p className="text-xs font-semibold text-emerald-700">
            {currentLevel.difficultyLabel} · Help the bunny find its carrot!
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {MAZE_LEVELS.map((lvl, idx) => {
            const isActive = idx === currentLevelIndex;
            const isDone = completedLevels.includes(lvl.id);
            return (
              <button
                key={lvl.id}
                onClick={() => {
                  stopSpeech();
                  resetToLevel(idx, false);
                }}
                className={`w-9 h-9 rounded-xl font-heading font-bold text-sm transition-all cursor-pointer flex items-center justify-center relative border-2 ${
                  isActive
                    ? 'bg-emerald-500 text-white border-emerald-700 scale-105 shadow-md'
                    : isDone
                    ? 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
                aria-label={`Level ${lvl.id}${isDone ? ' completed' : ''}`}
                title={`Level ${lvl.id}: ${lvl.title}`}
              >
                <span>{lvl.id}</span>
                {isDone && !isActive && (
                  <Check className="w-3 h-3 text-emerald-600 absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-xs" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Play Stage: Maze Focus + Large Directional Controls */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`Level ${currentLevel.id}/${MAZE_LEVELS.length}`}
        backgroundClass="bg-emerald-50"
        overlayBar={false}
      >
        <div
          className={`bg-white shadow-lg border-emerald-200 flex flex-col lg:flex-row items-center justify-center relative ${
            isFullscreen
              ? 'flex-1 min-h-0 rounded-2xl border-2 p-3 sm:p-5 gap-3 sm:gap-6 overflow-y-auto'
              : 'rounded-3xl p-4 sm:p-6 border-4 gap-6 lg:gap-8 overflow-hidden'
          }`}
        >
          {/* Maze Board Container */}
          <div
            className={`w-full aspect-square bg-emerald-800 p-2 sm:p-3 rounded-3xl shadow-inner border-4 border-emerald-700 relative select-none ${
              isFullscreen ? 'max-w-[min(360px,46dvh)] lg:max-w-[min(460px,78dvh)]' : 'max-w-[420px]'
            }`}
          >
          {/* Tile Grid */}
          <div
            className="w-full h-full grid gap-1 relative"
            style={{
              gridTemplateColumns: `repeat(${currentLevel.size}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${currentLevel.size}, minmax(0, 1fr))`
            }}
          >
            {currentLevel.grid.map((rowArr, r) =>
              rowArr.map((cell, c) => {
                const isWall = cell === 1;
                const isGoal = r === currentLevel.goal.row && c === currentLevel.goal.col;
                const isVisited = visitedKeys.includes(`${r}-${c}`);
                const isBunnyHere = r === bunnyPos.row && c === bunnyPos.col;

                return (
                  <div
                    key={`${r}-${c}`}
                    onClick={() => !isWall && handleTileTap(r, c)}
                    className={`rounded-xl sm:rounded-2xl relative flex items-center justify-center transition-colors ${
                      isWall
                        ? 'bg-emerald-600 border-b-4 border-emerald-900/40 shadow-inner'
                        : isGoal
                        ? 'bg-amber-100 border-2 border-amber-300 cursor-pointer'
                        : 'bg-amber-50 hover:bg-amber-100/80 border border-amber-200/70 cursor-pointer'
                    }`}
                  >
                    {/* Hedge Leaf Texture on Wall Tiles */}
                    {isWall && (
                      <div className="w-3/5 h-3/5 rounded-full bg-emerald-500/40 border border-emerald-400/30" />
                    )}

                    {/* Subtle Footprint Breadcrumb on Visited Path Tiles */}
                    {!isWall && !isGoal && !isBunnyHere && isVisited && (
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-300/70" />
                    )}

                    {/* Distinct Animated Carrot Goal */}
                    {isGoal && (
                      <div className="w-4/5 h-4/5 animate-bounce-gentle pointer-events-none">
                        <CarrotGoalSvg className="w-full h-full" />
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {/* Smooth CSS-animated Bunny Overlay */}
            <div
              className="absolute top-0 left-0 pointer-events-none transition-transform duration-150 ease-out z-10 flex items-center justify-center p-1"
              style={{
                width: `calc((100% - ${(currentLevel.size - 1) * 4}px) / ${currentLevel.size})`,
                height: `calc((100% - ${(currentLevel.size - 1) * 4}px) / ${currentLevel.size})`,
                transform: `translate3d(calc(${bunnyPos.col} * (100% + 4px)), calc(${bunnyPos.row} * (100% + 4px)), 0)`
              }}
            >
              <div
                className={`w-full h-full transition-transform duration-150 ${
                  isHopping ? 'scale-110 -translate-y-1.5' : 'scale-100'
                }`}
                style={{ transform: bumpDir ? bumpOffset : undefined }}
              >
                <BunnyCharacterSvg
                  className="w-full h-full drop-shadow-sm"
                  happy={isLevelComplete}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Large Touch-Friendly Directional Pad */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <p className="font-heading font-bold text-sm text-slate-600">
            Tap arrows or use keyboard!
          </p>

          <div className={`grid grid-cols-3 bg-amber-50/90 rounded-3xl border-2 border-amber-200 shadow-sm ${isFullscreen ? 'gap-2 p-3' : 'gap-2.5 sm:gap-3 p-4'}`}>
            {/* Top Row: Up */}
            <div />
            <button
              type="button"
              onClick={() => attemptMove('up')}
              disabled={isLevelComplete}
              className={`${isFullscreen ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 sm:w-18 sm:h-18'} bg-amber-400 hover:bg-amber-500 active:translate-y-0.5 text-amber-950 rounded-2xl shadow-md border-b-4 border-amber-600 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50`}
              aria-label="Move Up"
            >
              <ArrowUp className="w-8 h-8 stroke-[3]" />
            </button>
            <div />

            {/* Middle Row: Left, Center Bunny Icon, Right */}
            <button
              type="button"
              onClick={() => attemptMove('left')}
              disabled={isLevelComplete}
              className={`${isFullscreen ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 sm:w-18 sm:h-18'} bg-sky-400 hover:bg-sky-500 active:translate-y-0.5 text-white rounded-2xl shadow-md border-b-4 border-sky-600 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50`}
              aria-label="Move Left"
            >
              <ArrowLeft className="w-8 h-8 stroke-[3]" />
            </button>

            <div className={`${isFullscreen ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 sm:w-18 sm:h-18'} bg-white rounded-2xl border-2 border-amber-200 flex items-center justify-center text-2xl select-none`}>
              🥕
            </div>

            <button
              type="button"
              onClick={() => attemptMove('right')}
              disabled={isLevelComplete}
              className={`${isFullscreen ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 sm:w-18 sm:h-18'} bg-emerald-400 hover:bg-emerald-500 active:translate-y-0.5 text-white rounded-2xl shadow-md border-b-4 border-emerald-600 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50`}
              aria-label="Move Right"
            >
              <ArrowRight className="w-8 h-8 stroke-[3]" />
            </button>

            {/* Bottom Row: Down */}
            <div />
            <button
              type="button"
              onClick={() => attemptMove('down')}
              disabled={isLevelComplete}
              className={`${isFullscreen ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 sm:w-18 sm:h-18'} bg-orange-400 hover:bg-orange-500 active:translate-y-0.5 text-white rounded-2xl shadow-md border-b-4 border-orange-600 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50`}
              aria-label="Move Down"
            >
              <ArrowDown className="w-8 h-8 stroke-[3]" />
            </button>
            <div />
          </div>

          <p className="text-xs font-semibold text-slate-400 text-center">
            {completedLevels.length} of {MAZE_LEVELS.length} Mazes Completed
          </p>
        </div>

        {/* Cheerful Level Complete Celebration Overlay */}
        {isLevelComplete && (
          <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-300 text-center animate-bounce-gentle">
              <div className="flex justify-center items-center gap-2 mb-3">
                <Star className="w-8 h-8 fill-yellow-400 text-yellow-500" />
                <div className="w-24 h-24">
                  <BunnyCharacterSvg className="w-full h-full" happy />
                </div>
                <div className="w-16 h-16">
                  <CarrotGoalSvg className="w-full h-full" />
                </div>
                <Star className="w-8 h-8 fill-yellow-400 text-yellow-500" />
              </div>

              <h2 className="text-3xl font-heading font-bold text-emerald-800 mb-2">
                Yay! You found the carrot!
              </h2>
              <p className="text-slate-600 font-medium text-sm sm:text-base mb-6">
                {isLastLevel
                  ? 'Hooray! You finished all 8 Bunny Maze adventures!'
                  : `Great job completing Level ${currentLevel.id}: ${currentLevel.title}!`}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleNextLevel}
                  className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-2xl font-heading font-bold text-lg shadow-lg border-b-4 border-teal-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLastLevel ? (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Play From Level 1</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-white" />
                      <span>Next Level</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleRestartLevel}
                  className="w-full sm:w-auto px-6 py-3.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-base border-2 border-amber-300 transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </GameFullscreenContainer>
    </div>
  );
};
