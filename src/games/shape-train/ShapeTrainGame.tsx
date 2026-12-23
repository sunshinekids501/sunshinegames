import React, { useState, useEffect, useRef, useCallback } from 'react';
import { UserStats, Sticker } from '../../types/game';
import {
  GameMode,
  DifficultyLevel,
  ShapeType,
  ColorType,
  PatternRound,
  AnswerChoice,
  generatePatternRound,
  getColorDef,
  getShapeDef
} from './trainData';
import { trainAudio } from './trainAudio';
import { TrainShape, LocomotiveEngine, TrainCarriage, RailroadTracks } from './TrainGraphics';
import { REWARD_STICKERS } from '../letties/wordData';
import { speak, stopSpeech } from '../../utils/speech';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  RotateCcw,
  Volume2,
  VolumeX,
  Music,
  Star,
  Trophy,
  Play
} from 'lucide-react';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';

interface ShapeTrainGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound?: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

type TrainStatus =
  | 'offscreen_right'
  | 'entering'
  | 'waiting_input'
  | 'correct_placed'
  | 'departing';

interface DragState {
  choice: AnswerChoice;
  x: number;
  y: number;
}

const TRAINS_PER_STATION = 5;

export const ShapeTrainGame: React.FC<ShapeTrainGameProps> = ({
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

  // Mode and difficulty
  const [selectedMode, setSelectedMode] = useState<GameMode>('shape_pattern');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');

  // Round challenge
  const [currentRound, setCurrentRound] = useState<PatternRound>(() =>
    generatePatternRound('shape_pattern', 'easy')
  );

  // Train animation state
  const [trainStatus, setTrainStatus] = useState<TrainStatus>('offscreen_right');
  const [filledCarriage, setFilledCarriage] = useState<{ shape: ShapeType; color: ColorType } | null>(null);
  const [isShakingTarget, setIsShakingTarget] = useState<boolean>(false);
  const [isBlinking, setIsBlinking] = useState<boolean>(false);
  const [trainsCompletedCount, setTrainsCompletedCount] = useState<number>(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [showStationModal, setShowStationModal] = useState<boolean>(false);

  // Pointer drag state (works seamlessly on touch screens & desktop mice)
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [isDragOverEmpty, setIsDragOverEmpty] = useState<boolean>(false);

  // Music toggle
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Feedback prompt & banner
  const [feedbackText, setFeedbackText] = useState<string>('Load the right shape onto the train!');
  const [unlockedSticker, setUnlockedSticker] = useState<Sticker | null>(null);

  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  // Keep latest stats & handlers in refs for clean async/timeout callbacks
  const statsRef = useRef<UserStats>(stats);
  statsRef.current = stats;

  const timeoutsRef = useRef<number[]>([]);
  const registerTimeout = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(() => {
      timeoutsRef.current = timeoutsRef.current.filter(t => t !== id);
      fn();
    }, delayMs);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(id => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  // Auto-dismiss unlocked sticker toast so it doesn't obscure bottom choices on mobile
  useEffect(() => {
    if (!unlockedSticker) return;
    const id = window.setTimeout(() => setUnlockedSticker(null), 4500);
    return () => window.clearTimeout(id);
  }, [unlockedSticker]);

  // Eyes blinking timer
  useEffect(() => {
    const blinkInterval = window.setInterval(() => {
      setIsBlinking(true);
      registerTimeout(() => setIsBlinking(false), 200);
    }, 3800);
    return () => window.clearInterval(blinkInterval);
  }, [registerTimeout]);

  // Background music management
  useEffect(() => {
    if (stats.soundEnabled && isMusicEnabled) {
      trainAudio.startBackgroundMusic(true, true);
    } else {
      trainAudio.stopBackgroundMusic();
    }
    return () => {
      trainAudio.stopBackgroundMusic();
    };
  }, [stats.soundEnabled, isMusicEnabled]);

  // Train Entrance sequence (drives in forward from right -> center)
  const startTrainEntrance = useCallback(
    (round: PatternRound) => {
      clearAllTimeouts();
      setTrainStatus('offscreen_right');
      setFilledCarriage(null);
      setSelectedChoiceId(null);
      setIsShakingTarget(false);
      setDragState(null);
      setIsDragOverEmpty(false);
      setFeedbackText(round.instruction);

      trainAudio.playTrainWhistle(soundEnabledRef.current);
      trainAudio.playChuff(soundEnabledRef.current);

      registerTimeout(() => {
        setTrainStatus('entering');
      }, 50);

      registerTimeout(() => {
        setTrainStatus('waiting_input');
        speak(round.speakInstruction, { enabled: soundEnabledRef.current });
      }, 800);
    },
    [clearAllTimeouts, registerTimeout]
  );

  // Initial mount greeting & unmount cleanup
  useEffect(() => {
    startTrainEntrance(currentRound);
    return () => {
      clearAllTimeouts();
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch Mode or Difficulty handler
  const handleConfigChange = (newMode: GameMode, newDiff: DifficultyLevel) => {
    setShowStationModal(false);
    setSelectedMode(newMode);
    setDifficulty(newDiff);
    const newRound = generatePatternRound(newMode, newDiff);
    setCurrentRound(newRound);
    startTrainEntrance(newRound);
  };

  // Replay current round or generate fresh train
  const handleRestartRound = () => {
    setShowStationModal(false);
    const freshRound = generatePatternRound(selectedMode, difficulty);
    setCurrentRound(freshRound);
    startTrainEntrance(freshRound);
  };

  // Play Again from start of session
  const handlePlayAgainFromStart = () => {
    setShowStationModal(false);
    setTrainsCompletedCount(0);
    setDifficulty('easy');
    const freshRound = generatePatternRound(selectedMode, 'easy');
    setCurrentRound(freshRound);
    startTrainEntrance(freshRound);
  };

  // Continue riding to the next 5-train station
  const handleContinueRiding = () => {
    setShowStationModal(false);
    const nextRound = generatePatternRound(selectedMode, difficulty);
    setCurrentRound(nextRound);
    startTrainEntrance(nextRound);
  };

  // Submit an answer choice into the empty carriage
  const handleSubmitChoice = useCallback(
    (choice: AnswerChoice) => {
      if (trainStatus !== 'waiting_input') return;

      setSelectedChoiceId(choice.id);

      if (choice.isCorrect) {
        setFilledCarriage({ shape: choice.shape, color: choice.color });
        setTrainStatus('correct_placed');
        setFeedbackText('Super job! You found the right one!');

        trainAudio.playCorrectChime(soundEnabledRef.current);

        try {
          confetti({
            particleCount: 55,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {
          // Ignore confetti errors on constrained devices
        }

        const praises = [
          'Great job!',
          'Choo choo! You did it!',
          'Super pattern!',
          'Right on track!',
          'All aboard!'
        ];
        const randomPraise = praises[Math.floor(Math.random() * praises.length)];
        speak(randomPraise, { enabled: soundEnabledRef.current });

        const nextCompleted = trainsCompletedCount + 1;
        setTrainsCompletedCount(nextCompleted);

        const currentStats = statsRef.current;
        const updatedStickers = [...currentStats.earnedStickers];
        if (nextCompleted % 3 === 0) {
          const unearned = REWARD_STICKERS.filter(s => !currentStats.earnedStickers.includes(s.id));
          if (unearned.length > 0) {
            const newlyUnlocked = unearned[0];
            updatedStickers.push(newlyUnlocked.id);
            setUnlockedSticker(newlyUnlocked);
          }
        }

        onUpdateStats({
          score: currentStats.score + 25,
          wordsCompleted: currentStats.wordsCompleted + 1,
          earnedStickers: updatedStickers
        });

        // Departure sequence after short celebration
        registerTimeout(() => {
          setTrainStatus('departing');
          trainAudio.playDepartureFanfare(soundEnabledRef.current);
          speak('Train departing! All aboard!', { enabled: soundEnabledRef.current });

          // Progressive difficulty scaling (no pressure)
          let nextDiff = difficulty;
          if (difficulty === 'easy' && nextCompleted >= 3) {
            nextDiff = 'medium';
            setDifficulty('medium');
          } else if (difficulty === 'medium' && nextCompleted >= 7) {
            nextDiff = 'hard';
            setDifficulty('hard');
          }

          registerTimeout(() => {
            if (nextCompleted % TRAINS_PER_STATION === 0) {
              setShowStationModal(true);
            } else {
              const nextRound = generatePatternRound(selectedMode, nextDiff);
              setCurrentRound(nextRound);
              startTrainEntrance(nextRound);
            }
          }, 1150);
        }, 1250);
      } else {
        // Incorrect answer - gentle encouragement
        setIsShakingTarget(true);
        trainAudio.playEncouragement(soundEnabledRef.current);

        const encouragements = [
          "Let's try again!",
          'Almost! Try another one!',
          'You can do it!',
          'Give another shape a try!'
        ];
        const encouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
        setFeedbackText(encouragement);
        speak(encouragement, { enabled: soundEnabledRef.current });

        registerTimeout(() => {
          setIsShakingTarget(false);
          setSelectedChoiceId(null);
        }, 700);
      }
    },
    [trainStatus, trainsCompletedCount, difficulty, selectedMode, onUpdateStats, registerTimeout, startTrainEntrance]
  );

  // Check if pointer coordinates hit the empty carriage drop zone (with generous touch padding)
  const isPointerOverDropZone = useCallback((clientX: number, clientY: number): boolean => {
    const dropEl = document.querySelector('[data-train-drop-zone="true"]');
    if (!dropEl) return false;
    const rect = dropEl.getBoundingClientRect();
    const pad = 22;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  }, []);

  // Unified pointer drag + tap handler for choice cards (works on iPhone, iPad, Android, and desktop)
  const handleChoicePointerDown = (e: React.PointerEvent, choice: AnswerChoice) => {
    if (trainStatus !== 'waiting_input') return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const startX = e.clientX;
    const startY = e.clientY;
    let dragging = false;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (!dragging && Math.hypot(dx, dy) > 10) {
        dragging = true;
      }
      if (dragging) {
        setDragState({
          choice,
          x: moveEvent.clientX,
          y: moveEvent.clientY
        });
        setIsDragOverEmpty(isPointerOverDropZone(moveEvent.clientX, moveEvent.clientY));
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      cleanup();
      if (dragging) {
        const hit = isPointerOverDropZone(upEvent.clientX, upEvent.clientY);
        setDragState(null);
        setIsDragOverEmpty(false);
        if (hit) {
          handleSubmitChoice(choice);
        }
      } else {
        // Tap behavior:
        // 1st tap selects the choice and highlights the empty carriage ("Tap Here!");
        // tapping the empty carriage OR tapping the selected choice again submits it.
        if (selectedChoiceId === choice.id) {
          handleSubmitChoice(choice);
        } else {
          setSelectedChoiceId(choice.id);
          const colorLabel = getColorDef(choice.color).label;
          const shapeLabel = getShapeDef(choice.shape).label;
          setFeedbackText(`Now tap the ? carriage to load ${colorLabel} ${shapeLabel}!`);
        }
      }
    };

    const onPointerCancel = () => {
      cleanup();
      setDragState(null);
      setIsDragOverEmpty(false);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
  };

  // Read pattern aloud when child taps "Hear Pattern"
  const handleReadPatternAloud = () => {
    if (currentRound.mode === 'shape_match') {
      speak(currentRound.speakInstruction, { enabled: soundEnabledRef.current });
      return;
    }
    let text = '';
    currentRound.carriages.forEach((c, idx) => {
      if (idx === currentRound.emptyIndex) {
        text += '... What comes next?';
      } else {
        const shapeName = getShapeDef(c.shape).label;
        const colorName = getColorDef(c.color).label;
        if (selectedMode === 'color_pattern') {
          text += `${colorName}, `;
        } else {
          text += `${shapeName}, `;
        }
      }
    });
    speak(text, { enabled: soundEnabledRef.current });
  };

  const stationProgress = trainsCompletedCount % TRAINS_PER_STATION;

  // Train transform classes: Locomotive faces LEFT, so it enters from RIGHT and departs forward to LEFT.
  const trainTransformClass =
    trainStatus === 'offscreen_right'
      ? 'translate-x-full opacity-0 transition-none'
      : trainStatus === 'entering'
      ? 'translate-x-0 opacity-100 transition-all duration-700 ease-out'
      : trainStatus === 'departing'
      ? '-translate-x-full opacity-0 transition-all duration-1000 ease-in'
      : 'translate-x-0 opacity-100 transition-all duration-500 ease-out';

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 select-none flex flex-col font-['Quicksand',sans-serif]">
      {/* Top Bar Header & HUD */}
      <div className="bg-white rounded-3xl p-3 sm:p-4 md:p-5 shadow-md border-2 border-amber-200 mb-3 sm:mb-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Back to Hub + Title */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              clearAllTimeouts();
              stopSpeech();
              trainAudio.stopBackgroundMusic();
              onBackToHub();
            }}
            className="min-h-[44px] flex items-center gap-1.5 px-3 sm:px-4 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm shadow-sm transition-transform active:scale-95 cursor-pointer border border-amber-300 shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Games Hub</span>
            <span className="sm:hidden">Games</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl shrink-0" aria-hidden="true">🚂</span>
              <h1 className="text-base sm:text-xl md:text-2xl font-heading font-bold text-slate-800 truncate">
                Shape &amp; Pattern Train
              </h1>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Fill the empty carriage with the right shape or color!
            </p>
          </div>
        </div>

        {/* Center: Score + Trains Completed */}
        <div className="flex items-center gap-3 sm:gap-4 bg-amber-50 px-3 sm:px-5 py-1.5 sm:py-2 rounded-2xl border border-amber-200 order-3 sm:order-2 w-full sm:w-auto justify-around sm:justify-center">
          <div className="flex items-center gap-1.5 sm:flex-col sm:gap-0 sm:text-center">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">
              Score
            </span>
            <span className="text-lg sm:text-2xl md:text-3xl font-heading font-bold text-amber-600 flex items-center gap-1 justify-center tabular-nums">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-500 text-amber-500" />
              <span>{stats.score}</span>
            </span>
          </div>

          <div className="h-6 sm:h-8 w-px bg-amber-200" />

          <div className="flex items-center gap-1.5 sm:flex-col sm:gap-0 sm:text-center">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Trains
            </span>
            <span className="text-lg sm:text-2xl font-heading font-bold text-slate-800 tabular-nums">
              {trainsCompletedCount}
            </span>
          </div>
        </div>

        {/* Right: Music, Sound & Refresh controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsMusicEnabled(!isMusicEnabled)}
            className={`min-h-[44px] min-w-[44px] rounded-2xl border transition-colors cursor-pointer flex items-center justify-center ${
              isMusicEnabled && stats.soundEnabled
                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-emerald-300'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-400 border-slate-300'
            }`}
            title={isMusicEnabled ? 'Train Music Playing' : 'Train Music Off'}
            aria-label="Toggle train music"
          >
            <Music className="w-5 h-5" />
          </button>

          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className={`min-h-[44px] min-w-[44px] rounded-2xl border transition-colors cursor-pointer flex items-center justify-center ${
                stats.soundEnabled
                  ? 'bg-amber-100 hover:bg-amber-200 text-amber-800 border-amber-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-400 border-slate-300'
              }`}
              title={stats.soundEnabled ? 'Sound On' : 'Sound Muted'}
              aria-label="Toggle sound"
            >
              {stats.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          )}

          <button
            type="button"
            onClick={handleRestartRound}
            className="min-h-[44px] min-w-[44px] bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl border border-amber-300 transition-transform active:scale-95 cursor-pointer flex items-center justify-center"
            title="New Train"
            aria-label="New train"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Mode & Difficulty Selector Toolbar */}
      <div className="bg-white rounded-3xl p-3 md:p-4 shadow-sm border-2 border-amber-200 mb-4 flex flex-wrap items-center justify-between gap-3">
        {/* Game Mode Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-amber-50 rounded-2xl border border-amber-200">
          <button
            onClick={() => handleConfigChange('shape_pattern', difficulty)}
            className={`px-3.5 py-2 rounded-xl font-heading font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedMode === 'shape_pattern'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            <span>🔺</span>
            <span>Shape Patterns</span>
          </button>

          <button
            onClick={() => handleConfigChange('color_pattern', difficulty)}
            className={`px-3.5 py-2 rounded-xl font-heading font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedMode === 'color_pattern'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            <span>🎨</span>
            <span>Color Patterns</span>
          </button>

          <button
            onClick={() => handleConfigChange('shape_match', difficulty)}
            className={`px-3.5 py-2 rounded-xl font-heading font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedMode === 'shape_match'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            <span>🔍</span>
            <span>Shape Match</span>
          </button>
        </div>

        {/* Difficulty Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:inline mr-1">
            Level:
          </span>
          <button
            onClick={() => handleConfigChange(selectedMode, 'easy')}
            className={`px-3 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer border ${
              difficulty === 'easy'
                ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Easy 🐣
          </button>

          <button
            onClick={() => handleConfigChange(selectedMode, 'medium')}
            className={`px-3 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer border ${
              difficulty === 'medium'
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Medium 🚂
          </button>

          <button
            onClick={() => handleConfigChange(selectedMode, 'hard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer border ${
              difficulty === 'hard'
                ? 'bg-purple-500 text-white border-purple-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Hard 🌟
          </button>
        </div>
      </div>

      {/* Main Train Arena Card */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`${stats.score} pts · Trains ${trainsCompletedCount}`}
        backgroundClass="bg-sky-100"
        overlayBar={false}
      >
        <div
          className={`relative w-full shadow-xl border-emerald-200 bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 flex flex-col justify-between gap-4 sm:gap-5 ${
            isFullscreen
              ? 'flex-1 min-h-0 rounded-2xl border-2 p-2.5 sm:p-4 overflow-y-auto overflow-x-hidden'
              : 'rounded-3xl overflow-hidden border-4 p-3 sm:p-4 md:p-6 min-h-[480px] sm:min-h-[520px]'
          }`}
        >
        {/* Playful Background Hills & Sky Scenery */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-4 right-10 text-5xl animate-bounce-gentle opacity-80">
            ☀️
          </div>
          <div className="absolute top-8 left-14 text-4xl opacity-50 animate-float">
            ☁️
          </div>
          <div className="absolute top-16 left-1/2 text-3xl opacity-40 animate-float" style={{ animationDelay: '1.8s' }}>
            ☁️
          </div>
          <div className="absolute bottom-12 -left-10 -right-10 h-32 bg-emerald-200/50 rounded-[50%] pointer-events-none" />
          <div className="absolute bottom-10 left-1/4 w-3/4 h-28 bg-emerald-300/40 rounded-[50%] pointer-events-none" />
          <div className="absolute bottom-9 left-10 text-xl opacity-70">🌼</div>
          <div className="absolute bottom-9 left-36 text-xl opacity-70">🌸</div>
          <div className="absolute bottom-9 right-20 text-xl opacity-70">🌻</div>
        </div>

        {/* Challenge Instruction Prompt Banner */}
        <div className="relative z-20 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md px-4 sm:px-5 py-3 rounded-2xl shadow-md border-2 border-amber-300 mx-auto max-w-2xl w-full">
          <div className="flex items-center gap-3 min-w-0">
            {currentRound.mode === 'shape_match' ? (
              <div className="shrink-0 p-1.5 bg-amber-50 rounded-xl border-2 border-amber-300 shadow-inner">
                <TrainShape
                  shape={currentRound.correctAnswer.shape}
                  color={currentRound.correctAnswer.color}
                  size={40}
                  isGlowing={true}
                />
              </div>
            ) : (
              <span className="text-3xl animate-bounce-gentle shrink-0">🚂</span>
            )}
            <div className="min-w-0">
              <p className="font-heading font-bold text-slate-800 text-sm sm:text-base md:text-lg leading-tight">
                {feedbackText}
              </p>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <p className="text-[11px] font-bold text-amber-700">
                  {currentRound.mode === 'shape_match' ? 'Match the shape' : `Pattern: ${currentRound.patternType}`}
                  {' · '}Drag or tap to load
                </p>
                <div className="flex items-center gap-1" aria-label="Station progress">
                  {Array.from({ length: TRAINS_PER_STATION }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        i < stationProgress ? 'bg-emerald-500' : 'bg-amber-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleReadPatternAloud}
            className="flex items-center gap-1.5 px-3 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl font-heading font-bold text-xs transition-transform active:scale-95 cursor-pointer border border-amber-300 shrink-0"
            title="Hear instruction"
          >
            <Volume2 className="w-4 h-4 text-amber-700" />
            <span className="hidden sm:inline">Hear It</span>
          </button>
        </div>

        {/* The Animated Train Stage */}
        <div className="relative z-10 my-auto pt-8 pb-2 overflow-x-auto no-scrollbar">
          <div className={`mx-auto w-max px-3 flex items-end ${trainTransformClass}`}>
            {/* The Locomotive Engine (faces left, pulls carriages to its right) */}
            <LocomotiveEngine
              isMoving={trainStatus === 'entering' || trainStatus === 'departing'}
              isBlinking={isBlinking}
              isHappy={trainStatus === 'correct_placed'}
              isCelebrating={trainStatus === 'correct_placed' || trainStatus === 'departing'}
            />

            {/* Carriages */}
            <div className="flex items-end -ml-2">
              {currentRound.carriages.map((car, idx) => {
                const isThisCarEmpty = idx === currentRound.emptyIndex;
                const isLoadedNow = isThisCarEmpty && filledCarriage !== null;

                const displayItem = isLoadedNow
                  ? { shape: filledCarriage.shape, color: filledCarriage.color, isEmpty: false }
                  : car;

                return (
                  <TrainCarriage
                    key={car.id}
                    index={idx}
                    item={displayItem}
                    isTargetActive={isThisCarEmpty && !isLoadedNow}
                    isDragOver={isThisCarEmpty && !isLoadedNow && isDragOverEmpty}
                    hasSelectedChoice={isThisCarEmpty && !isLoadedNow && selectedChoiceId !== null}
                    isShaking={isThisCarEmpty && isShakingTarget}
                    onClickCarriage={() => {
                      if (!isThisCarEmpty || isLoadedNow || trainStatus !== 'waiting_input') return;
                      if (selectedChoiceId) {
                        const chosen = currentRound.choices.find(c => c.id === selectedChoiceId);
                        if (chosen) handleSubmitChoice(chosen);
                      } else {
                        setFeedbackText('Tap or drag one of the shapes below!');
                        speak('Pick a shape below!', { enabled: soundEnabledRef.current });
                      }
                    }}
                    onDropItem={(shape, color) => {
                      const matchedChoice = currentRound.choices.find(
                        c => c.shape === shape && c.color === color
                      );
                      if (matchedChoice) {
                        handleSubmitChoice(matchedChoice);
                      }
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Railroad Steel Tracks */}
          <div className="w-full mt-1">
            <RailroadTracks />
          </div>
        </div>

        {/* Bottom: Answer Choices Deck */}
        <div className="relative z-20 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg border-2 border-amber-300 max-w-xl mx-auto w-full mt-2">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-heading font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
              <span>👉</span>
              <span>
                {selectedChoiceId
                  ? 'Now Tap the ? Carriage (or Tap Again):'
                  : 'Drag to ? Carriage or Tap to Pick:'}
              </span>
            </h3>
            <span className="text-[11px] font-bold text-slate-500">
              {currentRound.choices.length} Choices
            </span>
          </div>

          {/* Choice Cards */}
          <div
            className={`grid gap-2.5 sm:gap-3 ${
              currentRound.choices.length === 2
                ? 'grid-cols-2 max-w-sm mx-auto'
                : currentRound.choices.length === 3
                ? 'grid-cols-3'
                : 'grid-cols-2 sm:grid-cols-4'
            }`}
          >
            {currentRound.choices.map((choice) => {
              const shapeDef = getShapeDef(choice.shape);
              const colorDef = getColorDef(choice.color);
              const isSelected = selectedChoiceId === choice.id;
              const isBeingDragged = dragState?.choice.id === choice.id;

              return (
                <button
                  type="button"
                  key={choice.id}
                  onPointerDown={(e) => handleChoicePointerDown(e, choice)}
                  disabled={trainStatus !== 'waiting_input'}
                  className={`p-3 min-h-[104px] rounded-2xl border-2 flex flex-col items-center justify-center transition-all cursor-grab active:cursor-grabbing touch-none ${
                    isBeingDragged
                      ? 'opacity-40 scale-95 border-amber-400 bg-amber-50'
                      : isSelected
                      ? 'bg-amber-100 border-amber-500 shadow-lg scale-105 ring-2 ring-amber-400'
                      : 'bg-amber-50/70 hover:bg-amber-100/80 border-amber-200 hover:border-amber-300 hover:scale-105 active:scale-95 shadow-sm'
                  }`}
                >
                  <TrainShape shape={choice.shape} color={choice.color} size={54} />
                  <span className="text-xs font-heading font-bold text-slate-800 mt-1.5">
                    {colorDef.label} {shapeDef.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Station Reached Celebration Modal (Short ~2-min Round Milestone) */}
        {showStationModal && (
          <div className="absolute inset-0 z-40 bg-sky-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl border-4 border-amber-300 animate-bounce-gentle">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-300 text-5xl mb-3">
                🏁
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-800 mb-1">
                Station Reached!
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                Awesome conductor work! You loaded {TRAINS_PER_STATION} trains in a row!
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-amber-50 rounded-2xl p-3 border border-amber-200">
                  <span className="text-[11px] font-bold text-amber-700 uppercase block">
                    Total Trains
                  </span>
                  <span className="text-2xl font-heading font-bold text-slate-800">
                    {trainsCompletedCount} 🚂
                  </span>
                </div>
                <div className="bg-emerald-50 rounded-2xl p-3 border border-emerald-200">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase block">
                    Total Score
                  </span>
                  <span className="text-2xl font-heading font-bold text-emerald-600">
                    {stats.score} ⭐
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  onClick={handleContinueRiding}
                  className="w-full py-3.5 px-6 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-heading font-bold text-base shadow-md transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Keep Riding!</span>
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={handlePlayAgainFromStart}
                    className="py-2.5 px-4 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm border border-amber-300 transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Play Again</span>
                  </button>
                  <button
                    onClick={() => {
                      clearAllTimeouts();
                      stopSpeech();
                      trainAudio.stopBackgroundMusic();
                      onBackToHub();
                    }}
                    className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-heading font-bold text-sm border border-slate-200 transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span>Games Hub</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </GameFullscreenContainer>

      {/* Floating Ghost Shape while Dragging (Touch & Mouse) */}
      {dragState && (
        <div
          className="fixed pointer-events-none z-50"
          style={{
            left: dragState.x,
            top: dragState.y,
            transform: 'translate(-50%, -50%) scale(1.15)'
          }}
        >
          <TrainShape
            shape={dragState.choice.shape}
            color={dragState.choice.color}
            size={68}
            isGlowing={true}
          />
        </div>
      )}

      {/* Unlocked Sticker Award Toast */}
      {unlockedSticker && (
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3 right-3 sm:left-auto sm:right-6 z-50 bg-white rounded-3xl p-4 shadow-2xl border-4 border-amber-300 flex items-center gap-3 animate-bounce-gentle sm:max-w-sm">
          <span className="text-4xl">{unlockedSticker.emoji}</span>
          <div>
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
              ⭐ New Sticker Unlocked!
            </span>
            <p className="font-heading font-bold text-slate-800 text-sm">
              {unlockedSticker.name}
            </p>
          </div>
          <button
            onClick={() => {
              setUnlockedSticker(null);
              onOpenStickers();
            }}
            className="ml-auto min-h-[44px] px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold font-heading cursor-pointer shadow shrink-0"
          >
            View
          </button>
        </div>
      )}
    </div>
  );
};
