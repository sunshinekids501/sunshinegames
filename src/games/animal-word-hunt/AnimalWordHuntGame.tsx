import React, { useState, useEffect, useRef } from 'react';
import { UserStats, Sticker } from '../../types/game';
import { ANIMAL_DICTIONARY, createRandomizedLevels, generatePuzzle, GeneratedPuzzle, LevelConfig } from './animalData';
import { ArrowLeft, Star, Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AnimalWordHuntGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

const NEW_STICKERS: Sticker[] = [
  { id: 'st_lion', name: 'Brave Lion', emoji: '🦁', bgColor: 'bg-amber-100' },
  { id: 'st_monkey', name: 'Cheeky Monkey', emoji: '🐵', bgColor: 'bg-orange-100' },
  { id: 'st_zebra', name: 'Zippy Zebra', emoji: '🦓', bgColor: 'bg-slate-100' },
  { id: 'st_elephant', name: 'Ellie Elephant', emoji: '🐘', bgColor: 'bg-blue-100' },
  { id: 'st_frog', name: 'Freddy Frog', emoji: '🐸', bgColor: 'bg-emerald-100' },
  { id: 'st_duck', name: 'Daffy Duck', emoji: '🦆', bgColor: 'bg-yellow-100' }
];

export const AnimalWordHuntGame: React.FC<AnimalWordHuntGameProps> = ({
  stats,
  onUpdateStats,
  onBackToHub,
  onOpenStickers,
}) => {
  const [levels] = useState<LevelConfig[]>(() => createRandomizedLevels());
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<'easy' | 'hard'>('easy');
  const level = levels[currentLevelIndex];
  
  const [puzzle, setPuzzle] = useState<GeneratedPuzzle>(() => generatePuzzle(level));
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<{ row: number; col: number }[]>([]);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isLevelComplete, setIsLevelComplete] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('Find the hidden animals in the letter grid!');

  const gridRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);
  const selectedCellsRef = useRef<{ row: number; col: number }[]>([]);

  // Ensure scroll is at the very top when mounting or changing levels
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentLevelIndex]);

  // Keep refs in sync for touch event listeners
  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  useEffect(() => {
    selectedCellsRef.current = selectedCells;
  }, [selectedCells]);

  // Reset puzzle when level or difficulty changes
  useEffect(() => {
    setPuzzle(generatePuzzle(level));
    setFoundWords([]);
    setSelectedCells([]);
    selectedCellsRef.current = [];
    setIsLevelComplete(false);
    setFeedbackMessage(
      difficulty === 'easy'
        ? `Easy Mode: Find ${level.words.length} animals listed on the left!`
        : `Hard Mode: Find ${level.words.length} hidden animals by letter counts!`
    );
  }, [currentLevelIndex, difficulty, level]);

  // Audio speech pronunciation helper
  const speakText = (text: string) => {
    if (!stats.soundEnabled) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.2;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Handle cell selection start
  const handleCellDown = (row: number, col: number) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    const initial = [{ row, col }];
    setSelectedCells(initial);
    selectedCellsRef.current = initial;
    playChime(300);
  };

  // Handle cell hover/enter during drag (Strictly rows & columns)
  const handleCellEnter = (row: number, col: number) => {
    if (!isDraggingRef.current) return;
    const current = selectedCellsRef.current;
    const existsIndex = current.findIndex(c => c.row === row && c.col === col);
    if (existsIndex >= 0) {
      const trimmed = current.slice(0, existsIndex + 1);
      setSelectedCells(trimmed);
      selectedCellsRef.current = trimmed;
      return;
    }

    const last = current[current.length - 1];
    if (last) {
      const rowDiff = Math.abs(last.row - row);
      const colDiff = Math.abs(last.col - col);
      // Strictly straight horizontal or vertical steps (no diagonals)
      const isStraightAdjacent = (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
      if (isStraightAdjacent) {
        const next = [...current, { row, col }];
        setSelectedCells(next);
        selectedCellsRef.current = next;
        playChime(450);
      }
    }
  };

  // Handle drag end / release
  const handleDragEnd = () => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    isDraggingRef.current = false;

    const cells = selectedCellsRef.current;
    if (cells.length === 0) return;

    const formedWord = cells.map(c => puzzle.grid[c.row][c.col]).join('');
    const reverseWord = cells.slice().reverse().map(c => puzzle.grid[c.row][c.col]).join('');

    let matchedWord: string | null = null;
    if (level.words.includes(formedWord) && !foundWords.includes(formedWord)) {
      matchedWord = formedWord;
    } else if (level.words.includes(reverseWord) && !foundWords.includes(reverseWord)) {
      matchedWord = reverseWord;
    }

    if (matchedWord) {
      const updatedFound = [...foundWords, matchedWord];
      setFoundWords(updatedFound);
      setSelectedCells([]);
      selectedCellsRef.current = [];
      
      const animalInfo = ANIMAL_DICTIONARY[matchedWord];
      setFeedbackMessage(`Yay! You found ${matchedWord}! ${animalInfo?.emoji || '🌟'}`);
      speakText(`${matchedWord}! ${animalInfo?.sound || 'Great job!'}`);
      playSuccessChime();

      if (updatedFound.length === level.words.length) {
        setIsLevelComplete(true);
        triggerVictoryCelebration();
      }
    } else {
      setSelectedCells([]);
      selectedCellsRef.current = [];
      playChime(150);
    }
  };

  // Native non-passive touch listeners on the letter grid container
  // This explicitly cancels Safari iOS panning and rubber-banding during letter tracing
  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      if (!touch) return;
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      const cellEl = target?.closest('[data-row][data-col]');
      if (cellEl) {
        const r = parseInt(cellEl.getAttribute('data-row')!, 10);
        const c = parseInt(cellEl.getAttribute('data-col')!, 10);
        handleCellDown(r, c);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      if (!touch) return;
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      const cellEl = target?.closest('[data-row][data-col]');
      if (cellEl) {
        const r = parseInt(cellEl.getAttribute('data-row')!, 10);
        const c = parseInt(cellEl.getAttribute('data-col')!, 10);
        handleCellEnter(r, c);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      handleDragEnd();
    };

    gridEl.addEventListener('touchstart', onTouchStart, { passive: false });
    gridEl.addEventListener('touchmove', onTouchMove, { passive: false });
    gridEl.addEventListener('touchend', onTouchEnd, { passive: false });
    gridEl.addEventListener('touchcancel', onTouchEnd, { passive: false });

    return () => {
      gridEl.removeEventListener('touchstart', onTouchStart);
      gridEl.removeEventListener('touchmove', onTouchMove);
      gridEl.removeEventListener('touchend', onTouchEnd);
      gridEl.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [puzzle, level, foundWords]);

  const playChime = (freq: number) => {
    if (!stats.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  };

  const playSuccessChime = () => {
    if (!stats.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.2);
      });
    } catch (e) {}
  };

  const triggerVictoryCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    const randomSticker = NEW_STICKERS[Math.floor(Math.random() * NEW_STICKERS.length)];
    const newEarned = stats.earnedStickers.includes(randomSticker.id)
      ? stats.earnedStickers
      : [...stats.earnedStickers, randomSticker.id];

    onUpdateStats({
      score: stats.score + (difficulty === 'hard' ? 75 : 50),
      wordsCompleted: stats.wordsCompleted + level.words.length,
      earnedStickers: newEarned
    });
  };

  const isCellInFoundWord = (row: number, col: number) => {
    for (const word of foundWords) {
      const placed = puzzle.placedWords.find(p => p.word === word);
      if (placed && placed.path.some(p => p.row === row && p.col === col)) {
        return true;
      }
    }
    return false;
  };

  const isCellSelected = (row: number, col: number) => {
    return selectedCells.some(c => c.row === row && c.col === col);
  };

  return (
    <div
      className="w-full max-w-4xl mx-auto px-3 sm:px-4 py-3 sm:py-6 select-none overflow-x-hidden"
      onMouseUp={handleDragEnd}
    >
      {/* Top Navigation / Header */}
      <div className="bg-white p-3 sm:p-4 rounded-3xl shadow-sm border-2 border-amber-200 mb-4 sm:mb-6 w-full max-w-full">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={onBackToHub}
            className="px-3 sm:px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Arcade</span>
          </button>

          <div className="text-center px-1 min-w-0">
            <span className="text-[10px] sm:text-xs font-bold text-amber-600 uppercase tracking-wider block">
              Level {currentLevelIndex + 1} of {levels.length}
            </span>
            <h1 className="text-base sm:text-xl font-heading font-bold text-slate-800 truncate">
              {level.title}
            </h1>
          </div>

          <button
            onClick={onOpenStickers}
            className="px-3 sm:px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-2xl font-heading font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer shrink-0"
          >
            <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-500 text-yellow-600" />
            <span className="hidden xs:inline">Stickers</span>
            <span>({stats.earnedStickers.length})</span>
          </button>
        </div>

        {/* Difficulty switcher */}
        <div className="flex items-center justify-center pt-2.5 border-t border-amber-100 mt-2.5">
          <div className="flex items-center gap-1 bg-amber-100/80 p-1 rounded-2xl border border-amber-200">
            <button
              onClick={() => setDifficulty('easy')}
              className={`px-3 sm:px-4 py-1 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                difficulty === 'easy' ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              Easy Mode 🐣
            </button>
            <button
              onClick={() => setDifficulty('hard')}
              className={`px-3 sm:px-4 py-1 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                difficulty === 'hard' ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              Hard Mode 🦁
            </button>
          </div>
        </div>
      </div>

      {/* Feedback Banner */}
      <div className="bg-gradient-to-r from-amber-300 to-yellow-300 rounded-2xl p-2.5 sm:p-3.5 text-center font-heading font-bold text-amber-900 shadow-sm mb-4 sm:mb-6 text-sm sm:text-base flex items-center justify-center gap-2 sm:gap-3 w-full">
        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 animate-spin shrink-0" />
        <span className="truncate">{feedbackMessage}</span>
      </div>

      {/* Main Game Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-start w-full">
        {/* Left: Clues Area (Compact 2x2 grid on mobile for instant viewport visibility) */}
        <div className="bg-white p-3.5 sm:p-5 rounded-3xl shadow-sm border-2 border-amber-200 md:col-span-1 w-full">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-heading font-bold text-slate-800 text-sm sm:text-base flex items-center gap-1.5">
              <span>🐾 {difficulty === 'easy' ? 'Animal Words' : 'Hidden Animals'}</span>
            </h3>
            <span className="text-[11px] sm:text-xs bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full font-bold">
              {foundWords.length} / {level.words.length} Found
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-2 sm:gap-2.5">
            {level.words.map((targetWord, idx) => {
              const isFound = foundWords.includes(targetWord);
              const animalInfo = ANIMAL_DICTIONARY[targetWord];
              const displayName = difficulty === 'easy' || isFound ? targetWord : `${targetWord.length} Letters`;
              const displayEmoji = difficulty === 'easy' || isFound ? (animalInfo?.emoji || '🐶') : '❓';

              return (
                <div
                  key={idx}
                  onClick={() => isFound && speakText(targetWord)}
                  className={`p-2 sm:p-2.5 rounded-2xl border-2 transition-all flex items-center justify-between min-w-0 ${
                    isFound
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-pointer shadow-xs'
                      : difficulty === 'easy'
                      ? 'bg-amber-50/70 border-amber-200 text-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xl sm:text-2xl shrink-0">{displayEmoji}</span>
                    <div className="min-w-0">
                      <h4 className="font-heading font-bold text-xs sm:text-sm truncate">{displayName}</h4>
                      <p className="text-[10px] sm:text-xs font-medium text-slate-400 truncate">
                        {isFound ? (animalInfo?.sound || 'Found!') : difficulty === 'easy' ? 'In grid' : 'Trace word'}
                      </p>
                    </div>
                  </div>
                  {isFound && <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 ml-1" />}
                </div>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
            <button
              onClick={() => {
                setPuzzle(generatePuzzle(level));
                setFoundWords([]);
                setSelectedCells([]);
                selectedCellsRef.current = [];
                setFeedbackMessage(
                  difficulty === 'easy'
                    ? `Grid shuffled! Find ${level.words.length} animals listed on the left!`
                    : `Grid shuffled! Find ${level.words.length} hidden animals!`
                );
              }}
              className="font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer py-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Shuffle Grid</span>
            </button>
            <span className="text-slate-400 font-medium">Rows & Columns</span>
          </div>
        </div>

        {/* Center / Right: Letter Grid */}
        <div className="bg-white p-3 sm:p-5 md:p-6 rounded-3xl shadow-sm border-2 border-amber-200 md:col-span-2 flex flex-col items-center justify-center w-full overflow-hidden">
          <div
            ref={gridRef}
            className={`w-full max-w-[340px] sm:max-w-[400px] md:max-w-[460px] aspect-square mx-auto grid select-none touch-none touch-game-grid ${
              level.gridSize >= 7 ? 'gap-1.5 sm:gap-2' : level.gridSize === 6 ? 'gap-2 sm:gap-2.5' : 'gap-2 sm:gap-3'
            }`}
            style={{
              gridTemplateColumns: `repeat(${level.gridSize}, minmax(0, 1fr))`
            }}
          >
            {puzzle.grid.map((rowArr, rowIdx) =>
              rowArr.map((char, colIdx) => {
                const selected = isCellSelected(rowIdx, colIdx);
                const found = isCellInFoundWord(rowIdx, colIdx);

                return (
                  <div
                    key={`${rowIdx}-${colIdx}`}
                    onMouseDown={() => handleCellDown(rowIdx, colIdx)}
                    onMouseEnter={() => handleCellEnter(rowIdx, colIdx)}
                    data-row={rowIdx}
                    data-col={colIdx}
                    className={`w-full h-full aspect-square rounded-xl sm:rounded-2xl flex items-center justify-center font-heading font-bold select-none cursor-pointer border-2 transition-all ${
                      level.gridSize >= 7
                        ? 'text-base sm:text-xl md:text-2xl'
                        : level.gridSize === 6
                        ? 'text-lg sm:text-2xl md:text-3xl'
                        : 'text-xl sm:text-3xl md:text-4xl'
                    } ${
                      found
                        ? 'bg-emerald-400 text-white border-emerald-600 shadow-inner'
                        : selected
                        ? 'bg-amber-400 text-white border-amber-600 shadow-md ring-2 sm:ring-4 ring-amber-300'
                        : 'bg-amber-50 text-slate-800 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    {char}
                  </div>
                );
              })
            )}
          </div>

          {/* Current Selection Preview */}
          <div className="mt-4 sm:mt-5 min-h-[40px] flex items-center justify-center w-full px-2">
            <span className="text-sm sm:text-base md:text-lg font-heading font-bold tracking-wider text-amber-800 bg-amber-50 px-4 sm:px-6 py-1.5 rounded-2xl border border-amber-200 max-w-full truncate text-center shadow-xs">
              {selectedCells.map(c => puzzle.grid[c.row][c.col]).join('') || 'Drag across letters to spell'}
            </span>
          </div>
        </div>
      </div>

      {/* Level Complete Modal */}
      {isLevelComplete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl border-4 border-amber-300 animate-bounce-gentle">
            <div className="text-5xl sm:text-6xl mb-4">🎉🦁⭐</div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-800 mb-2">Level Complete!</h2>
            <p className="text-slate-600 text-sm sm:text-base mb-6">
              Fantastic job finding all the hidden animals in {level.title}! You earned a brand new animal sticker!
            </p>

            <div className="flex gap-4 justify-center">
              {currentLevelIndex < levels.length - 1 ? (
                <button
                  onClick={() => setCurrentLevelIndex(prev => prev + 1)}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold shadow-lg transition-transform hover:scale-105 cursor-pointer border-b-4 border-amber-700 text-sm sm:text-base"
                >
                  Next Level 🚀
                </button>
              ) : (
                <button
                  onClick={onBackToHub}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-heading font-bold shadow-lg transition-transform hover:scale-105 cursor-pointer border-b-4 border-emerald-700 text-sm sm:text-base"
                >
                  Back to Hub 🏆
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
