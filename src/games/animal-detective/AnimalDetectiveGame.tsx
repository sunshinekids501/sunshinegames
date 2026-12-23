import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Check,
  HelpCircle,
  Home,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';
import { UserStats } from '../../types/game';
import { speak, stopSpeech } from '../../utils/speech';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';
import {
  ANIMAL_CATALOG,
  GARDEN_OBJECT_CATALOG,
  TUTORIAL_BOARD_STEPS,
  AnimalDetectiveBoard,
  HintResult,
  createTutorialBoard,
  generateSolvableBoard,
  getNeighborIndices,
  getSmartHint,
  getTileClueBreakdown,
  revealTile
} from './animalDetectiveEngine';
import {
  AnimalIllustration,
  GardenObjectIllustration,
  GrassTileDecor,
  HiddenFriendSilhouette,
  PawClueCluster,
  PawPrintSvg
} from './gardenGraphics';
import { detectiveAudio } from './detectiveAudio';

interface AnimalDetectiveGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
}

const COMPLETED_STORAGE_KEY = 'tinytots_animal_detective_completed';
const TUTORIAL_DONE_STORAGE_KEY = 'tinytots_animal_detective_tutorial_done';

type TutorialStep = 1 | 2 | 3 | null;

function loadTutorialDone(): boolean {
  try {
    return localStorage.getItem(TUTORIAL_DONE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function saveTutorialDone(): void {
  try {
    localStorage.setItem(TUTORIAL_DONE_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function loadCompletedCount(): number {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return typeof parsed === 'number' && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveCompletedCount(count: number): void {
  try {
    localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(count));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function getClueText(hidden: number, found: number): { short: string; spoken: string; aria: string } {
  const total = hidden + found;
  if (hidden === 0) {
    return {
      short: found === 1 ? 'Friend found right here!' : 'All nearby friends found!',
      spoken: 'You already found every friend next to these paw prints!',
      aria: `${total} paw ${total === 1 ? 'print' : 'prints'}, all nearby animals already found`
    };
  }
  if (found > 0) {
    const word = hidden === 1 ? '1 more friend' : `${hidden} more friends`;
    return {
      short: `${word} hiding nearby!`,
      spoken: `Look! ${word} hiding nearby!`,
      aria: `${total} paw prints: ${hidden} still hidden nearby and ${found} already found`
    };
  }
  if (hidden === 1) {
    return {
      short: '1 paw print — a friend is nearby!',
      spoken: 'One paw print! A friend is hiding nearby!',
      aria: '1 paw print: 1 hidden animal in the surrounding tiles'
    };
  }
  if (hidden === 2) {
    return {
      short: '2 paw prints — two friends nearby!',
      spoken: 'Two paw prints! Two friends are hiding nearby!',
      aria: '2 paw prints: 2 hidden animals in the surrounding tiles'
    };
  }
  return {
    short: '3 paw prints — three friends nearby!',
    spoken: 'Three paw prints! All three friends are hiding nearby!',
    aria: '3 paw prints: 3 hidden animals in the surrounding tiles'
  };
}

export const AnimalDetectiveGame: React.FC<AnimalDetectiveGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub
}) => {
  const initialTutorialRef = useRef<boolean | null>(null);
  if (initialTutorialRef.current === null) {
    initialTutorialRef.current = !loadTutorialDone();
  }
  const initialTutorialNeeded = initialTutorialRef.current;

  const [tutorialStep, setTutorialStep] = useState<TutorialStep>(() =>
    initialTutorialNeeded ? 1 : null
  );
  const [board, setBoard] = useState<AnimalDetectiveBoard>(() =>
    initialTutorialNeeded ? createTutorialBoard() : generateSolvableBoard()
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>(() =>
    initialTutorialNeeded
      ? '1 paw means 1 friend nearby. Tap the glowing grass!'
      : 'Tap the grass to find 3 hidden friends!'
  );
  const [activeHint, setActiveHint] = useState<HintResult | null>(null);
  const [peekCenterIndex, setPeekCenterIndex] = useState<number | null>(null);
  const [peekNeighbors, setPeekNeighbors] = useState<number[]>([]);
  const [wiggleIndex, setWiggleIndex] = useState<number | null>(null);
  const [justRevealedIndex, setJustRevealedIndex] = useState<number | null>(null);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [completedGardens, setCompletedGardens] = useState<number>(loadCompletedCount);

  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  const statsRef = useRef<UserStats>(stats);
  statsRef.current = stats;

  const timersRef = useRef<number[]>([]);
  const introSpokenRef = useRef<boolean>(false);

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter(item => item !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const markTutorialFinished = useCallback(() => {
    setTutorialStep(null);
    saveTutorialDone();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (!introSpokenRef.current) {
      introSpokenRef.current = true;
      if (initialTutorialRef.current) {
        speak(
          'Let us try one together! One paw print means one friend is hiding nearby. Tap the glowing grass.',
          { enabled: soundEnabledRef.current }
        );
      } else {
        speak('Peek in the grass to find three hidden animal friends!', {
          enabled: soundEnabledRef.current
        });
      }
    }
    return () => {
      clearScheduledTimers();
      stopSpeech();
    };
  }, [clearScheduledTimers]);

  const handleStartTutorial = useCallback(() => {
    clearScheduledTimers();
    stopSpeech();
    const tutBoard = createTutorialBoard();
    setBoard(tutBoard);
    setTutorialStep(1);
    setActiveHint(null);
    setPeekCenterIndex(null);
    setPeekNeighbors([]);
    setWiggleIndex(null);
    setJustRevealedIndex(null);
    setShowCelebration(false);
    setFeedback('1 paw means 1 friend nearby. Tap the glowing grass!');
    detectiveAudio.playNewBoard(soundEnabledRef.current);
    speak('One paw print means one friend is hiding nearby. Tap the glowing grass.', {
      enabled: soundEnabledRef.current
    });
  }, [clearScheduledTimers]);

  const handleSkipTutorial = useCallback(() => {
    clearScheduledTimers();
    markTutorialFinished();
    setFeedback('You got this! Find all 3 hidden friends.');
  }, [clearScheduledTimers, markTutorialFinished]);

  const handleNewBoard = useCallback(() => {
    clearScheduledTimers();
    stopSpeech();
    const nextBoard = generateSolvableBoard();
    setBoard(nextBoard);
    setTutorialStep(null);
    setActiveHint(null);
    setPeekCenterIndex(null);
    setPeekNeighbors([]);
    setWiggleIndex(null);
    setJustRevealedIndex(null);
    setShowCelebration(false);
    setFeedback('Fresh garden! Find all 3 hidden friends.');
    detectiveAudio.playNewBoard(soundEnabledRef.current);
  }, [clearScheduledTimers]);

  const handleRevealSuccessCelebration = useCallback(() => {
    markTutorialFinished();
    const nextCount = completedGardens + 1;
    setCompletedGardens(nextCount);
    saveCompletedCount(nextCount);

    onUpdateStats({
      score: statsRef.current.score + 15,
      wordsCompleted: statsRef.current.wordsCompleted + 1
    });

    detectiveAudio.playCelebration(soundEnabledRef.current);

    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.58 },
      colors: ['#FBBF24', '#34D399', '#FB7185', '#38BDF8', '#A78BFA']
    });

    speak('Hooray! You found all three hidden animals! Great detective work!', {
      enabled: soundEnabledRef.current
    });

    schedule(() => {
      setShowCelebration(true);
    }, 480);
  }, [completedGardens, onUpdateStats, schedule]);

  const handleTilePress = useCallback(
    (index: number) => {
      const tile = board.tiles[index];
      if (!tile) return;

      // Already-revealed tiles cannot be opened again — give gentle helpful feedback instead
      if (tile.isRevealed) {
        setWiggleIndex(index);
        schedule(() => setWiggleIndex(prev => (prev === index ? null : prev)), 340);

        if (tile.hasAnimal && tile.animalType) {
          const animal = ANIMAL_CATALOG[tile.animalType];
          detectiveAudio.playAnimalFound(soundEnabledRef.current);
          setFeedback(`${animal.name}! ${animal.soundWord[0].toUpperCase()}${animal.soundWord.slice(1)}!`);
          speak(`${animal.name}! ${animal.soundWord}!`, { enabled: soundEnabledRef.current });
          return;
        }

        if (tile.adjacentAnimals > 0) {
          const neighbors = getNeighborIndices(index, board.gridSize);
          const breakdown = getTileClueBreakdown(board, index);
          const info = getClueText(breakdown.hidden, breakdown.found);
          detectiveAudio.playPeekNeighbors(soundEnabledRef.current);
          setPeekCenterIndex(index);
          setPeekNeighbors(neighbors);
          setFeedback(info.short);
          speak(info.spoken, { enabled: soundEnabledRef.current });
          schedule(() => {
            setPeekCenterIndex(prev => (prev === index ? null : prev));
            setPeekNeighbors([]);
          }, 1500);
          return;
        }

        const objName = GARDEN_OBJECT_CATALOG[tile.gardenObjectType].name;
        detectiveAudio.playGardenObject(soundEnabledRef.current);
        setFeedback(`Just a cute ${objName}! No friends right next to it.`);
        return;
      }

      if (board.status === 'complete') return;

      // Reveal an unopened grass tile
      const { board: nextBoard, outcome } = revealTile(board, index);
      if (outcome.kind === 'ignored') return;

      setBoard(nextBoard);
      setActiveHint(null);
      setPeekCenterIndex(null);
      setPeekNeighbors([]);
      setJustRevealedIndex(index);
      schedule(() => setJustRevealedIndex(prev => (prev === index ? null : prev)), 320);

      if (outcome.kind === 'animal') {
        const animalType = outcome.tile.animalType!;
        const animal = ANIMAL_CATALOG[animalType];

        if (outcome.isComplete) {
          setFeedback(`Yay! You found the ${animal.name.toLowerCase()} — all 3 found!`);
          handleRevealSuccessCelebration();
        } else {
          detectiveAudio.playAnimalFound(soundEnabledRef.current);
          const remaining = nextBoard.totalAnimals - nextBoard.foundSpecies.length;
          confetti({
            particleCount: 28,
            spread: 55,
            origin: {
              x: 0.25 + ((outcome.tile.col + 0.5) / nextBoard.gridSize) * 0.5,
              y: 0.35 + ((outcome.tile.row + 0.5) / nextBoard.gridSize) * 0.35
            },
            colors: ['#FBBF24', '#34D399', '#FB923C']
          });

          // Advance first-round walkthrough gently when Bunny is found
          if (tutorialStep === 1 && index === TUTORIAL_BOARD_STEPS.step1AnimalIndex) {
            const safeAlreadyOpen = nextBoard.tiles[TUTORIAL_BOARD_STEPS.step2SafeIndex].isRevealed;
            if (!safeAlreadyOpen) {
              setTutorialStep(2);
              const step2Msg = 'Green paw means found! That grass is safe — tap it.';
              setFeedback(`Yay, you found the bunny! ${step2Msg}`);
              speak('Yay, you found the bunny!', { enabled: soundEnabledRef.current });
              schedule(() => {
                speak('Now look at the green paw! That grass next to it is safe. Tap it.', {
                  enabled: soundEnabledRef.current
                });
              }, 1600);
            } else {
              setTutorialStep(3);
              setFeedback('Yay, you found the bunny! Tap Hint anytime for a clue.');
              speak('Yay, you found the bunny! Tap Hint anytime if you want a clue.', {
                enabled: soundEnabledRef.current
              });
            }
          } else {
            const msg = `Hooray! You found the ${animal.name.toLowerCase()}! ${remaining} more to find.`;
            setFeedback(msg);
            speak(`Hooray! You found the ${animal.name.toLowerCase()}!`, {
              enabled: soundEnabledRef.current
            });
          }
        }
        return;
      }

      if (outcome.kind === 'garden-object') {
        const objName = GARDEN_OBJECT_CATALOG[outcome.tile.gardenObjectType].name;
        detectiveAudio.playGardenObject(soundEnabledRef.current);

        if (tutorialStep === 2 && index === TUTORIAL_BOARD_STEPS.step2SafeIndex) {
          setTutorialStep(3);
          setFeedback(`Safe ${objName}! Tap Hint anytime if you want a clue.`);
          speak(`Just a safe ${objName}! Tap Hint anytime if you want a clue.`, {
            enabled: soundEnabledRef.current
          });
        } else {
          setFeedback(`Just a ${objName}! Keep peeking — you can do it!`);
          speak(`Just a ${objName}! Keep looking!`, { enabled: soundEnabledRef.current });
        }
        return;
      }

      // If the player explored freely during Step 3, finish the guide seamlessly
      if (tutorialStep === 3) {
        markTutorialFinished();
      }

      // Clue tile revealed
      detectiveAudio.playClueReveal(outcome.clue.hidden || outcome.clue.total, soundEnabledRef.current);
      const clueInfo = getClueText(outcome.clue.hidden, outcome.clue.found);
      setFeedback(clueInfo.short);
      speak(clueInfo.spoken, { enabled: soundEnabledRef.current });
    },
    [board, handleRevealSuccessCelebration, markTutorialFinished, schedule, tutorialStep]
  );

  const handleHint = useCallback(() => {
    if (board.status === 'complete') return;

    if (tutorialStep === 3) {
      markTutorialFinished();
    }

    const hint = getSmartHint(board);
    if (!hint) return;

    setBoard(prev => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
    setPeekCenterIndex(null);
    setPeekNeighbors([]);
    setActiveHint(hint);
    setFeedback(hint.message);
    detectiveAudio.playHintChime(soundEnabledRef.current);
    speak(hint.spokenMessage, { enabled: soundEnabledRef.current });
  }, [board, markTutorialFinished, tutorialStep]);

  const handleReplayMessage = useCallback(() => {
    speak(feedback, { enabled: soundEnabledRef.current });
  }, [feedback]);

  const handleBackHome = useCallback(() => {
    clearScheduledTimers();
    stopSpeech();
    onBackToHub();
  }, [clearScheduledTimers, onBackToHub]);

  const foundCount = board.foundSpecies.length;
  const isComplete = board.status === 'complete';

  // Compute active spotlight targets from either the first-round guide or the Hint button
  const tutorialTargetIndex =
    tutorialStep === 1 && !board.tiles[TUTORIAL_BOARD_STEPS.step1AnimalIndex].isRevealed
      ? TUTORIAL_BOARD_STEPS.step1AnimalIndex
      : tutorialStep === 2 && !board.tiles[TUTORIAL_BOARD_STEPS.step2SafeIndex].isRevealed
      ? TUTORIAL_BOARD_STEPS.step2SafeIndex
      : null;

  const tutorialSupportIndex =
    tutorialStep === 1 && tutorialTargetIndex !== null
      ? TUTORIAL_BOARD_STEPS.step1ClueIndex
      : tutorialStep === 2 && tutorialTargetIndex !== null
      ? TUTORIAL_BOARD_STEPS.step2ClueIndex
      : null;

  // Build visual content & accessibility labels for each of the 16 tiles
  const renderTileContent = (index: number) => {
    const tile = board.tiles[index];
    const isHintTarget = activeHint?.targetIndex === index || tutorialTargetIndex === index;
    const isHintSupport =
      (activeHint?.supportingIndices.includes(index) ?? false) || tutorialSupportIndex === index;
    const isPeekNeighbor = peekNeighbors.includes(index);
    const isPeekCenter = peekCenterIndex === index;
    const isWiggling = wiggleIndex === index;
    const isJustRevealed = justRevealedIndex === index;

    if (!tile.isRevealed) {
      const grassTone =
        (tile.row + tile.col) % 2 === 0
          ? 'from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 border-emerald-700/45'
          : 'from-lime-400 to-emerald-500 hover:from-lime-300 hover:to-emerald-400 border-emerald-700/45';

      return (
        <button
          key={tile.index}
          type="button"
          onClick={() => handleTilePress(tile.index)}
          aria-label={`Grass tile, row ${tile.row + 1}, column ${tile.col + 1}${isHintTarget ? ', suggested by hint' : ''}`}
          className={`group relative w-full aspect-square rounded-2xl sm:rounded-[22px] bg-gradient-to-b ${grassTone} border-b-[5px] sm:border-b-[6px] shadow-sm transition-all duration-150 ease-out active:translate-y-0.5 active:border-b-2 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 focus-visible:ring-offset-2 ${
            isHintTarget
              ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-lime-50 z-10 scale-[1.03]'
              : isPeekNeighbor
              ? 'ring-4 ring-sky-400 ring-offset-1 ring-offset-lime-50 z-10'
              : ''
          }`}
        >
          {/* Soft top sunlit sheen */}
          <span
            aria-hidden="true"
            className="absolute inset-x-1.5 top-1 h-2.5 rounded-full bg-white/30 pointer-events-none"
          />

          <GrassTileDecor variant={tile.grassVariant} />

          {/* Gentle hint spotlight icon */}
          {isHintTarget && (
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-amber-300/25 pointer-events-none"
            >
              <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-400 border-2 border-white shadow-md flex items-center justify-center animate-ad-hint-float">
                <Search className="w-5 h-5 sm:w-6 sm:h-6 text-amber-950 stroke-[2.8]" />
              </span>
            </span>
          )}
        </button>
      );
    }

    // Revealed Animal Tile
    if (tile.hasAnimal && tile.animalType) {
      const animalName = ANIMAL_CATALOG[tile.animalType].name;
      return (
        <button
          key={tile.index}
          type="button"
          onClick={() => handleTilePress(tile.index)}
          aria-label={`Found ${animalName}! Already opened`}
          className={`relative w-full aspect-square rounded-2xl sm:rounded-[22px] bg-gradient-to-b from-yellow-100 to-amber-100 border-2 border-amber-400 shadow-sm flex flex-col items-center justify-center p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
            isJustRevealed ? 'animate-ad-pop-in' : ''
          } ${isWiggling ? 'animate-ad-wiggle' : ''} ${
            isPeekNeighbor ? 'ring-4 ring-sky-400 ring-offset-1' : ''
          }`}
        >
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shadow-xs"
          >
            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3.5]" />
          </span>
          <AnimalIllustration
            type={tile.animalType}
            className={`w-[80%] h-[80%] ${isComplete ? 'animate-bounce-gentle' : ''}`}
          />
        </button>
      );
    }

    // Revealed Paw-Print Clue Tile (zero digits!)
    if (tile.adjacentAnimals > 0) {
      const breakdown = getTileClueBreakdown(board, tile.index);
      const info = getClueText(breakdown.hidden, breakdown.found);
      const allFoundNearby = breakdown.hidden === 0;

      return (
        <button
          key={tile.index}
          type="button"
          onClick={() => handleTilePress(tile.index)}
          aria-label={`${info.aria}. Tap to highlight surrounding tiles`}
          className={`relative w-full aspect-square rounded-2xl sm:rounded-[22px] border-2 shadow-inner flex items-center justify-center p-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
            allFoundNearby
              ? 'bg-emerald-50/90 border-emerald-200 hover:bg-emerald-100/70'
              : 'bg-amber-50 border-amber-200/90 hover:bg-amber-100/70'
          } ${isJustRevealed ? 'animate-ad-pop-in' : ''} ${
            isWiggling ? 'animate-ad-wiggle' : ''
          } ${
            isHintSupport
              ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-lime-50 z-10'
              : isPeekCenter
              ? 'ring-4 ring-sky-400 ring-offset-1 ring-offset-lime-50 z-10'
              : isPeekNeighbor
              ? 'ring-2 ring-sky-300'
              : ''
          }`}
        >
          <PawClueCluster total={breakdown.total} found={breakdown.found} />
        </button>
      );
    }

    // Revealed Harmless Garden Object Tile (0 adjacent animals)
    const objName = GARDEN_OBJECT_CATALOG[tile.gardenObjectType].name;
    return (
      <button
        key={tile.index}
        type="button"
        onClick={() => handleTilePress(tile.index)}
        aria-label={`Safe garden spot with a ${objName}. No animals nearby`}
        className={`relative w-full aspect-square rounded-2xl sm:rounded-[22px] bg-lime-50 border-2 border-lime-200/90 hover:bg-lime-100/70 shadow-inner flex items-center justify-center p-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 ${
          isJustRevealed ? 'animate-ad-pop-in' : ''
        } ${isWiggling ? 'animate-ad-wiggle' : ''} ${
          isPeekNeighbor ? 'ring-2 ring-sky-300' : ''
        }`}
      >
        <GardenObjectIllustration type={tile.gardenObjectType} className="w-[74%] h-[74%]" />
      </button>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 pb-8">
      {/* Compact Arcade Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-5 bg-white/95 px-3 sm:px-4 py-2.5 sm:py-3 rounded-3xl border border-emerald-200 shadow-sm">
        <button
          type="button"
          onClick={handleBackHome}
          className="min-h-[44px] flex items-center gap-1.5 px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          aria-label="Back to Games"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>Games</span>
        </button>

        <div className="flex items-center gap-2 min-w-0 order-3 sm:order-2 w-full sm:w-auto justify-center">
          <Search className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
          <h1 className="font-heading font-bold text-lg sm:text-xl text-emerald-950 whitespace-nowrap">
            Animal Detective
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className={`min-h-[44px] min-w-[44px] px-2.5 sm:px-3 rounded-2xl font-heading font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              stats.soundEnabled
                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
            title={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
            aria-label={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
          >
            {stats.soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">Muted</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleStartTutorial}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-sky-100 hover:bg-sky-200 text-sky-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            aria-label="How to play"
            title="How to play"
          >
            <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleNewBoard}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            aria-label="New Garden"
            title="New Garden"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">New Board</span>
          </button>

          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Main Play Area */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`${foundCount} of ${board.totalAnimals} found`}
        backgroundClass="bg-amber-50"
        overlayBar={false}
      >
        <div
          className={`bg-white border border-emerald-200/90 shadow-md flex flex-col lg:flex-row items-center lg:items-stretch justify-center relative ${
            isFullscreen
              ? 'flex-1 min-h-0 rounded-3xl p-3 sm:p-5 gap-4 sm:gap-6 overflow-y-auto'
              : 'rounded-[32px] p-4 sm:p-6 lg:p-8 gap-5 lg:gap-9'
          }`}
        >
          {/* Left / Center Stage: Garden Grid */}
          <div className="w-full flex flex-col items-center justify-center max-w-[460px] shrink-0">
            {/* First-Round Guide Header Strip (non-blocking, disappears after Round 1) */}
            {tutorialStep !== null && !isComplete && (
              <div className="w-full mb-2 flex items-center justify-between gap-2 px-1 text-xs font-heading font-bold text-emerald-800">
                <span>How to play · Step {tutorialStep} of 3</span>
                <button
                  type="button"
                  onClick={handleSkipTutorial}
                  className="text-amber-800 hover:text-amber-950 underline underline-offset-2 cursor-pointer px-1 py-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
                >
                  Skip
                </button>
              </div>
            )}

            {/* Encouraging Single-Line Voice Banner */}
            <div className="w-full mb-3 sm:mb-4 flex items-center justify-between gap-2.5 min-h-[48px] px-3.5 py-2 rounded-2xl bg-amber-50/90 border border-amber-200/80">
              <p
                role="status"
                aria-live="polite"
                className="font-heading font-bold text-sm sm:text-base text-emerald-950 leading-snug"
              >
                {feedback}
              </p>
              <button
                type="button"
                onClick={handleReplayMessage}
                aria-label="Hear message"
                title="Hear message"
                className="min-h-[40px] min-w-[40px] shrink-0 rounded-xl bg-white hover:bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Sunlit 4x4 Garden Bed */}
            <div
              role="grid"
              aria-label="4 by 4 garden grid with 3 hidden animals"
              className={`w-full bg-gradient-to-b from-lime-100 to-emerald-100/90 p-2.5 sm:p-4 rounded-[28px] border-2 border-emerald-300/70 shadow-inner ${
                isFullscreen
                  ? 'max-w-[min(370px,52dvh)] lg:max-w-[min(460px,74dvh)]'
                  : 'max-w-[380px] sm:max-w-[440px]'
              }`}
            >
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {board.tiles.map(tile => renderTileContent(tile.index))}
              </div>
            </div>
          </div>

          {/* Right / Bottom Companion Panel: Hidden Friends, Hint & Tiny Picture Key */}
          <div className="w-full lg:w-72 flex flex-col justify-between gap-4 sm:gap-5 max-w-[440px] lg:max-w-none">
            {/* 3 Hidden Animal Slots */}
            <div className="flex flex-col items-center lg:items-start">
              <div className="w-full flex items-baseline justify-between gap-2 mb-2.5">
                <h2 className="font-heading font-bold text-base sm:text-lg text-emerald-950">
                  Hidden Friends
                </h2>
                <span className="font-heading font-bold text-sm text-emerald-700 tabular-nums whitespace-nowrap">
                  {foundCount} / {board.totalAnimals} found
                </span>
              </div>

              <div className="w-full grid grid-cols-3 gap-2.5">
                {[0, 1, 2].map(slotIdx => {
                  const foundType = board.foundSpecies[slotIdx];
                  return (
                    <div
                      key={slotIdx}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-1.5 transition-all duration-200 ${
                        foundType
                          ? 'bg-gradient-to-b from-yellow-100 to-amber-100 border-2 border-amber-400 shadow-xs'
                          : 'bg-emerald-50 border-2 border-dashed border-emerald-300 text-emerald-400'
                      }`}
                    >
                      {foundType ? (
                        <>
                          <AnimalIllustration
                            type={foundType}
                            className="w-[74%] h-[74%] animate-ad-pop-in"
                          />
                          <span className="text-[11px] font-heading font-bold text-amber-900 leading-none mt-0.5 truncate max-w-full">
                            {ANIMAL_CATALOG[foundType].name}
                          </span>
                        </>
                      ) : (
                        <HiddenFriendSilhouette className="w-9 h-9 sm:w-10 sm:h-10 opacity-70" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Big Friendly Action Buttons */}
            <div className="flex flex-col gap-2.5">
              {!isComplete ? (
                <button
                  type="button"
                  onClick={handleHint}
                  className={`w-full min-h-[54px] px-5 bg-amber-400 hover:bg-amber-500 active:translate-y-0.5 text-amber-950 rounded-2xl border-b-4 border-amber-600 font-heading font-bold text-base sm:text-lg shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
                    tutorialStep === 3
                      ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-white animate-ad-hint-float'
                      : ''
                  }`}
                >
                  <Lightbulb className="w-5 h-5 shrink-0 stroke-[2.6]" />
                  <span>Hint</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNewBoard}
                  className="w-full min-h-[54px] px-5 bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white rounded-2xl border-b-4 border-emerald-700 font-heading font-bold text-base sm:text-lg shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span>Play Again</span>
                </button>
              )}
            </div>

            {/* Simple Picture Legend (minimal text for ages 4–6) */}
            <div className="pt-3 border-t border-emerald-100 space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                  <PawPrintSvg className="w-6 h-6" />
                </div>
                <span>Each paw shows a friend nearby</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <PawPrintSvg found className="w-6 h-6" />
                </div>
                <span>Green paw means already found</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-lime-50 border border-lime-200 flex items-center justify-center shrink-0">
                  <GardenObjectIllustration type="daisy" className="w-6 h-6" />
                </div>
                <span>No friends right next to this spot</span>
              </div>
            </div>

            {completedGardens > 0 && (
              <p className="text-xs font-semibold text-emerald-700 text-center lg:text-left tabular-nums">
                {completedGardens} {completedGardens === 1 ? 'garden' : 'gardens'} solved
              </p>
            )}
          </div>
        </div>

        {/* Gentle Celebration Modal */}
        {showCelebration && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="detective-win-heading"
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-[32px] max-w-md w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-300 text-center animate-ad-pop-in">
              <div className="flex justify-center items-end gap-2 sm:gap-3 mb-4">
                {board.foundSpecies.map((species, idx) => (
                  <div
                    key={species}
                    className={`rounded-2xl bg-gradient-to-b from-yellow-100 to-amber-100 border-2 border-amber-400 p-2 flex flex-col items-center shadow-sm ${
                      idx === 1 ? 'w-24 h-24 sm:w-28 sm:h-28 -translate-y-2' : 'w-20 h-20 sm:w-24 sm:h-24'
                    }`}
                  >
                    <AnimalIllustration
                      type={species}
                      className="w-full h-full animate-bounce-gentle"
                    />
                  </div>
                ))}
              </div>

              <h2
                id="detective-win-heading"
                className="text-2xl sm:text-3xl font-heading font-bold text-emerald-900 leading-tight"
              >
                You found all 3 friends!
              </h2>

              <p className="text-slate-600 text-sm sm:text-base font-medium mt-2 mb-6">
                Wonderful detective work in the garden.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleNewBoard}
                  className="w-full sm:w-auto min-h-[52px] px-7 bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white rounded-2xl border-b-4 border-emerald-700 font-heading font-bold text-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span>Play Again</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCelebration(false)}
                  className="w-full sm:w-auto min-h-[52px] px-5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-base transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
                >
                  See Garden
                </button>
              </div>
            </div>
          </div>
        )}
      </GameFullscreenContainer>
    </div>
  );
};
