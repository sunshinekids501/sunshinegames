import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Check,
  Home,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX
} from 'lucide-react';
import { UserStats } from '../../types/game';
import { speak, stopSpeech } from '../../utils/speech';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';
import { AnimalIllustration } from '../animal-detective/gardenGraphics';
import {
  BRIDGE_LEVELS,
  BridgeLevel,
  BridgePlacements,
  PIECE_META,
  PlacementHint,
  SnapCandidate,
  findBestSnapSlot,
  getLevelSegments,
  getPieceById,
  getSmartBridgeHint,
  isBridgeComplete,
  placePiece,
  removePlacement
} from './bridgeEngine';
import {
  BridgePieceSvg,
  DestinationSvg,
  RiverPillarSvg,
  WaterGapSilhouette
} from './bridgeGraphics';
import { bridgeAudio } from './bridgeAudio';

interface BuildABridgeGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
}

interface DragState {
  pieceId: string;
  origin: 'tray' | 'bridge';
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  hasMoved: boolean;
}

const COMPLETED_STORAGE_KEY = 'tinytots_build_bridge_completed';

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

function saveCompletedLevels(ids: number[]): void {
  try {
    localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

function friendlyMismatchMessage(
  level: BridgeLevel,
  pieceId: string,
  reason?: SnapCandidate['reason']
): string {
  const piece = getPieceById(level, pieceId);
  if (!piece) return 'Try another spot!';
  const label = PIECE_META[piece.type].label.toLowerCase();
  if (reason === 'occupied') {
    return 'Something is already there! Try an empty spot.';
  }
  if (piece.length === 2) {
    return `That ${label} needs a matching wide spot!`;
  }
  return `Try matching the ${label} to its shape in the water!`;
}

export const BuildABridgeGame: React.FC<BuildABridgeGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub
}) => {
  const [completedLevels, setCompletedLevels] = useState<number[]>(loadCompletedLevels);
  const [levelIndex, setLevelIndex] = useState<number>(() => {
    const done = loadCompletedLevels();
    const firstOpen = BRIDGE_LEVELS.findIndex(lvl => !done.includes(lvl.id));
    return firstOpen === -1 ? 0 : firstOpen;
  });

  const level: BridgeLevel = BRIDGE_LEVELS[levelIndex] || BRIDGE_LEVELS[0];
  const segments = getLevelSegments(level);

  const [placements, setPlacements] = useState<BridgePlacements>({});
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [activeHint, setActiveHint] = useState<PlacementHint | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [snapPreview, setSnapPreview] = useState<SnapCandidate | null>(null);
  const [feedback, setFeedback] = useState<string>(level.prompt);
  const [isCrossing, setIsCrossing] = useState<boolean>(false);
  const [animalStep, setAnimalStep] = useState<number>(-1); // -1 = left bank, 0..n-1 = slots, n = right bank
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  const statsRef = useRef<UserStats>(stats);
  statsRef.current = stats;

  const placementsRef = useRef<BridgePlacements>(placements);
  placementsRef.current = placements;

  const levelRef = useRef<BridgeLevel>(level);
  levelRef.current = level;

  const dragRef = useRef<DragState | null>(dragState);
  dragRef.current = dragState;

  const snapRef = useRef<SnapCandidate | null>(snapPreview);
  snapRef.current = snapPreview;

  const introSpokenRef = useRef<boolean>(false);

  const clearTimers = useCallback(() => {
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

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (!introSpokenRef.current) {
      introSpokenRef.current = true;
      speak(level.prompt, { enabled: soundEnabledRef.current });
    }
    return () => {
      clearTimers();
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadLevel = useCallback(
    (nextIdx: number, speakPrompt = true) => {
      clearTimers();
      stopSpeech();
      const target = BRIDGE_LEVELS[nextIdx] || BRIDGE_LEVELS[0];
      setLevelIndex(nextIdx);
      setPlacements({});
      setSelectedPieceId(null);
      setActiveHint(null);
      setDragState(null);
      setSnapPreview(null);
      setIsCrossing(false);
      setAnimalStep(-1);
      setShowCelebration(false);
      setFeedback(target.prompt);
      if (speakPrompt) {
        speak(target.prompt, { enabled: soundEnabledRef.current });
      }
    },
    [clearTimers]
  );

  const handleRestartLevel = () => {
    bridgeAudio.playReturn(soundEnabledRef.current);
    loadLevel(levelIndex, false);
  };

  const triggerCrossingCelebration = useCallback(
    (finishedLevel: BridgeLevel) => {
      setIsCrossing(true);
      setSelectedPieceId(null);
      setActiveHint(null);
      setFeedback(`Yay! Watch the ${finishedLevel.animal} cross the bridge!`);

      const totalSteps = finishedLevel.slots.length;
      for (let step = 0; step <= totalSteps; step++) {
        schedule(() => {
          setAnimalStep(step);
          bridgeAudio.playHop(step, soundEnabledRef.current);
        }, 260 + step * 260);
      }

      const finishMs = 260 + (totalSteps + 1) * 260 + 180;
      schedule(() => {
        bridgeAudio.playCelebration(soundEnabledRef.current);
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.55 },
          colors: ['#FBBF24', '#34D399', '#38BDF8', '#FB7185', '#A78BFA']
        });
        speak(`Hooray! The ${finishedLevel.animal} made it safely across!`, {
          enabled: soundEnabledRef.current
        });
        setShowCelebration(true);

        setCompletedLevels(prev => {
          if (prev.includes(finishedLevel.id)) return prev;
          const updated = [...prev, finishedLevel.id];
          saveCompletedLevels(updated);
          onUpdateStats({
            score: statsRef.current.score + 15,
            wordsCompleted: statsRef.current.wordsCompleted + 1
          });
          return updated;
        });
      }, finishMs);
    },
    [onUpdateStats, schedule]
  );

  const attemptPlace = useCallback(
    (pieceId: string, startSlot: number) => {
      const curLevel = levelRef.current;
      const curPlacements = placementsRef.current;
      const result = placePiece(curLevel, curPlacements, pieceId, startSlot);
      const piece = getPieceById(curLevel, pieceId);

      if (!result.placed || !piece) {
        bridgeAudio.playReturn(soundEnabledRef.current);
        setFeedback(friendlyMismatchMessage(curLevel, pieceId, result.reason));
        return false;
      }

      setPlacements(result.placements);
      setSelectedPieceId(null);
      setActiveHint(null);
      bridgeAudio.playSnap(piece.type, soundEnabledRef.current);

      if (isBridgeComplete(curLevel, result.placements)) {
        triggerCrossingCelebration(curLevel);
      } else {
        setFeedback(`Nice fit! Keep building the bridge.`);
      }
      return true;
    },
    [triggerCrossingCelebration]
  );

  // Global Pointer Listeners for silky-smooth Touch + Mouse Drag-and-Drop
  useEffect(() => {
    if (!dragState) return;

    const handleMove = (e: PointerEvent) => {
      const cur = dragRef.current;
      if (!cur) return;

      const dx = e.clientX - cur.startX;
      const dy = e.clientY - cur.startY;
      const moved = cur.hasMoved || Math.hypot(dx, dy) > 6;

      setDragState(prev =>
        prev
          ? {
              ...prev,
              currentX: e.clientX,
              currentY: e.clientY,
              hasMoved: moved
            }
          : null
      );

      if (!moved || !trackRef.current) {
        setSnapPreview(null);
        return;
      }

      const rect = trackRef.current.getBoundingClientRect();
      const nearVertically = e.clientY >= rect.top - 96 && e.clientY <= rect.bottom + 96;
      const nearHorizontally = e.clientX >= rect.left - 48 && e.clientX <= rect.right + 48;

      if (!nearVertically || !nearHorizontally) {
        setSnapPreview(null);
        return;
      }

      const curLevel = levelRef.current;
      const fracSlot = ((e.clientX - rect.left) / rect.width) * curLevel.slots.length;
      const candidate = findBestSnapSlot(
        curLevel,
        placementsRef.current,
        cur.pieceId,
        fracSlot
      );
      setSnapPreview(candidate);
    };

    const handleUp = () => {
      const cur = dragRef.current;
      const snap = snapRef.current;
      setDragState(null);
      setSnapPreview(null);

      if (!cur) return;

      if (!cur.hasMoved) {
        // Quick tap fallback for 4-year-olds!
        if (cur.origin === 'bridge') {
          setPlacements(prev => removePlacement(prev, cur.pieceId));
          bridgeAudio.playReturn(soundEnabledRef.current);
          setFeedback('Moved piece back to the tray.');
        } else {
          setSelectedPieceId(prev => {
            const next = prev === cur.pieceId ? null : cur.pieceId;
            if (next) {
              const p = getPieceById(levelRef.current, next);
              if (p) {
                setFeedback(`Now tap the glowing ${PIECE_META[p.type].label.toLowerCase()} spot!`);
              }
              bridgeAudio.playPickup(soundEnabledRef.current);
            }
            return next;
          });
        }
        return;
      }

      // Real drag released
      if (snap && snap.valid) {
        attemptPlace(cur.pieceId, snap.slotIndex);
      } else if (cur.origin === 'bridge') {
        // Dropped outside or invalid -> gently return placed piece back to tray
        setPlacements(prev => removePlacement(prev, cur.pieceId));
        bridgeAudio.playReturn(soundEnabledRef.current);
        setFeedback('Piece moved back to the tray.');
      } else if (snap && !snap.valid) {
        bridgeAudio.playReturn(soundEnabledRef.current);
        setFeedback(friendlyMismatchMessage(levelRef.current, cur.pieceId, snap.reason));
      } else {
        bridgeAudio.playReturn(soundEnabledRef.current);
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [dragState !== null, attemptPlace]);

  const startPieceDrag = (
    e: React.PointerEvent,
    pieceId: string,
    origin: 'tray' | 'bridge'
  ) => {
    if (isCrossing || showCelebration) return;
    e.preventDefault();
    bridgeAudio.playPickup(soundEnabledRef.current);
    setDragState({
      pieceId,
      origin,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
      hasMoved: false
    });
  };

  const handleSegmentTap = (segmentStart: number) => {
    if (isCrossing || showCelebration || !selectedPieceId) return;
    attemptPlace(selectedPieceId, segmentStart);
  };

  const handleHint = () => {
    if (isCrossing || showCelebration) return;
    const hint = getSmartBridgeHint(level, placements);
    if (!hint) return;
    setActiveHint(hint);
    setSelectedPieceId(hint.pieceId);
    setFeedback(hint.message);
    bridgeAudio.playHint(soundEnabledRef.current);
    speak(hint.message, { enabled: soundEnabledRef.current });
  };

  const handleNextLevel = () => {
    const nextIdx = (levelIndex + 1) % BRIDGE_LEVELS.length;
    loadLevel(nextIdx, true);
  };

  const handleBackHome = () => {
    clearTimers();
    stopSpeech();
    onBackToHub();
  };

  const slotCount = level.slots.length;
  const unplacedTrayPieces = level.trayPieces.filter(
    p => !(p.id in placements)
  );
  const draggedPiece = dragState ? getPieceById(level, dragState.pieceId) : undefined;
  const isLastLevel = levelIndex === BRIDGE_LEVELS.length - 1;

  // Compute animal's horizontal position along the river scene:
  // Left bank center = 9%, bridge slot i center mapped across 18%..82%, right bank center = 91%
  const animalLeftPct =
    animalStep < 0
      ? 9
      : animalStep >= slotCount
      ? 91
      : 18 + ((animalStep + 0.5) / slotCount) * 64;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 pb-8">
      {/* Compact Arcade Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4 bg-white/95 px-3 sm:px-4 py-2.5 sm:py-3 rounded-3xl border border-sky-200 shadow-sm">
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
          <h1 className="font-heading font-bold text-lg sm:text-xl text-sky-950 whitespace-nowrap">
            Build a Bridge
          </h1>
          <span className="text-xs font-heading font-bold text-sky-700 whitespace-nowrap">
            · {level.difficultyLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className={`min-h-[44px] min-w-[44px] px-2.5 sm:px-3 rounded-2xl font-heading font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              stats.soundEnabled
                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
            aria-label={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
            title={stats.soundEnabled ? 'Mute sound' : 'Turn sound on'}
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
            onClick={handleRestartLevel}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            aria-label="Reset Level"
            title="Reset Level"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Level Selector Strip */}
      <div className="bg-white/95 rounded-3xl px-4 py-3 border border-sky-200 shadow-xs mb-4 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="text-center sm:text-left min-w-0">
          <p className="font-heading font-bold text-base text-slate-800 truncate">
            Level {level.id}: {level.title}
          </p>
          <p className="text-xs font-semibold text-sky-700">
            {completedLevels.length} of {BRIDGE_LEVELS.length} bridges built
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {BRIDGE_LEVELS.map((lvl, idx) => {
            const isActive = idx === levelIndex;
            const isDone = completedLevels.includes(lvl.id);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => loadLevel(idx, true)}
                aria-label={`Level ${lvl.id}: ${lvl.title}${isDone ? ', completed' : ''}`}
                className={`w-9 h-9 rounded-xl font-heading font-bold text-sm transition-all cursor-pointer flex items-center justify-center relative border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? 'bg-sky-500 text-white border-sky-700 shadow-sm scale-105'
                    : isDone
                    ? 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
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

      {/* Main Game Canvas Card */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`Level ${level.id}/${BRIDGE_LEVELS.length}`}
        backgroundClass="bg-sky-50"
        overlayBar={false}
      >
        <div
          className={`bg-white border border-sky-200 shadow-md flex flex-col gap-4 sm:gap-5 relative ${
            isFullscreen
              ? 'flex-1 min-h-0 rounded-3xl p-3 sm:p-5 overflow-y-auto'
              : 'rounded-[32px] p-4 sm:p-6'
          }`}
        >
          {/* Encouraging Status Banner + Hint Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="flex-1 flex items-center justify-between gap-2 min-h-[48px] px-4 py-2 rounded-2xl bg-sky-50 border border-sky-200/80">
              <p
                role="status"
                aria-live="polite"
                className="font-heading font-bold text-sm sm:text-base text-slate-800 leading-snug"
              >
                {feedback}
              </p>
              <button
                type="button"
                onClick={() => speak(feedback, { enabled: stats.soundEnabled })}
                aria-label="Hear message"
                className="min-h-[38px] min-w-[38px] shrink-0 rounded-xl bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleHint}
              disabled={isCrossing || showCelebration}
              className="min-h-[48px] px-5 bg-amber-400 hover:bg-amber-500 disabled:opacity-50 active:translate-y-0.5 text-amber-950 rounded-2xl border-b-4 border-amber-600 font-heading font-bold text-sm sm:text-base shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
            >
              <Lightbulb className="w-5 h-5 shrink-0 stroke-[2.5]" />
              <span>Hint</span>
            </button>
          </div>

          {/* Whimsical Garden & River Stage */}
          <div
            aria-label="River puzzle area"
            className="relative w-full h-[210px] sm:h-[265px] rounded-[28px] overflow-hidden border-2 border-emerald-300/80 shadow-inner select-none flex"
          >
            {/* Left Bank (Animal Start) */}
            <div className="w-[18%] min-w-[60px] h-full bg-gradient-to-b from-lime-300 via-emerald-400 to-emerald-500 relative border-r-4 border-amber-200/80 shrink-0">
              {/* Soft grass tufts & tiny daisies */}
              <div aria-hidden="true" className="absolute top-5 left-3 w-3 h-3 rounded-full bg-white/80" />
              <div aria-hidden="true" className="absolute bottom-6 left-4 w-2.5 h-2.5 rounded-full bg-yellow-200/90" />
              <div aria-hidden="true" className="absolute top-12 right-3 w-2 h-2 rounded-full bg-pink-200/90" />
            </div>

            {/* Center Sparkling River */}
            <div className="flex-1 h-full bg-gradient-to-b from-sky-300 via-sky-400 to-cyan-500 relative overflow-hidden flex items-center">
              {/* Gentle animated water ripples */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="w-16 h-1.5 rounded-full bg-white/45 absolute top-[18%] left-[12%] animate-bridge-ripple" />
                <div className="w-12 h-1.5 rounded-full bg-white/40 absolute top-[26%] right-[18%] animate-bridge-ripple" style={{ animationDelay: '0.8s' }} />
                <div className="w-20 h-1.5 rounded-full bg-white/40 absolute bottom-[22%] left-[22%] animate-bridge-ripple" style={{ animationDelay: '1.4s' }} />
                <div className="w-14 h-1.5 rounded-full bg-white/45 absolute bottom-[14%] right-[14%] animate-bridge-ripple" style={{ animationDelay: '2.1s' }} />
              </div>

              {/* Bridge Slot Track */}
              <div
                ref={trackRef}
                className="relative w-full h-[68px] sm:h-[82px] flex items-center"
              >
                {/* Fixed water gap silhouettes & river pillars */}
                <div className="absolute inset-0 flex items-center">
                  {segments.map(seg => {
                    const widthPct = (seg.length / slotCount) * 100;
                    const isHintSlot =
                      activeHint !== null &&
                      activeHint.targetSlotIndex >= seg.startIndex &&
                      activeHint.targetSlotIndex < seg.startIndex + seg.length;

                    const isSnapHighlight =
                      snapPreview !== null &&
                      snapPreview.valid &&
                      snapPreview.slotIndex === seg.startIndex;

                    if (seg.kind === 'pillar') {
                      return (
                        <div
                          key={seg.key}
                          style={{ width: `${widthPct}%` }}
                          className="h-full px-0.5 flex items-center justify-center"
                        >
                          <RiverPillarSvg className="w-full h-full max-w-[92px]" />
                        </div>
                      );
                    }

                    return (
                      <button
                        key={seg.key}
                        type="button"
                        onClick={() => handleSegmentTap(seg.startIndex)}
                        aria-label={`Empty ${seg.expectedType} spot, size ${seg.length}`}
                        style={{ width: `${widthPct}%` }}
                        className={`h-full px-1 flex items-center justify-center relative transition-transform duration-150 ${
                          selectedPieceId ? 'cursor-pointer hover:scale-[1.03]' : 'cursor-default'
                        }`}
                      >
                        <WaterGapSilhouette
                          expectedType={seg.expectedType!}
                          highlighted={isSnapHighlight}
                          isHint={isHintSlot}
                        />
                        {isHintSlot && (
                          <span
                            aria-hidden="true"
                            className="absolute -top-3 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 font-heading font-bold text-[10px] shadow-sm animate-ad-hint-float whitespace-nowrap"
                          >
                            Here!
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Placed Bridge Pieces Layer */}
                {Object.entries(placements).map(([pieceId, startSlot]) => {
                  const piece = getPieceById(level, pieceId);
                  if (!piece) return null;
                  const isBeingDragged =
                    dragState?.pieceId === pieceId && dragState.hasMoved;
                  const leftPct = (startSlot / slotCount) * 100;
                  const widthPct = (piece.length / slotCount) * 100;

                  return (
                    <div
                      key={pieceId}
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        opacity: isBeingDragged ? 0.25 : 1
                      }}
                      onPointerDown={e => startPieceDrag(e, pieceId, 'bridge')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (!isCrossing && !showCelebration) {
                            setPlacements(prev => removePlacement(prev, pieceId));
                            bridgeAudio.playReturn(soundEnabledRef.current);
                          }
                        }
                      }}
                      aria-label={`Placed ${PIECE_META[piece.type].label}. Tap or drag to move`}
                      className="absolute top-0 bottom-0 px-0.5 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing z-10 animate-ad-pop-in"
                    >
                      <BridgePieceSvg type={piece.type} className="w-full h-full drop-shadow-md" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Bank (Destination!) */}
            <div className="w-[18%] min-w-[60px] h-full bg-gradient-to-b from-lime-300 via-emerald-400 to-emerald-500 relative border-l-4 border-amber-200/80 shrink-0 flex flex-col items-center justify-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-sm">
                <DestinationSvg type={level.destination} className="w-full h-full" />
              </div>
              <span className="font-heading font-bold text-[10px] sm:text-xs text-emerald-950/90 mt-0.5 truncate max-w-[90%]">
                {level.destinationLabel}
              </span>
            </div>

            {/* Animated Animal Avatar (waits on left bank, then hops right across the bridge!) */}
            <div
              className="pointer-events-none absolute z-20 -translate-x-1/2 transition-all duration-250 ease-out flex items-center justify-center"
              style={{
                left: `${animalLeftPct}%`,
                top: isCrossing ? '20%' : '26%'
              }}
            >
              <div
                className={`w-14 h-14 sm:w-18 sm:h-18 drop-shadow-md ${
                  isCrossing
                    ? 'animate-bounce'
                    : animalStep < 0
                    ? 'animate-bounce-gentle'
                    : ''
                }`}
              >
                <AnimalIllustration type={level.animal} className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* Bridge Pieces Tray */}
          <div className="bg-amber-50/90 border-2 border-amber-200 rounded-[26px] p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="font-heading font-bold text-xs sm:text-sm text-amber-950">
                {unplacedTrayPieces.length > 0
                  ? 'Drag a piece to the river (or tap a piece, then a spot)'
                  : 'All pieces placed!'}
              </p>
              <span className="text-[11px] font-heading font-bold text-amber-700 whitespace-nowrap tabular-nums">
                {unplacedTrayPieces.length} left
              </span>
            </div>

            <div className="min-h-[86px] flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {unplacedTrayPieces.map(piece => {
                const isSelected = selectedPieceId === piece.id;
                const isHintPiece = activeHint?.pieceId === piece.id;
                const isDragged =
                  dragState?.pieceId === piece.id && dragState.hasMoved;
                const isWide = piece.length === 2;

                return (
                  <button
                    key={piece.id}
                    type="button"
                    onPointerDown={e => startPieceDrag(e, piece.id, 'tray')}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPieceId(prev =>
                          prev === piece.id ? null : piece.id
                        );
                        bridgeAudio.playPickup(soundEnabledRef.current);
                      }
                    }}
                    aria-label={`${PIECE_META[piece.type].label} piece, width ${piece.length}`}
                    style={{ opacity: isDragged ? 0.3 : 1 }}
                    className={`touch-none select-none ${
                      isWide ? 'w-[144px] sm:w-[176px]' : 'w-[86px] sm:w-[100px]'
                    } h-[76px] sm:h-[86px] rounded-2xl p-2 flex flex-col items-center justify-center border-2 transition-all duration-150 cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
                      isSelected || isHintPiece
                        ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-300 -translate-y-1 shadow-md'
                        : 'bg-white hover:bg-amber-50 border-amber-200 border-b-4 shadow-sm'
                    }`}
                  >
                    <BridgePieceSvg
                      type={piece.type}
                      className="w-full h-[46px] sm:h-[52px] pointer-events-none"
                    />
                    <span className="font-heading font-bold text-[11px] sm:text-xs text-slate-700 leading-none mt-1">
                      {PIECE_META[piece.type].label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating Drag Ghost Preview (follows finger or mouse seamlessly) */}
        {dragState && dragState.hasMoved && draggedPiece && (
          <div
            aria-hidden="true"
            className="fixed z-50 pointer-events-none -translate-x-1/2 -translate-y-[65%] drop-shadow-xl"
            style={{
              left: dragState.currentX,
              top: dragState.currentY,
              width: draggedPiece.length === 2 ? 172 : 96,
              height: 68
            }}
          >
            <BridgePieceSvg type={draggedPiece.type} className="w-full h-full scale-105" />
          </div>
        )}

        {/* Celebration Overlay */}
        {showCelebration && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bridge-win-heading"
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-[32px] max-w-md w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-300 text-center animate-ad-pop-in">
              <div className="flex justify-center items-center gap-3 mb-3">
                <Star className="w-8 h-8 fill-yellow-400 text-yellow-500" aria-hidden="true" />
                <div className="w-24 h-24">
                  <AnimalIllustration type={level.animal} className="w-full h-full animate-bounce-gentle" />
                </div>
                <div className="w-16 h-16">
                  <DestinationSvg type={level.destination} className="w-full h-full" />
                </div>
                <Star className="w-8 h-8 fill-yellow-400 text-yellow-500" aria-hidden="true" />
              </div>

              <h2
                id="bridge-win-heading"
                className="text-2xl sm:text-3xl font-heading font-bold text-emerald-900 leading-tight"
              >
                Bridge Complete!
              </h2>

              <p className="text-slate-600 text-sm sm:text-base font-medium mt-2 mb-6">
                {isLastLevel
                  ? 'Hooray! You helped every animal cross the river!'
                  : `The ${level.animal} made it safely to the ${level.destinationLabel.toLowerCase()}!`}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleNextLevel}
                  className="w-full sm:w-auto min-h-[52px] px-7 bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white rounded-2xl border-b-4 border-emerald-700 font-heading font-bold text-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  {isLastLevel ? (
                    <>
                      <Sparkles className="w-5 h-5 shrink-0" />
                      <span>Play From Level 1</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-white shrink-0" />
                      <span>Next Level</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRestartLevel}
                  className="w-full sm:w-auto min-h-[52px] px-5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-base transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </GameFullscreenContainer>
    </div>
  );
};
