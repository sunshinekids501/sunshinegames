import React, { useState, useEffect, useRef, useMemo } from 'react';
import { WORD_PUZZLES, CATEGORIES, REWARD_STICKERS } from './wordData';
import { WordPuzzle, UserStats } from '../../types/game';
import { Volume2, VolumeX, Sparkles, Trophy, RotateCcw, ArrowLeft, Lightbulb, Star, ArrowRight, Home } from 'lucide-react';
import confetti from 'canvas-confetti';
import { speak, stopSpeech } from '../../utils/speech';

import { getAudioContext } from '../../utils/audio';

interface LettiesGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound?: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

interface TileItem {
  id: string;
  text: string;
  used: boolean;
}

export const LettiesGame: React.FC<LettiesGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub,
  onOpenStickers
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'animals' | 'food' | 'nature'>('animals');
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [availableTiles, setAvailableTiles] = useState<TileItem[]>([]);
  const [message, setMessage] = useState<string>('');
  const [isWordSuccess, setIsWordSuccess] = useState<boolean>(false);
  const [isCategoryComplete, setIsCategoryComplete] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isTryAgain, setIsTryAgain] = useState<boolean>(false);
  const [unlockedStickerPopup, setUnlockedStickerPopup] = useState<string | null>(null);

  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  // Filter puzzles by chosen category
  const categoryPuzzles = useMemo(() => {
    return WORD_PUZZLES.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const currentPuzzle: WordPuzzle = categoryPuzzles[currentPuzzleIndex] || categoryPuzzles[0] || WORD_PUZZLES[0];

  // Shared kindergarten-teacher speech helper
  // Lowercase text prevents TTS from spelling acronyms (e.g. "SUN" -> "s-u-n")
  // or saying "capital" for single letters (e.g. "R" -> "capital r")
  const speakSpeech = (text: string, options: { pitch?: number; rate?: number } = {}) => {
    speak(text.toLowerCase(), {
      enabled: soundEnabledRef.current,
      ...options
    });
  };

  // Play satisfying Web Audio pop sound
  const playPopSound = (pitchMultiplier = 1) => {
    if (!stats.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440 * pitchMultiplier, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880 * pitchMultiplier, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.error('AudioContext error:', e);
    }
  };

  // Initialize puzzle tiles
  // Rule: exactly 2 more tiles than the correct tiles required to make the word!
  useEffect(() => {
    if (!currentPuzzle) return;

    const correct = currentPuzzle.correctTiles.map((text, idx) => ({
      id: `c-${text}-${idx}-${Date.now()}`,
      text,
      used: false
    }));

    // Pick exactly 2 distinct distractors from distractorPool
    const shuffledPool = [...currentPuzzle.distractorPool].sort(() => Math.random() - 0.5);
    const chosenDistractors = shuffledPool.slice(0, 2).map((text, idx) => ({
      id: `d-${text}-${idx}-${Date.now()}`,
      text,
      used: false
    }));

    // Total tiles = correct tiles + 2 distractors (e.g., 2+2=4 for CAT, 3+2=5 for BANANA)
    const combined = [...correct, ...chosenDistractors].sort(() => Math.random() - 0.5);

    setAvailableTiles(combined);
    setSelectedTiles([]);
    setIsWordSuccess(false);
    setShowHint(false);
    setIsTryAgain(false);
    setUnlockedStickerPopup(null);
    setMessage(`Spell ${currentPuzzle.word.toLowerCase()}! ${currentPuzzle.emoji}`);

    // Read the word instruction smoothly
    speakSpeech(`Spell the word ${currentPuzzle.word.toLowerCase()}`);
  }, [currentPuzzleIndex, selectedCategory]);

  // Handle tile tap
  const handleTileClick = (tileId: string, text: string) => {
    // If all target slots are already filled or word already completed, ignore
    if (isWordSuccess || selectedTiles.length >= currentPuzzle.correctTiles.length) return;

    playPopSound(1.1);
    setIsTryAgain(false);

    // Point 3: If tile has more than one letter (e.g. CA, DO, FRO), spell out each letter individually
    const phoneticSpeechText = text.length > 1 ? text.split('').join(' ') : text.toLowerCase();
    speakSpeech(phoneticSpeechText, { rate: 0.8 });

    // Mark tile as used in available pool
    setAvailableTiles(prev => prev.map(t => (t.id === tileId ? { ...t, used: true } : t)));
    const newSelected = [...selectedTiles, text];
    setSelectedTiles(newSelected);

    // Check if word is completed
    const formedString = newSelected.join('');
    if (formedString === currentPuzzle.word) {
      // User tapped final correct tile:
      // Let tile spelling complete, then trigger visual + spoken word celebration
      setTimeout(() => {
        handleSuccess();
      }, 500);
    } else if (newSelected.length === currentPuzzle.correctTiles.length) {
      // All boxes filled but incorrect word — gentle visual feedback, never discouraging
      setTimeout(() => {
        setIsTryAgain(true);
        setMessage('Oops! Almost! Try again! 🌟');
      }, 300);
    }
  };

  // Remove a selected tile
  const handleRemoveSelectedTile = (index: number) => {
    if (isWordSuccess) return;
    playPopSound(0.9);
    setIsTryAgain(false);
    setMessage(`Spell ${currentPuzzle.word.toLowerCase()}! ${currentPuzzle.emoji}`);
    const removedText = selectedTiles[index];
    const newSelected = selectedTiles.filter((_, i) => i !== index);
    setSelectedTiles(newSelected);

    // Restore one matching used tile back to available pool
    setAvailableTiles(prev => {
      let restored = false;
      return prev.map(t => {
        if (!restored && t.text === removedText && t.used) {
          restored = true;
          return { ...t, used: false };
        }
        return t;
      });
    });
  };

  // Reset tiles
  const handleClear = () => {
    playPopSound(0.85);
    setIsTryAgain(false);
    setSelectedTiles([]);
    setAvailableTiles(prev => prev.map(t => ({ ...t, used: false })));
    setMessage(`Spell ${currentPuzzle.word.toLowerCase()}! ${currentPuzzle.emoji}`);
  };

  // Handle word solved
  const handleSuccess = () => {
    setIsWordSuccess(true);
    setIsTryAgain(false);
    playPopSound(1.4);

    // Speak the completed word clearly; stars, confetti & card celebrate visually
    speakSpeech(currentPuzzle.word.toLowerCase());

    // Celebration confetti
    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.error(e);
    }

    // Assign a reward sticker if available
    const unearnedStickers = REWARD_STICKERS.filter(s => !stats.earnedStickers.includes(s.id));
    const rewardSticker =
      unearnedStickers.length > 0
        ? unearnedStickers[Math.floor(Math.random() * unearnedStickers.length)]
        : REWARD_STICKERS[0];

    const newStickers = stats.earnedStickers.includes(rewardSticker.id)
      ? stats.earnedStickers
      : [...stats.earnedStickers, rewardSticker.id];

    onUpdateStats({
      score: stats.score + 10,
      wordsCompleted: stats.wordsCompleted + 1,
      earnedStickers: newStickers
    });

    setUnlockedStickerPopup(rewardSticker.name);
  };

  // Advance to next puzzle or trigger Category Completed screen
  const handleNextPuzzle = () => {
    if (currentPuzzleIndex < categoryPuzzles.length - 1) {
      setCurrentPuzzleIndex(prev => prev + 1);
    } else {
      // Reached the end of the category!
      setIsCategoryComplete(true);
      speakSpeech(`Hooray! You finished all words in ${currentPuzzle.categoryLabel}!`);
      try {
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.5 }
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Category navigation handlers
  const handleRestartCategory = () => {
    setIsCategoryComplete(false);
    setCurrentPuzzleIndex(0);
  };

  const handleNextCategory = () => {
    const currentCatObj = CATEGORIES.find(c => c.id === selectedCategory);
    const nextId = currentCatObj?.nextCategory || 'animals';
    setSelectedCategory(nextId);
    setCurrentPuzzleIndex(0);
    setIsCategoryComplete(false);
  };

  const currentCategoryInfo = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0];
  const nextCategoryInfo = CATEGORIES.find(c => c.id === currentCategoryInfo.nextCategory) || CATEGORIES[0];

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-4">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 gap-2">
        <button
          type="button"
          onClick={onBackToHub}
          className="min-h-[44px] flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 bg-white text-slate-700 rounded-2xl shadow-sm hover:bg-amber-100 transition-colors font-bold text-sm border-2 border-amber-200 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-5 h-5 text-amber-500" />
          <span className="hidden sm:inline">Back to Arcade</span>
          <span className="sm:hidden">Games</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="min-h-[44px] flex items-center gap-1.5 bg-white px-3 sm:px-4 rounded-2xl shadow-sm border-2 border-amber-200">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 shrink-0" />
            <span className="font-heading font-bold text-slate-800 text-sm sm:text-lg tabular-nums whitespace-nowrap">{stats.score} pts</span>
          </div>

          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-white hover:bg-amber-100 text-amber-800 rounded-2xl shadow-sm border-2 border-amber-200 transition-colors cursor-pointer shrink-0"
              title={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
              aria-label={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
            >
              {stats.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenStickers}
            className="min-h-[44px] flex items-center gap-1.5 px-3 sm:px-4 bg-yellow-300 text-yellow-900 rounded-2xl shadow-sm hover:bg-yellow-400 transition-colors font-bold text-sm border-2 border-yellow-400 cursor-pointer shrink-0 whitespace-nowrap"
            aria-label={`Open Stickers (${stats.earnedStickers.length})`}
          >
            <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-700 shrink-0" />
            <span className="hidden sm:inline">Stickers</span>
            <span className="tabular-nums">{stats.earnedStickers.length}</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-4 sm:mb-6">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => {
              if (selectedCategory !== cat.id) {
                setSelectedCategory(cat.id);
                setCurrentPuzzleIndex(0);
                setIsCategoryComplete(false);
              }
            }}
            className={`px-4 py-2 rounded-2xl font-bold text-sm transition-all shadow-sm cursor-pointer flex items-center gap-1.5 ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-white shadow-md scale-105 border-2 border-amber-600'
                : 'bg-white text-slate-600 hover:bg-amber-50 border-2 border-amber-200'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Main Card View */}
      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border-4 border-amber-200 relative overflow-hidden text-center">
        {isCategoryComplete ? (
          /* Category Completed Screen (Point 8) */
          <div className="py-6 animate-bounce-gentle">
            <div className="text-6xl mb-4">🏆🌟🎉</div>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-300 inline-block mb-3">
              Category Finished!
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-amber-900 mb-3">
              You Mastered {currentCategoryInfo.label}!
            </h2>
            <p className="text-slate-600 text-base md:text-lg mb-8 max-w-md mx-auto">
              You completed all the {currentCategoryInfo.label.toLowerCase()} word puzzles in Letties. Great job!
            </p>

            {/* List of mastered words in this category */}
            <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-lg mx-auto">
              {categoryPuzzles.map(p => (
                <div
                  key={p.id}
                  className="px-3.5 py-1.5 bg-amber-50 border border-amber-200 rounded-xl font-heading font-bold text-amber-800 text-sm flex items-center gap-1.5"
                >
                  <span>{p.emoji}</span>
                  <span>{p.word}</span>
                </div>
              ))}
            </div>

            {/* 3 Choice Buttons: Restart, Next Category, Hub (Clarification Answer) */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <button
                onClick={handleRestartCategory}
                className="w-full sm:w-auto flex-1 px-5 py-3.5 bg-white text-amber-900 hover:bg-amber-50 border-2 border-amber-300 rounded-2xl font-heading font-bold text-base shadow-sm transition-transform hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5 text-amber-600" />
                <span>Restart {currentCategoryInfo.label}</span>
              </button>

              <button
                onClick={handleNextCategory}
                className="w-full sm:w-auto flex-1 px-5 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold text-base shadow-md transition-transform hover:scale-105 border-b-4 border-amber-700 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Play {nextCategoryInfo.label}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4">
              <button
                onClick={onBackToHub}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-amber-600 transition-colors cursor-pointer py-2 px-4"
              >
                <Home className="w-4 h-4" />
                <span>Back to TinyTots Arcade</span>
              </button>
            </div>
          </div>
        ) : (
          /* Active Word Puzzle Play View */
          <div>
            {/* Sub-header: Category & Audio Replay */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-300">
                  {currentPuzzle.categoryLabel}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  {currentPuzzleIndex + 1} of {categoryPuzzles.length}
                </span>
              </div>

              <button
                onClick={() => speakSpeech(`Spell the word ${currentPuzzle.word.toLowerCase()}`)}
                className="p-3 bg-amber-400 hover:bg-amber-500 text-white rounded-full shadow-md transition-transform hover:scale-110 cursor-pointer flex items-center justify-center"
                title="Hear Word Pronunciation"
                aria-label="Hear Word"
              >
                <Volume2 className="w-6 h-6" />
              </button>
            </div>

            {/* Animated Category Progress Bar */}
            <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden mb-5">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${Math.round(((currentPuzzleIndex + 1) / categoryPuzzles.length) * 100)}%` }}
              />
            </div>

            {/* Picture Emoji with Gentle Float */}
            <div className="text-7xl md:text-8xl mb-3 animate-float select-none">
              {currentPuzzle.emoji}
            </div>

            {/* Prompt Instruction */}
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-800 mb-6">
              {isWordSuccess ? `🎉 You spelled ${currentPuzzle.word}!` : message}
            </h2>

            {/* Target Boxes (Point 2: Boxes ALWAYS match the word tiles count!) */}
            <div className="mb-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Word Slots ({currentPuzzle.correctTiles.length} {currentPuzzle.correctTiles.length === 1 ? 'part' : 'parts'}):
              </p>
              <div
                className={`flex justify-center items-center gap-3 mb-8 min-h-[84px] p-4 rounded-2xl border-2 border-dashed max-w-lg mx-auto transition-colors ${
                  isTryAgain
                    ? 'bg-orange-50 border-orange-300'
                    : 'bg-amber-50/70 border-amber-300'
                }`}
              >
                {currentPuzzle.correctTiles.map((_, i) => {
                  const tileText = selectedTiles[i] || '';
                  return (
                    <div
                      key={i}
                      onClick={() => tileText && handleRemoveSelectedTile(i)}
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-2xl md:text-3xl font-heading font-bold shadow-md transition-all cursor-pointer ${
                        tileText
                          ? isTryAgain
                            ? 'bg-orange-400 text-white border-b-4 border-orange-600 scale-100'
                            : 'bg-amber-400 text-white border-b-4 border-amber-600 scale-105 animate-bounce-gentle'
                          : 'bg-white text-slate-300 border-2 border-slate-200 border-dashed hover:border-amber-300'
                      }`}
                      title={tileText ? 'Tap to remove tile' : 'Empty slot'}
                    >
                      {tileText}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Available Tiles Pool (Point 4: Exactly correctTiles + 2 total tiles) */}
            {!isWordSuccess ? (
              <div>
                <p className="text-sm font-bold text-slate-500 mb-3">
                  Tap tiles in order to spell the word ({availableTiles.length} tiles):
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {availableTiles.map(tile => {
                    const nextExpectedTile = currentPuzzle.correctTiles[selectedTiles.length];
                    const isHintHighlighted = showHint && !tile.used && tile.text === nextExpectedTile;
                    return (
                      <button
                        key={tile.id}
                        disabled={tile.used}
                        onClick={() => handleTileClick(tile.id, tile.text)}
                        className={`px-6 py-4 rounded-2xl text-2xl md:text-3xl font-heading font-bold shadow-lg transition-all transform ${
                          tile.used
                            ? 'opacity-25 bg-slate-200 text-slate-400 cursor-not-allowed scale-95'
                            : isHintHighlighted
                            ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white hover:scale-110 active:scale-95 border-b-4 border-amber-700 ring-4 ring-yellow-300 animate-pulse cursor-pointer'
                            : 'bg-gradient-to-br from-amber-400 to-orange-400 text-white hover:from-amber-500 hover:to-orange-500 hover:scale-110 active:scale-95 border-b-4 border-orange-600 cursor-pointer'
                        }`}
                      >
                        {tile.text}
                      </button>
                    );
                  })}
                </div>

                {/* Reset & Hint Controls */}
                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleClear}
                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all border-2 border-slate-300 cursor-pointer text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Tiles</span>
                  </button>

                  <button
                    onClick={() => setShowHint(true)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all border-2 cursor-pointer text-sm ${
                      showHint
                        ? 'bg-yellow-200 text-yellow-900 border-yellow-400 shadow-md ring-2 ring-yellow-300'
                        : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border-yellow-300'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4 text-yellow-600" />
                    <span>{showHint ? currentPuzzle.hint : 'Need a Hint?'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Success Celebration within Card */
              <div className="bg-amber-100/90 border-4 border-amber-300 rounded-3xl p-6 text-center animate-bounce-gentle">
                <div className="text-4xl mb-2">⭐🌟🎉🌟⭐</div>
                <h3 className="text-3xl font-heading font-bold text-amber-900 mb-1">
                  Splendid! You made {currentPuzzle.word}!
                </h3>
                <p className="text-amber-800 font-medium mb-4">You earned 10 points and a surprise sticker!</p>

                {unlockedStickerPopup && (
                  <div className="inline-block bg-white px-6 py-3 rounded-2xl shadow-md border-2 border-amber-300 mb-6">
                    <span className="text-3xl mr-2">{currentPuzzle.emoji}</span>
                    <span className="font-heading font-bold text-slate-800 text-lg">+{unlockedStickerPopup}!</span>
                  </div>
                )}

                <div>
                  <button
                    onClick={handleNextPuzzle}
                    className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold text-xl shadow-lg transition-transform hover:scale-105 border-b-4 border-amber-700 cursor-pointer flex items-center justify-center gap-3 mx-auto"
                  >
                    <Sparkles className="w-6 h-6" />
                    <span>
                      {currentPuzzleIndex < categoryPuzzles.length - 1
                        ? 'Next Word Puzzle!'
                        : 'Finish Category!'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
