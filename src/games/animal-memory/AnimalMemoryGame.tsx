import React, { useState, useEffect, useRef, useCallback } from 'react';
import { UserStats, Sticker } from '../../types/game';
import { HABITATS, LEVELS, AnimalItem, Habitat, LevelConfig } from './animalMemoryData';
import { REWARD_STICKERS } from '../letties/wordData';
import { ArrowLeft, RotateCcw, Eye, Star, Sparkles, Volume2, VolumeX, Home, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { speak, stopSpeech } from '../../utils/speech';
import { getAudioContext } from '../../utils/audio';

interface AnimalMemoryGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound?: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

interface CardState {
  instanceId: string;
  animal: AnimalItem;
  isFlipped: boolean;
  isMatched: boolean;
}

export const AnimalMemoryGame: React.FC<AnimalMemoryGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub,
  onOpenStickers
}) => {
  // Always scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Saved level progression from localStorage
  const [unlockedLevel, setUnlockedLevel] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('tinytots_memory_unlocked_level');
      return saved ? Math.max(1, Math.min(7, parseInt(saved, 10))) : 1;
    } catch {
      return 1;
    }
  });

  const [levelStars, setLevelStars] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('tinytots_memory_stars');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Current game configuration
  const [selectedHabitatId, setSelectedHabitatId] = useState<'safari' | 'farm' | 'ocean' | 'jungle'>('safari');
  const [currentLevelNum, setCurrentLevelNum] = useState<number>(1);

  // Active game state
  const [cards, setCards] = useState<CardState[]>([]);
  const [firstSelectedIndex, setFirstSelectedIndex] = useState<number | null>(null);
  const [secondSelectedIndex, setSecondSelectedIndex] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [matchesCount, setMatchesCount] = useState<number>(0);
  const [isLevelComplete, setIsLevelComplete] = useState<boolean>(false);
  const [isPeeking, setIsPeeking] = useState<boolean>(false);
  const [peekCountdown, setPeekCountdown] = useState<number>(0);
  const [hasRevealedAtStart, setHasRevealedAtStart] = useState<boolean>(false);
  const [mismatchedIndices, setMismatchedIndices] = useState<number[]>([]);

  // Kid-friendly feedback & facts
  const [bannerMessage, setBannerMessage] = useState<string>("Scroll down and tap Reveal to peek at all the animals!");
  const [activeFact, setActiveFact] = useState<{ animal: AnimalItem; fact: string } | null>(null);
  const [unlockedSticker, setUnlockedSticker] = useState<Sticker | null>(null);

  // Level & Habitat pointers
  const currentHabitat: Habitat = HABITATS[selectedHabitatId];
  const currentLevel: LevelConfig = LEVELS.find(l => l.level === currentLevelNum) || LEVELS[0];

  // Timers & latest soundEnabled ref (so toggling mute doesn't reset the board)
  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;
  const peekTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Natural speech helper using shared kindergarten-teacher voice
  const speakVoice = useCallback((text: string) => {
    speak(text, { enabled: soundEnabledRef.current });
  }, []);

  // Web Audio sound synthesizer (completely offline, zero asset dependencies)
  const playWebAudioSound = useCallback((type: 'flip' | 'match' | 'mismatch' | 'peek' | 'win') => {
    if (!stats.soundEnabled || typeof window === 'undefined') return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      if (type === 'flip') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(560, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'match') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
          gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.07 + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.07);
          osc.stop(ctx.currentTime + idx * 0.07 + 0.25);
        });
      } else if (type === 'mismatch') {
        const notes = [392.0, 349.23];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
          gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
          gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + idx * 0.1 + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.1);
          osc.stop(ctx.currentTime + idx * 0.1 + 0.15);
        });
      } else if (type === 'peek') {
        [587.33, 659.25, 783.99, 880.0, 1046.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.04);
          gain.gain.setValueAtTime(0.1, ctx.currentTime + idx * 0.04);
          gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + idx * 0.04 + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.04);
          osc.stop(ctx.currentTime + idx * 0.04 + 0.12);
        });
      } else if (type === 'win') {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
          gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.1);
          osc.stop(ctx.currentTime + idx * 0.1 + 0.4);
        });
      }
    } catch (e) {
      console.error('AudioContext error:', e);
    }
  }, [stats.soundEnabled]);

  // Clean up timers and active speech on unmount
  useEffect(() => {
    return () => {
      if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      stopSpeech();
    };
  }, []);

  // Generate / Reset board cards for level & habitat
  const setupGame = useCallback(() => {
    if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);

    const neededPairs = currentLevel.pairs;
    const habitatAnimals = currentHabitat.animals;

    // Pick distinct animals from current habitat
    const shuffledAnimals = [...habitatAnimals].sort(() => Math.random() - 0.5);
    const chosenAnimals = shuffledAnimals.slice(0, neededPairs);

    // Create 2 cards per animal (cards start face down)
    const deck: CardState[] = [];
    chosenAnimals.forEach((animal, animalIndex) => {
      deck.push({
        instanceId: `${animal.id}-a-${animalIndex}-${Date.now()}-${Math.random()}`,
        animal,
        isFlipped: false,
        isMatched: false
      });
      deck.push({
        instanceId: `${animal.id}-b-${animalIndex}-${Date.now()}-${Math.random()}`,
        animal,
        isFlipped: false,
        isMatched: false
      });
    });

    // Shuffle deck
    const shuffledDeck = deck.sort(() => Math.random() - 0.5);

    setCards(shuffledDeck);
    setFirstSelectedIndex(null);
    setSecondSelectedIndex(null);
    setIsLocked(true); // Locked until user presses reveal
    setMatchesCount(0);
    setIsLevelComplete(false);
    setIsPeeking(false);
    setPeekCountdown(0);
    setHasRevealedAtStart(false);
    setMismatchedIndices([]);
    setActiveFact(null);
    setUnlockedSticker(null);

    const welcomeMsg = `Level ${currentLevel.level}: Scroll down and tap Reveal to see all animals for 2s! 🐾`;
    setBannerMessage(welcomeMsg);
    speakVoice("Scroll down and press Reveal to see the animal friends!");
  }, [currentLevel, currentHabitat, speakVoice]);

  // Trigger setup on level or habitat change
  useEffect(() => {
    setupGame();
  }, [setupGame]);

  // Handle 2-second initial reveal button
  const handleStartReveal = () => {
    if (isPeeking) return;

    setIsPeeking(true);
    setIsLocked(true);
    setPeekCountdown(2);
    playWebAudioSound('peek');
    speakVoice('Look closely! Remember where the animals are!');
    setBannerMessage('👀 Memorize the animals! Hiding in 2 seconds...');

    // Reveal all cards face up
    setCards(prev => prev.map(c => ({ ...c, isFlipped: true })));

    let timeLeft = 2;
    countdownIntervalRef.current = setInterval(() => {
      timeLeft -= 1;
      setPeekCountdown(timeLeft);
      if (timeLeft <= 0) {
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      }
    }, 1000);

    // After 2 seconds, flip all cards back face down
    peekTimerRef.current = setTimeout(() => {
      setCards(prev =>
        prev.map(c => (c.isMatched ? c : { ...c, isFlipped: false }))
      );
      setIsPeeking(false);
      setHasRevealedAtStart(true);
      setIsLocked(false);
      playWebAudioSound('flip');
      speakVoice('Now find the matching animal pairs!');
      setBannerMessage('Now tap cards to find matching animal pairs! 🐾');
    }, 2000);
  };

  // Card click handler
  const handleCardClick = (index: number) => {
    // If not revealed yet, trigger the 2s reveal directly so the child is never confused
    if (!hasRevealedAtStart) {
      handleStartReveal();
      return;
    }

    // Prevent interaction if locked, during peek, card already flipped, or already matched
    if (isLocked || isPeeking || cards[index].isFlipped || cards[index].isMatched) {
      return;
    }

    const clickedCard = cards[index];

    // First card of pair
    if (firstSelectedIndex === null) {
      playWebAudioSound('flip');
      speakVoice(clickedCard.animal.name);

      setCards(prev => prev.map((c, i) => (i === index ? { ...c, isFlipped: true } : c)));
      setFirstSelectedIndex(index);
      setBannerMessage(`You found a ${clickedCard.animal.name}! Where is its friend?`);
      return;
    }

    // Second card of pair (cannot be the same card)
    if (secondSelectedIndex === null && index !== firstSelectedIndex) {
      playWebAudioSound('flip');
      speakVoice(clickedCard.animal.name);

      const firstCard = cards[firstSelectedIndex];
      setSecondSelectedIndex(index);
      setIsLocked(true);

      // Flip second card
      setCards(prev => prev.map((c, i) => (i === index ? { ...c, isFlipped: true } : c)));

      // Compare animals
      if (firstCard.animal.id === clickedCard.animal.id) {
        // MATCH! Use visual celebration + sound chime (no repetitive chatter over animal name)
        setTimeout(() => {
          playWebAudioSound('match');
          const victoryPhrase = `Yay! You found two ${firstCard.animal.plural}!`;
          setBannerMessage(`🎉 ${victoryPhrase} ${firstCard.animal.emoji}`);

          try {
            confetti({
              particleCount: 22,
              spread: 45,
              origin: { y: 0.65 }
            });
          } catch {
            // Ignore confetti errors
          }

          // Update cards to matched
          setCards(prev =>
            prev.map((c, i) =>
              i === firstSelectedIndex || i === index
                ? { ...c, isMatched: true, isFlipped: true }
                : c
            )
          );

          // Display animal fact
          setActiveFact({
            animal: firstCard.animal,
            fact: firstCard.animal.fact
          });

          const newMatchCount = matchesCount + 1;
          setMatchesCount(newMatchCount);
          setFirstSelectedIndex(null);
          setSecondSelectedIndex(null);
          setIsLocked(false);

          // Check if level complete
          if (newMatchCount === currentLevel.pairs) {
            setTimeout(() => {
              handleLevelSuccess();
            }, 600);
          }
        }, 500);
      } else {
        // MISMATCH (Zero penalty: gentle visual highlight for 1.5s, then flip back)
        setMismatchedIndices([firstSelectedIndex, index]);
        setBannerMessage("Not quite! Let's try again! 🌟");
        setTimeout(() => {
          playWebAudioSound('mismatch');
        }, 300);

        setTimeout(() => {
          setCards(prev =>
            prev.map((c, i) =>
              i === firstSelectedIndex || i === index ? { ...c, isFlipped: false } : c
            )
          );
          setMismatchedIndices([]);
          setFirstSelectedIndex(null);
          setSecondSelectedIndex(null);
          setIsLocked(false);
          setBannerMessage(`Tap any card to search for animal friends! 🐾`);
        }, 1500);
      }
    }
  };

  // Peek Hint Feature: Flips all cards face up for 2 seconds with visual highlight
  const handlePeekHint = () => {
    if (isLocked || isPeeking || isLevelComplete) return;

    setIsPeeking(true);
    setIsLocked(true);
    setPeekCountdown(2);
    playWebAudioSound('peek');
    setBannerMessage('👀 Peeking at all the animals for 2 seconds!');

    // Show all cards
    setCards(prev => prev.map(c => ({ ...c, isFlipped: true })));

    let timeLeft = 2;
    countdownIntervalRef.current = setInterval(() => {
      timeLeft -= 1;
      setPeekCountdown(timeLeft);
      if (timeLeft <= 0) {
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      }
    }, 1000);

    // After 2.0s, flip unmatched cards back down
    peekTimerRef.current = setTimeout(() => {
      setCards(prev =>
        prev.map(c => (c.isMatched ? c : { ...c, isFlipped: false }))
      );
      setFirstSelectedIndex(null);
      setSecondSelectedIndex(null);
      setIsPeeking(false);
      setIsLocked(false);
      setBannerMessage("Now try matching the animal friends! 🐾");
    }, 2000);
  };

  // Level Success celebration
  const handleLevelSuccess = () => {
    setIsLevelComplete(true);
    playWebAudioSound('win');
    speakVoice('Amazing! You found all the animals!');
    setBannerMessage(`🏆 Amazing! You completed Level ${currentLevel.level}!`);

    // Confetti celebration
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.55 }
      });
    } catch (e) {
      console.error(e);
    }

    // Unlock next level (progression saved in localStorage)
    const nextLevelNum = Math.min(7, currentLevel.level + 1);
    if (nextLevelNum > unlockedLevel) {
      setUnlockedLevel(nextLevelNum);
      try {
        localStorage.setItem('tinytots_memory_unlocked_level', nextLevelNum.toString());
      } catch (e) {
        console.error(e);
      }
    }

    // Award star for completing this level
    const updatedStars = { ...levelStars, [currentLevel.level]: 3 };
    setLevelStars(updatedStars);
    try {
      localStorage.setItem('tinytots_memory_stars', JSON.stringify(updatedStars));
    } catch (e) {
      console.error(e);
    }

    // Award random reward sticker
    const unearned = REWARD_STICKERS.filter(s => !stats.earnedStickers.includes(s.id));
    const prizeSticker = unearned.length > 0
      ? unearned[Math.floor(Math.random() * unearned.length)]
      : REWARD_STICKERS[Math.floor(Math.random() * REWARD_STICKERS.length)];

    const updatedEarnedStickers = stats.earnedStickers.includes(prizeSticker.id)
      ? stats.earnedStickers
      : [...stats.earnedStickers, prizeSticker.id];

    onUpdateStats({
      score: stats.score + currentLevel.pairs * 10,
      wordsCompleted: stats.wordsCompleted + currentLevel.pairs,
      earnedStickers: updatedEarnedStickers
    });

    setUnlockedSticker(prizeSticker);
  };

  // Advance to next level
  const handleNextLevel = () => {
    if (currentLevelNum < 7) {
      setCurrentLevelNum(prev => prev + 1);
    } else {
      setCurrentLevelNum(1);
    }
  };

  // Determine font and emoji sizing based on columns
  const getCardSizeStyles = (totalCols: number) => {
    if (totalCols >= 6) {
      return {
        emojiSize: 'text-2xl',
        textSize: 'text-[9px]',
        padding: 'p-1'
      };
    }
    if (totalCols === 5) {
      return {
        emojiSize: 'text-2xl sm:text-3xl',
        textSize: 'text-[10px]',
        padding: 'p-1.5'
      };
    }
    return {
      emojiSize: 'text-3xl sm:text-4xl',
      textSize: 'text-xs',
      padding: 'p-2'
    };
  };

  const cardStyles = getCardSizeStyles(currentLevel.gridCols.mobile);

  return (
    <div className="w-full flex justify-center bg-amber-50 py-1 select-none font-['Quicksand',sans-serif]">
      <div className="w-full max-w-[440px] px-3 flex flex-col gap-3">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between gap-2 bg-white px-2.5 sm:px-3.5 py-2 rounded-2xl shadow-sm border-2 border-amber-200">
          <button
            type="button"
            onClick={onBackToHub}
            className="min-h-[40px] flex items-center gap-1 px-2.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl font-bold text-xs transition-colors cursor-pointer border border-amber-300 shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Games</span>
          </button>

          <div className="text-center min-w-0">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block truncate">
              Level {currentLevel.level} · {currentLevel.pairs} Pairs
            </span>
            <h1 className="text-sm sm:text-base font-heading font-bold text-slate-800 flex items-center justify-center gap-1 truncate">
              <span aria-hidden="true">{currentHabitat.icon}</span>
              <span className="truncate">Memory</span>
            </h1>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {onToggleSound && (
              <button
                type="button"
                onClick={onToggleSound}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl transition-colors cursor-pointer border border-amber-200"
                title={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
                aria-label={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
              >
                {stats.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenStickers}
              className="min-h-[40px] flex items-center gap-1 px-2 bg-yellow-300 hover:bg-yellow-400 text-yellow-900 rounded-xl font-heading font-bold text-xs shadow-sm transition-colors cursor-pointer border border-yellow-400"
              title="My Stickers"
              aria-label={`Open Stickers (${stats.earnedStickers.length})`}
            >
              <Star className="w-3.5 h-3.5 fill-yellow-700 text-yellow-700" />
              <span className="tabular-nums">{stats.earnedStickers.length}</span>
            </button>

            <button
              type="button"
              onClick={setupGame}
              title="Restart Level"
              aria-label="Restart Level"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer border border-slate-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Habitat Selector Tabs */}
        <div className="bg-white/80 p-2.5 rounded-2xl border-2 border-amber-200 shadow-sm">
          <div className="flex items-center justify-between mb-1.5 px-0.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Animal Habitat:
            </span>
            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200">
              {currentHabitat.title}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(Object.keys(HABITATS) as Array<'safari' | 'farm' | 'ocean' | 'jungle'>).map(habKey => {
              const h = HABITATS[habKey];
              const isSelected = selectedHabitatId === habKey;
              return (
                <button
                  key={habKey}
                  onClick={() => {
                    if (selectedHabitatId !== habKey) {
                      setSelectedHabitatId(habKey);
                    }
                  }}
                  className={`py-2 px-1 rounded-xl font-heading font-bold text-xs transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer border-2 ${
                    isSelected
                      ? `${h.badgeBg} shadow-sm border-amber-600 scale-102`
                      : 'bg-white text-slate-700 hover:bg-amber-50 border-amber-200'
                  }`}
                >
                  <span className="text-xl">{h.icon}</span>
                  <span className="text-[10px] truncate max-w-full">{h.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Level Progression Selector (Scrollable Bar) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {LEVELS.map(lvl => {
            const isCurrent = lvl.level === currentLevelNum;
            const isUnlocked = lvl.level <= unlockedLevel;
            const hasStars = !!levelStars[lvl.level];

            return (
              <button
                key={lvl.level}
                disabled={!isUnlocked}
                onClick={() => setCurrentLevelNum(lvl.level)}
                className={`min-h-[40px] px-3 py-2 rounded-xl font-heading font-bold text-xs whitespace-nowrap shrink-0 transition-all flex items-center gap-1 border-2 cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                    : isUnlocked
                    ? 'bg-white text-slate-700 hover:bg-amber-50 border-amber-200'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
                }`}
              >
                <span>Lvl {lvl.level}</span>
                <span className="text-[10px] opacity-80">({lvl.pairs}p)</span>
                {hasStars && <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-500 inline" />}
              </button>
            );
          })}
        </div>

        {/* Spoken Instruction Banner */}
        <div className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 text-amber-950 font-heading font-bold text-xs sm:text-sm rounded-2xl p-2.5 shadow-sm flex items-center justify-between gap-2 border-2 border-amber-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-800 shrink-0" />
            <span className="line-clamp-2">{bannerMessage}</span>
          </div>

          <button
            onClick={() => speakVoice(bannerMessage)}
            className="min-h-[40px] min-w-[40px] p-2 bg-white/70 hover:bg-white text-amber-900 rounded-xl transition-all cursor-pointer shadow-sm shrink-0 flex items-center justify-center"
            title="Hear instruction again"
            aria-label="Replay audio"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Fact Card on Match */}
        {activeFact && (
          <div className="p-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 shadow-sm flex items-center gap-2.5 animate-bounce-gentle">
            <span className="text-2xl shrink-0">{activeFact.animal.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="font-heading font-bold text-emerald-950 text-xs">
                  {activeFact.animal.name} Fact
                </h4>
                <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.2 rounded-full font-bold">
                  {activeFact.animal.sound}
                </span>
              </div>
              <p className="text-emerald-800 text-[11px] font-medium leading-tight mt-0.5 line-clamp-2">
                {activeFact.fact}
              </p>
            </div>
          </div>
        )}

        {/* 2-Second Reveal Button or Active Mode Indicator */}
        {!hasRevealedAtStart ? (
          <div className="text-center">
            <button
              onClick={handleStartReveal}
              disabled={isPeeking}
              className={`w-full py-3.5 px-4 rounded-2xl font-heading font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 border-b-4 cursor-pointer ${
                isPeeking
                  ? 'bg-orange-500 text-white border-orange-700 animate-pulse'
                  : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-600 hover:to-orange-600 text-white border-amber-700 animate-bounce-gentle hover:scale-102 active:scale-98'
              }`}
            >
              <Eye className="w-5 h-5 shrink-0" />
              <span>
                {isPeeking
                  ? `Animals hiding in ${peekCountdown}s...`
                  : '👀 Press to Reveal All Animals (2s)!'}
              </span>
            </button>
            <p className="text-[11px] text-amber-900 font-bold mt-1">
              {isPeeking ? 'Memorize where the friends are!' : 'Tap this button to see all cards for 2 seconds before playing!'}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-300">
              <span>✨</span>
              <span>Cards Hidden · Tap to Match!</span>
            </span>

            <button
              onClick={handlePeekHint}
              disabled={isPeeking || isLocked || isLevelComplete}
              className={`min-h-[40px] flex items-center gap-1.5 px-3 py-2 rounded-xl font-heading font-bold text-xs shadow-sm transition-all cursor-pointer border whitespace-nowrap ${
                isPeeking
                  ? 'bg-orange-500 text-white animate-pulse border-orange-600'
                  : 'bg-white text-amber-900 hover:bg-amber-50 border-amber-300'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-amber-700" />
              <span>{isPeeking ? `Peeking (${peekCountdown}s)` : 'Peek Hint (2s)'}</span>
            </button>
          </div>
        )}

        {/* Card Grid Area (Consistent iPhone Screen Size) */}
        <div className="bg-white rounded-3xl p-3 shadow-md border-3 border-amber-200 flex flex-col justify-center">
          <div className={`grid gap-2 justify-items-center w-full ${currentLevel.gridClass}`}>
            {cards.map((card, index) => {
              const isFlipped = card.isFlipped || card.isMatched;
              const isMismatched = mismatchedIndices.includes(index);
              const isPeekHighlighted = isPeeking && !card.isMatched;

              return (
                <div
                  key={card.instanceId}
                  onClick={() => handleCardClick(index)}
                  className="perspective-1000 w-full aspect-square cursor-pointer"
                  style={{ touchAction: 'manipulation' }}
                >
                  <div
                    className={`w-full h-full relative transform-style-preserve-3d transition-transform duration-300 rounded-2xl shadow-sm ${
                      isFlipped ? 'rotate-y-180' : ''
                    } ${card.isMatched ? 'ring-3 ring-emerald-400' : isMismatched ? 'ring-3 ring-amber-300' : isPeekHighlighted ? 'ring-2 ring-amber-400' : ''}`}
                  >
                    {/* CARD BACK (Face Down) */}
                    <div
                      className={`absolute inset-0 backface-hidden rounded-2xl border-2 flex flex-col items-center justify-center text-white ${currentHabitat.cardBackPattern} hover:brightness-105 transition-all shadow-inner`}
                    >
                      <span className="text-xl sm:text-2xl opacity-80 select-none">🐾</span>
                      <span className="text-[9px] font-heading font-bold uppercase tracking-wider opacity-90 mt-0.5">
                        {hasRevealedAtStart ? 'Tap' : 'Hidden'}
                      </span>
                    </div>

                    {/* CARD FRONT (Face Up) */}
                    <div
                      className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 ${card.animal.cardBg} ${card.animal.borderColor} flex flex-col items-center justify-center ${cardStyles.padding} text-center shadow-sm select-none`}
                    >
                      <span className={`${cardStyles.emojiSize} mb-0.5 transform transition-transform hover:scale-105`}>
                        {card.animal.emoji}
                      </span>
                      <span className={`${cardStyles.textSize} font-heading font-bold ${card.animal.textColor} truncate w-full px-0.5 leading-tight`}>
                        {card.animal.name}
                      </span>
                      {card.isMatched && (
                        <span className="text-[8px] font-bold text-emerald-700 bg-emerald-100 px-1 rounded-full mt-0.5">
                          ✓ Match
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress Tracker Footer */}
          <div className="mt-3 pt-2.5 border-t border-amber-100 px-1 space-y-1.5">
            <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${Math.round((matchesCount / currentLevel.pairs) * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
              <span>
                Pairs: <strong className="text-amber-800 font-heading text-xs">{matchesCount}</strong> / {currentLevel.pairs}
              </span>
              <span>
                Habitat: <strong className="text-amber-800 font-heading text-xs">{currentHabitat.title.split(' ')[0]}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Level Complete Celebration Modal */}
        {isLevelComplete && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-xs w-full text-center shadow-2xl border-4 border-amber-300 animate-bounce-gentle">
              <div className="text-5xl mb-2">🎉🦁⭐</div>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-amber-300 inline-block mb-1.5">
                Level {currentLevel.level} Cleared!
              </span>
              <h2 className="text-xl font-heading font-bold text-slate-800 mb-1">
                Amazing Animal Memory!
              </h2>
              <p className="text-slate-600 text-xs mb-4">
                You found all {currentLevel.pairs} pairs of animal friends in {currentHabitat.title}!
              </p>

              {/* Stars Won */}
              <div className="flex items-center justify-center gap-1.5 mb-4">
                {[1, 2, 3].map(s => (
                  <Star key={s} className="w-6 h-6 fill-yellow-400 text-yellow-500 animate-bounce-gentle" />
                ))}
              </div>

              {/* Sticker Prize Announcement */}
              {unlockedSticker && (
                <div className="bg-amber-50 p-2.5 rounded-2xl border-2 border-amber-300 mb-4 flex items-center justify-center gap-2">
                  <span className="text-2xl">{unlockedSticker.emoji}</span>
                  <div className="text-left">
                    <p className="text-[9px] font-bold text-amber-600 uppercase">New Sticker Unlocked!</p>
                    <p className="font-heading font-bold text-slate-800 text-xs">+{unlockedSticker.name}</p>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleNextLevel}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-heading font-bold text-xs shadow-md border-b-4 border-amber-700 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>{currentLevelNum < 7 ? `Play Level ${currentLevelNum + 1}` : 'Play Again!'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={setupGame}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-heading font-bold text-xs border border-slate-300 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay This Level</span>
                </button>

                <button
                  onClick={onBackToHub}
                  className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-slate-400 hover:text-slate-600 cursor-pointer py-1 mt-1"
                >
                  <Home className="w-3 h-3" />
                  <span>Back to Arcade</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
