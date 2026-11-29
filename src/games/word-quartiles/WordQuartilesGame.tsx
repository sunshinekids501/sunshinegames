import React, { useState, useEffect } from 'react';
import { WORD_PUZZLES, REWARD_STICKERS } from './wordData';
import { WordPuzzle, UserStats } from '../../types/game';
import { Volume2, Sparkles, Trophy, RotateCcw, ArrowLeft, Lightbulb, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface WordQuartilesGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

export const WordQuartilesGame: React.FC<WordQuartilesGameProps> = ({
  stats,
  onUpdateStats,
  onBackToHub,
  onOpenStickers
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'animals' | 'food' | 'nature'>('all');
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [availableTiles, setAvailableTiles] = useState<{ id: string; text: string; used: boolean }[]>([]);
  const [message, setMessage] = useState<string>('Tap the tiles to make the word!');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [unlockedStickerPopup, setUnlockedStickerPopup] = useState<string | null>(null);

  // Filter puzzles
  const filteredPuzzles = WORD_PUZZLES.filter(p => selectedCategory === 'all' || p.category === selectedCategory);
  const currentPuzzle: WordPuzzle = filteredPuzzles[currentPuzzleIndex] || WORD_PUZZLES[0];

  // Initialize tiles when puzzle changes
  useEffect(() => {
    const shuffled = [...currentPuzzle.tiles]
      .sort(() => Math.random() - 0.5)
      .map((text, idx) => ({ id: `${text}-${idx}`, text, used: false }));
    setAvailableTiles(shuffled);
    setSelectedTiles([]);
    setIsSuccess(false);
    setShowHint(false);
    setMessage(`Spell ${currentPuzzle.word}! ${currentPuzzle.emoji}`);
    speakPhonics(`Spell ${currentPuzzle.word}`);
  }, [currentPuzzleIndex, selectedCategory]);

  // Audio Phonics Helper
  const speakPhonics = (text: string) => {
    if (!stats.soundEnabled) return;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9; // Friendly slower rate for kids
        utterance.pitch = 1.2; // Slightly higher joyful pitch
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.error('Speech synthesis error:', e);
    }
  };

  // Play satisfying Web Audio pop sound
  const playPopSound = () => {
    if (!stats.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.error('AudioContext error:', e);
    }
  };

  const handleTileClick = (tileId: string, text: string) => {
    playPopSound();
    speakPhonics(text);

    // Mark tile as used in available pool and add to selected
    setAvailableTiles(prev => prev.map(t => t.id === tileId ? { ...t, used: true } : t));
    const newSelected = [...selectedTiles, text];
    setSelectedTiles(newSelected);

    // Check if spelling matches target word
    const formedString = newSelected.join('');
    if (formedString === currentPuzzle.word) {
      handleSuccess();
    } else if (formedString.length >= currentPuzzle.word.length + 2) {
      // Too long or incorrect combination, gentle reset
      setMessage('Oops! Try again! 🌟');
      speakPhonics('Try again');
    }
  };

  const handleRemoveSelectedTile = (index: number) => {
    playPopSound();
    const removedText = selectedTiles[index];
    const newSelected = selectedTiles.filter((_, i) => i !== index);
    setSelectedTiles(newSelected);

    // Restore one matching used tile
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

  const handleClear = () => {
    playPopSound();
    setSelectedTiles([]);
    setAvailableTiles(prev => prev.map(t => ({ ...t, used: false })));
    setMessage('Cleared! Give it another try!');
  };

  const handleSuccess = () => {
    setIsSuccess(true);
    playPopSound();
    speakPhonics(`Yay! You spelled ${currentPuzzle.word}! Great job!`);

    // Confetti explosion
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.error(e);
    }

    // Assign a reward sticker if available
    const unearnedStickers = REWARD_STICKERS.filter(s => !stats.earnedStickers.includes(s.id));
    const rewardSticker = unearnedStickers.length > 0 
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

  const handleNextPuzzle = () => {
    setUnlockedStickerPopup(null);
    setCurrentPuzzleIndex((prev) => (prev + 1) % filteredPuzzles.length);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Top Bar for Game */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-2xl shadow-md hover:bg-amber-100 transition-all font-bold text-sm border-2 border-amber-200 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-amber-500" />
          <span>Back to Arcade</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-md border-2 border-amber-200">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-heading font-bold text-slate-800 text-lg">{stats.score} pts</span>
          </div>

          <button
            onClick={onOpenStickers}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-300 text-yellow-900 rounded-2xl shadow-md hover:bg-yellow-400 transition-all font-bold text-sm border-2 border-yellow-400 cursor-pointer animate-bounce-gentle"
          >
            <Star className="w-5 h-5 fill-yellow-700" />
            <span>Sticker Book ({stats.earnedStickers.length})</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {[
          { id: 'all', label: '🌈 All Words' },
          { id: 'animals', label: '🐱 Animals & Pets' },
          { id: 'food', label: '🍎 Food & Snacks' },
          { id: 'nature', label: '☀️ Nature & Space' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id as 'all' | 'animals' | 'food' | 'nature');
              setCurrentPuzzleIndex(0);
            }}
            className={`px-4 py-2 rounded-2xl font-bold text-sm transition-all shadow-sm cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-white shadow-md scale-105 border-2 border-amber-600'
                : 'bg-white text-slate-600 hover:bg-amber-50 border-2 border-amber-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Game Board Card */}
      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border-4 border-amber-200 relative overflow-hidden text-center">
        {/* Header Category & Speaker */}
        <div className="flex items-center justify-between mb-4">
          <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-300">
            {currentPuzzle.categoryLabel}
          </span>

          <button
            onClick={() => speakPhonics(currentPuzzle.word)}
            className="p-3 bg-amber-400 hover:bg-amber-500 text-white rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer flex items-center justify-center"
            title="Hear word"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>

        {/* Word Picture / Emoji */}
        <div className="text-7xl md:text-8xl mb-4 animate-float select-none">
          {currentPuzzle.emoji}
        </div>

        {/* Message / Prompt */}
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-800 mb-6">
          {isSuccess ? `🎉 You spelled ${currentPuzzle.word}!` : message}
        </h2>

        {/* Selected Word Builder Slots */}
        <div className="flex justify-center items-center gap-3 mb-8 min-h-[84px] bg-amber-50/70 p-4 rounded-2xl border-2 border-dashed border-amber-300 max-w-lg mx-auto">
          {Array.from({ length: currentPuzzle.word.length }).map((_, i) => {
            const tileText = selectedTiles[i] || '';
            return (
              <div
                key={i}
                onClick={() => tileText && handleRemoveSelectedTile(i)}
                className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-2xl md:text-3xl font-heading font-bold shadow-md transition-all cursor-pointer ${
                  tileText
                    ? 'bg-amber-400 text-white border-b-4 border-amber-600 scale-105 animate-bounce-gentle'
                    : 'bg-white text-slate-300 border-2 border-slate-200 border-dashed'
                }`}
              >
                {tileText}
              </div>
            );
          })}
        </div>

        {/* Available Tiles Pool */}
        {!isSuccess ? (
          <div>
            <p className="text-sm font-bold text-slate-500 mb-3">Tap tiles in order to spell the word:</p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {availableTiles.map(tile => (
                <button
                  key={tile.id}
                  disabled={tile.used}
                  onClick={() => handleTileClick(tile.id, tile.text)}
                  className={`px-5 py-4 rounded-2xl text-xl md:text-2xl font-heading font-bold shadow-lg transition-all transform ${
                    tile.used
                      ? 'opacity-30 bg-slate-200 text-slate-400 cursor-not-allowed scale-95'
                      : 'bg-gradient-to-br from-amber-400 to-orange-400 text-white hover:from-amber-500 hover:to-orange-500 hover:scale-110 active:scale-95 border-b-4 border-orange-600 cursor-pointer'
                  }`}
                >
                  {tile.text}
                </button>
              ))}
            </div>

            {/* Action Buttons: Clear & Hint */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handleClear}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all border-2 border-slate-300 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset Tiles</span>
              </button>

              <button
                onClick={() => {
                  setShowHint(true);
                  speakPhonics(currentPuzzle.hint);
                }}
                className="flex items-center gap-2 px-5 py-2.5 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-2xl font-bold transition-all border-2 border-yellow-300 cursor-pointer"
              >
                <Lightbulb className="w-5 h-5 text-yellow-600" />
                <span>{showHint ? currentPuzzle.hint : 'Need a Hint?'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Success Celebration Modal inside Card */
          <div className="bg-amber-100/90 border-4 border-amber-300 rounded-3xl p-6 text-center animate-bounce-gentle">
            <div className="text-4xl mb-2">⭐🌟🎉🌟⭐</div>
            <h3 className="text-3xl font-heading font-bold text-amber-900 mb-2">Wonderful Job!</h3>
            <p className="text-amber-800 font-medium mb-6">You earned a new sticker for your sticker book!</p>

            {unlockedStickerPopup && (
              <div className="inline-block bg-white px-6 py-3 rounded-2xl shadow-md border-2 border-amber-300 mb-6">
                <span className="text-3xl mr-2">{currentPuzzle.emoji}</span>
                <span className="font-heading font-bold text-slate-800 text-lg">+{unlockedStickerPopup} Sticker!</span>
              </div>
            )}

            <div>
              <button
                onClick={handleNextPuzzle}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold text-xl shadow-lg transition-transform hover:scale-105 border-b-4 border-amber-700 cursor-pointer flex items-center justify-center gap-3 mx-auto"
              >
                <Sparkles className="w-6 h-6" />
                <span>Next Word Puzzle!</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
