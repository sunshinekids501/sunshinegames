import React, { useState, useEffect, useRef } from 'react';
import { UserStats, Sticker } from '../../types/game';
import { ANIMAL_LEVELS, ANIMAL_DICTIONARY, generatePuzzle, GeneratedPuzzle } from './animalData';
import { ArrowLeft, Star, Sparkles, RotateCcw, CheckCircle2, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { speak, stopSpeech } from '../../utils/speech';
import { getAudioContext } from '../../utils/audio';

interface AnimalWordHuntGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound?: () => void;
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
  onToggleSound,
  onBackToHub,
  onOpenStickers,
}) => {
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<'easy' | 'hard'>('easy');
  const level = ANIMAL_LEVELS[currentLevelIndex];
  
  const [puzzle, setPuzzle] = useState<GeneratedPuzzle>(() => generatePuzzle(level));
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<{ row: number; col: number }[]>([]);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isLevelComplete, setIsLevelComplete] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('Find the hidden animals in the letter grid!');

  const gridRef = useRef<HTMLDivElement>(null);
  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  // Shared kindergarten-teacher speech helper
  const speakText = (text: string) => {
    speak(text.toLowerCase(), { enabled: soundEnabledRef.current });
  };

  // Reset puzzle when level or difficulty changes
  useEffect(() => {
    setPuzzle(generatePuzzle(level));
    setFoundWords([]);
    setSelectedCells([]);
    setIsLevelComplete(false);
    const introMessage =
      difficulty === 'easy'
        ? `Easy Mode: Find ${level.words.length} animals listed on the left!`
        : `Hard Mode: Find ${level.words.length} hidden animals by letter counts!`;
    setFeedbackMessage(introMessage);
    speak(
      difficulty === 'easy'
        ? `Find ${level.words.length} animals in the letter grid!`
        : `Find ${level.words.length} hidden animals!`,
      { enabled: soundEnabledRef.current }
    );
  }, [currentLevelIndex, difficulty]);

  // Handle cell selection start
  const handleCellDown = (row: number, col: number) => {
    setIsDragging(true);
    setSelectedCells([{ row, col }]);
    playChime(300);
  };

  // Handle cell hover/enter during drag
  const handleCellEnter = (row: number, col: number) => {
    if (!isDragging) return;
    const existsIndex = selectedCells.findIndex(c => c.row === row && c.col === col);
    if (existsIndex >= 0) {
      setSelectedCells(selectedCells.slice(0, existsIndex + 1));
      return;
    }

    const last = selectedCells[selectedCells.length - 1];
    if (last) {
      const rowDiff = Math.abs(last.row - row);
      const colDiff = Math.abs(last.col - col);
      if (rowDiff <= 1 && colDiff <= 1 && !(rowDiff === 0 && colDiff === 0)) {
        setSelectedCells(prev => [...prev, { row, col }]);
        playChime(450);
      }
    }
  };

  // Handle drag end / release
  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (selectedCells.length === 0) return;

    const formedWord = selectedCells.map(c => puzzle.grid[c.row][c.col]).join('');
    const reverseWord = selectedCells.slice().reverse().map(c => puzzle.grid[c.row][c.col]).join('');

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
      
      const animalInfo = ANIMAL_DICTIONARY[matchedWord];
      setFeedbackMessage(`Yay! You found ${matchedWord}! ${animalInfo?.emoji || '🌟'}`);
      playSuccessChime();

      if (updatedFound.length === level.words.length) {
        setIsLevelComplete(true);
        triggerVictoryCelebration();
      } else {
        speakText(matchedWord);
      }
    } else {
      setSelectedCells([]);
      playChime(150);
    }
  };

  const playChime = (freq: number) => {
    if (!stats.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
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
      const ctx = getAudioContext();
      if (!ctx) return;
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
    speakText('Amazing! You found all the animals!');
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Ignore confetti errors
    }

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
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-4 select-none" onMouseUp={handleDragEnd} onTouchEnd={handleDragEnd}>
      {/* Top Navigation / Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 mb-4 sm:mb-6 bg-white p-3 sm:p-4 rounded-3xl shadow-sm border-2 border-amber-200">
        <button
          type="button"
          onClick={onBackToHub}
          className="min-h-[44px] px-3 sm:px-4 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Back to Hub</span>
          <span className="sm:hidden">Games</span>
        </button>

        <div className="text-center order-3 sm:order-2 w-full sm:w-auto">
          <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider block">Level {currentLevelIndex + 1} of {ANIMAL_LEVELS.length}</span>
          <h1 className="text-lg sm:text-2xl font-heading font-bold text-slate-800">{level.title}</h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3">
          {/* Difficulty Toggle */}
          <div className="flex items-center gap-1 bg-amber-100 p-1 rounded-2xl border border-amber-200">
            <button
              type="button"
              onClick={() => setDifficulty('easy')}
              className={`min-h-[36px] px-2.5 sm:px-3 text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                difficulty === 'easy' ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              Easy
            </button>
            <button
              type="button"
              onClick={() => setDifficulty('hard')}
              className={`min-h-[36px] px-2.5 sm:px-3 text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                difficulty === 'hard' ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              Hard
            </button>
          </div>

          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl transition-colors cursor-pointer shrink-0"
              title={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
              aria-label={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
            >
              {stats.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenStickers}
            className="min-h-[44px] px-3 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-2xl font-heading font-bold text-sm transition-colors flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
            aria-label={`Open Stickers (${stats.earnedStickers.length})`}
          >
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-600" />
            <span className="tabular-nums">{stats.earnedStickers.length}</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      <div className="bg-gradient-to-r from-amber-300 to-yellow-300 rounded-2xl px-4 py-3 text-center font-heading font-bold text-amber-900 shadow-sm mb-4 sm:mb-6 text-sm sm:text-lg flex items-center justify-center gap-2">
        <Sparkles className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
        <span>{feedbackMessage}</span>
      </div>

      {/* Main Game Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Left: Clues Area */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-md border-2 border-amber-200 md:col-span-1 order-2 md:order-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-heading font-bold text-slate-800 text-lg flex items-center gap-2">
              <span>🐾 {difficulty === 'easy' ? 'Animal List' : 'Hidden Words'}</span>
            </h3>
            <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-bold">
              {foundWords.length} / {level.words.length} Found
            </span>
          </div>

          <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.round((foundWords.length / level.words.length) * 100)}%` }}
            />
          </div>

          <div className="space-y-3">
            {level.words.map((targetWord, idx) => {
              const isFound = foundWords.includes(targetWord);
              const animalInfo = ANIMAL_DICTIONARY[targetWord];
              const displayName = difficulty === 'easy' || isFound ? targetWord : `${targetWord.length} Letters`;
              const displayEmoji = difficulty === 'easy' || isFound ? (animalInfo?.emoji || '🐶') : '❓';

              return (
                <div
                  key={idx}
                  onClick={() => isFound && speakText(targetWord)}
                  className={`p-3 rounded-2xl border-2 transition-all flex items-center justify-between ${
                    isFound
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-pointer hover:scale-102 shadow-sm'
                      : difficulty === 'easy'
                      ? 'bg-amber-50/50 border-amber-200 text-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{displayEmoji}</span>
                    <div>
                      <h4 className="font-heading font-bold text-base">{displayName}</h4>
                      <p className="text-xs font-medium text-slate-400">
                        {isFound ? (animalInfo?.sound || 'Found!') : difficulty === 'easy' ? 'Find in grid' : 'Trace letters'}
                      </p>
                    </div>
                  </div>

                  {isFound && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setPuzzle(generatePuzzle(level))}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Shuffle Grid</span>
            </button>
            <span className="text-xs text-slate-400 font-medium capitalize">{difficulty} Mode</span>
          </div>
        </div>

        {/* Center / Right: Letter Grid */}
        <div className="bg-white p-3.5 sm:p-6 md:p-8 rounded-3xl shadow-md border-2 border-amber-200 md:col-span-2 flex flex-col items-center justify-center order-1 md:order-2">
          <div
            ref={gridRef}
            className="grid gap-1.5 sm:gap-3 w-full max-w-md select-none touch-none"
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
                    onTouchStart={(e) => {
                      e.preventDefault();
                      handleCellDown(rowIdx, colIdx);
                    }}
                    onTouchMove={(e) => {
                      e.preventDefault();
                      const touch = e.touches[0];
                      const target = document.elementFromPoint(touch.clientX, touch.clientY);
                      if (target && target.hasAttribute('data-row') && target.hasAttribute('data-col')) {
                        const r = parseInt(target.getAttribute('data-row')!);
                        const c = parseInt(target.getAttribute('data-col')!);
                        handleCellEnter(r, c);
                      }
                    }}
                    data-row={rowIdx}
                    data-col={colIdx}
                    className={`aspect-square w-full min-h-[42px] rounded-xl sm:rounded-2xl flex items-center justify-center font-heading font-bold text-xl sm:text-2xl md:text-3xl transition-transform cursor-pointer shadow-sm border-2 ${
                      found
                        ? 'bg-emerald-400 text-white border-emerald-600 scale-95 shadow-inner'
                        : selected
                        ? 'bg-amber-400 text-white border-amber-600 scale-105 shadow-lg'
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
          <div className="mt-6 h-10 flex items-center justify-center">
            <span className="text-xl font-heading font-bold tracking-widest text-amber-700 bg-amber-50 px-6 py-2 rounded-2xl border border-amber-200">
              {selectedCells.map(c => puzzle.grid[c.row][c.col]).join('') || 'Drag to spell animal'}
            </span>
          </div>
        </div>
      </div>

      {/* Level Complete Modal */}
      {isLevelComplete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl border-4 border-amber-300 animate-bounce-gentle">
            <div className="text-6xl mb-4">🎉🦁⭐</div>
            <h2 className="text-3xl font-heading font-bold text-slate-800 mb-2">Level Complete!</h2>
            <p className="text-slate-600 mb-6">
              Fantastic job finding all the hidden animals in {level.title}! You earned a brand new animal sticker!
            </p>

            <div className="flex gap-4 justify-center">
              {currentLevelIndex < ANIMAL_LEVELS.length - 1 ? (
                <button
                  onClick={() => setCurrentLevelIndex(prev => prev + 1)}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold shadow-lg transition-transform hover:scale-105 cursor-pointer border-b-4 border-amber-700"
                >
                  Next Level 🚀
                </button>
              ) : (
                <button
                  onClick={onBackToHub}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-heading font-bold shadow-lg transition-transform hover:scale-105 cursor-pointer border-b-4 border-emerald-700"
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
