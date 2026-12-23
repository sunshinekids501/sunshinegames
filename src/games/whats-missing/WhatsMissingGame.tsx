import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Check,
  EyeOff,
  Home,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
  Volume2,
  VolumeX
} from 'lucide-react';
import { UserStats } from '../../types/game';
import { speak, stopSpeech } from '../../utils/speech';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';
import {
  DIFFICULTIES,
  DifficultyId,
  GamePhase,
  OBJECT_MAP,
  ObjectId,
  PlayerId,
  RoundState,
  createRound,
  evaluateGuess,
  lockHiddenChoices,
  otherPlayer,
  toggleGuessSelection,
  toggleSecretSelection
} from './whatsMissingEngine';
import { GameObjectIllustration } from './objectGraphics';
import { whatsMissingAudio } from './whatsMissingAudio';

interface WhatsMissingGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
}

const ROUNDS_STORAGE_KEY = 'tinytots_whats_missing_rounds';

function loadTotalRounds(): number {
  try {
    const raw = localStorage.getItem(ROUNDS_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return typeof parsed === 'number' && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveTotalRounds(count: number): void {
  try {
    localStorage.setItem(ROUNDS_STORAGE_KEY, JSON.stringify(count));
  } catch {
    // Ignore storage errors
  }
}

function playerMeta(player: PlayerId) {
  if (player === 1) {
    return {
      name: 'Player 1',
      short: 'P1',
      badgeClass: 'bg-orange-100 text-orange-900 border-orange-300',
      solidBtn: 'bg-orange-500 hover:bg-orange-600 border-orange-700 text-white',
      accentText: 'text-orange-700',
      softBg: 'bg-orange-50 border-orange-200',
      ringClass: 'ring-orange-400',
      Icon: Sun
    };
  }
  return {
    name: 'Player 2',
    short: 'P2',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-300',
    solidBtn: 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white',
    accentText: 'text-sky-700',
    softBg: 'bg-sky-50 border-sky-200',
    ringClass: 'ring-sky-400',
    Icon: Star
  };
}

function trayGridClass(count: number): string {
  if (count <= 3) return 'grid-cols-3 max-w-[440px]';
  if (count === 4) return 'grid-cols-2 sm:grid-cols-4 max-w-[540px]';
  if (count === 5) return 'grid-cols-3 sm:grid-cols-5 max-w-[640px]';
  if (count === 6) return 'grid-cols-3 max-w-[480px] sm:max-w-[520px]';
  return 'grid-cols-4 max-w-[560px]';
}

export const WhatsMissingGame: React.FC<WhatsMissingGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub
}) => {
  const [difficulty, setDifficulty] = useState<DifficultyId>('medium');
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [scores, setScores] = useState<Record<PlayerId, number>>({ 1: 0, 2: 0 });
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [round, setRound] = useState<RoundState | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(5);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [totalRoundsPlayed, setTotalRoundsPlayed] = useState<number>(loadTotalRounds);

  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  const statsRef = useRef<UserStats>(stats);
  statsRef.current = stats;

  const timeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return () => {
      clearTimers();
      stopSpeech();
    };
  }, [clearTimers]);

  // Move from memorize phase to privacy curtain before creator secretly picks
  const enterHideCurtain = useCallback(() => {
    clearTimers();
    whatsMissingAudio.playHideWhoosh(soundEnabledRef.current);
    setPhase('hide-curtain');
    setRound(prev => {
      if (!prev) return prev;
      const guesserName = playerMeta(prev.guesser).name;
      speak(`Time is up! ${guesserName}, cover your eyes!`, {
        enabled: soundEnabledRef.current
      });
      return prev;
    });
  }, [clearTimers]);

  // 5-second countdown only during memorize phase (no timers during answering!)
  useEffect(() => {
    if (phase !== 'memorize' || !round) return;

    setSecondsLeft(round.memorizeSeconds);
    let remaining = round.memorizeSeconds;

    intervalRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setSecondsLeft(remaining);
        whatsMissingAudio.playTick(remaining === 1, soundEnabledRef.current);
      } else {
        setSecondsLeft(0);
        clearTimers();
        enterHideCurtain();
      }
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [phase, round?.roundNumber, clearTimers, enterHideCurtain]);

  const startRound = useCallback(
    (nextDifficulty: DifficultyId, creator: PlayerId, nextRoundNum: number) => {
      clearTimers();
      stopSpeech();
      const fresh = createRound(nextDifficulty, creator, nextRoundNum);
      setRound(fresh);
      setRoundNumber(nextRoundNum);
      setSecondsLeft(fresh.memorizeSeconds);
      setPhase('memorize');
      whatsMissingAudio.playStartRound(soundEnabledRef.current);
      speak(`${playerMeta(creator).name}, look closely at all the things!`, {
        enabled: soundEnabledRef.current
      });
    },
    [clearTimers]
  );

  const handleStartMatch = () => {
    setScores({ 1: 0, 2: 0 });
    startRound(difficulty, 1, 1);
  };

  const handleNextRound = () => {
    if (!round) return;
    // Switch roles so the previous guesser creates the next challenge!
    const nextCreator = otherPlayer(round.creator);
    startRound(difficulty, nextCreator, roundNumber + 1);
  };

  const handleOpenSecretPicker = () => {
    if (!round) return;
    whatsMissingAudio.playSelect(soundEnabledRef.current);
    setPhase('secret-hide');
    const promptWord = round.removeCount === 1 ? 'one thing' : 'two things';
    speak(`${playerMeta(round.creator).name}, tap ${promptWord} to hide!`, {
      enabled: soundEnabledRef.current
    });
  };

  const handleToggleSecretObject = (id: ObjectId) => {
    if (!round) return;
    whatsMissingAudio.playSelect(soundEnabledRef.current);
    setRound(prev => (prev ? toggleSecretSelection(prev, id) : prev));
  };

  const handleConfirmHideAndPass = () => {
    if (!round || round.hiddenIds.length !== round.removeCount) return;
    clearTimers();
    const locked = lockHiddenChoices(round);
    setRound(locked);
    setPhase('pass-device');
    whatsMissingAudio.playPassBell(soundEnabledRef.current);
    speak(`Pass the device to ${playerMeta(locked.guesser).name}!`, {
      enabled: soundEnabledRef.current
    });
  };

  const handleGuesserReady = () => {
    if (!round) return;
    whatsMissingAudio.playSelect(soundEnabledRef.current);
    setPhase('guess');
    const prompt =
      round.removeCount === 1
        ? `${playerMeta(round.guesser).name}, what is missing?`
        : `${playerMeta(round.guesser).name}, which two things are missing?`;
    speak(prompt, { enabled: soundEnabledRef.current });
  };

  const finalizeGuess = useCallback(
    (roundWithGuess: RoundState) => {
      const evaluated = evaluateGuess(roundWithGuess);
      const res = evaluated.result!;
      setRound(evaluated);
      setPhase('reveal');

      const nextRounds = totalRoundsPlayed + 1;
      setTotalRoundsPlayed(nextRounds);
      saveTotalRounds(nextRounds);

      if (res.pointsEarned > 0) {
        setScores(prev => ({
          ...prev,
          [evaluated.guesser]: prev[evaluated.guesser] + res.pointsEarned
        }));
        onUpdateStats({
          score: statsRef.current.score + res.pointsEarned * 5,
          wordsCompleted: statsRef.current.wordsCompleted + 1
        });
      }

      if (res.isPerfect) {
        whatsMissingAudio.playSuccess(soundEnabledRef.current);
        confetti({
          particleCount: 85,
          spread: 75,
          origin: { y: 0.56 },
          colors: ['#FBBF24', '#38BDF8', '#34D399', '#FB7185', '#A78BFA']
        });
        const names = res.hiddenIds.map(id => OBJECT_MAP[id].name.toLowerCase()).join(' and ');
        speak(`Yay! You got it! It was the ${names}!`, {
          enabled: soundEnabledRef.current
        });
      } else {
        whatsMissingAudio.playGentleReveal(soundEnabledRef.current);
        const names = res.hiddenIds.map(id => OBJECT_MAP[id].name.toLowerCase()).join(' and ');
        if (res.correctIds.length > 0) {
          speak(`Nice try! You found one! The missing things were ${names}!`, {
            enabled: soundEnabledRef.current
          });
        } else {
          speak(`Good try! It was the ${names}!`, {
            enabled: soundEnabledRef.current
          });
        }
      }
    },
    [onUpdateStats, totalRoundsPlayed]
  );

  const handlePickGuessOption = (id: ObjectId) => {
    if (!round || phase !== 'guess') return;
    whatsMissingAudio.playSelect(soundEnabledRef.current);

    const updated = toggleGuessSelection(round, id);
    setRound(updated);

    // Auto-submit gently once the required number of missing items is chosen
    if (updated.selectedGuessIds.length === updated.removeCount) {
      clearTimers();
      timeoutRef.current = window.setTimeout(() => {
        finalizeGuess(updated);
      }, 260);
    }
  };

  const handleReplayNewMatch = () => {
    clearTimers();
    stopSpeech();
    setScores({ 1: 0, 2: 0 });
    startRound(difficulty, 1, 1);
  };

  const handleChangeLevel = () => {
    clearTimers();
    stopSpeech();
    setPhase('setup');
    setRound(null);
  };

  const handleBackHome = () => {
    clearTimers();
    stopSpeech();
    onBackToHub();
  };

  const p1 = playerMeta(1);
  const p2 = playerMeta(2);

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 pb-8">
      {/* Compact Arcade Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-5 bg-white/95 px-3 sm:px-4 py-2.5 sm:py-3 rounded-3xl border border-amber-200 shadow-sm">
        <button
          type="button"
          onClick={handleBackHome}
          className="min-h-[44px] flex items-center gap-1.5 px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          aria-label="Back to Games"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>Games</span>
        </button>

        {/* Live 2-Player Scoreboard */}
        <div
          aria-label="Scoreboard"
          className="flex items-center gap-2 sm:gap-3 order-3 sm:order-2 w-full sm:w-auto justify-center"
        >
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-orange-800 whitespace-nowrap tabular-nums">
            <Sun className="w-4 h-4 text-orange-500 shrink-0" aria-hidden="true" />
            <span>P1: {scores[1]}</span>
          </span>
          <span aria-hidden="true" className="text-amber-300 font-bold select-none">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-sky-800 whitespace-nowrap tabular-nums">
            <Star className="w-4 h-4 text-sky-500 shrink-0" aria-hidden="true" />
            <span>P2: {scores[2]}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className={`min-h-[44px] min-w-[44px] px-2.5 sm:px-3 rounded-2xl font-heading font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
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

          {phase !== 'setup' && (
            <button
              type="button"
              onClick={handleChangeLevel}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              aria-label="Menu"
              title="Change level or restart"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}

          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Main Play Stage */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`P1 ${scores[1]} · P2 ${scores[2]}`}
        backgroundClass="bg-amber-50"
        overlayBar={false}
      >
        <div
          className={`bg-white border border-amber-200 shadow-md flex flex-col items-center justify-center text-center relative ${
            isFullscreen
              ? 'flex-1 min-h-0 rounded-3xl p-4 sm:p-6 overflow-y-auto'
              : 'rounded-[32px] p-5 sm:p-8 min-h-[460px] sm:min-h-[520px]'
          }`}
        >
          {/* PHASE 1: SETUP */}
          {phase === 'setup' && (
            <div className="w-full max-w-lg mx-auto flex flex-col items-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center p-2 -rotate-6 shadow-xs">
                  <GameObjectIllustration id="cat" className="w-full h-full" />
                </div>
                <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-2xl bg-violet-50 border-2 border-dashed border-violet-300 flex items-center justify-center shadow-xs">
                  <span className="font-heading font-bold text-3xl sm:text-4xl text-violet-500">
                    ?
                  </span>
                </div>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center p-2 rotate-6 shadow-xs">
                  <GameObjectIllustration id="cupcake" className="w-full h-full" />
                </div>
              </div>

              <h1 className="font-heading font-bold text-3xl sm:text-4xl text-slate-800 leading-tight [text-wrap:balance]">
                What&apos;s Missing?
              </h1>
              <p className="text-slate-600 text-sm sm:text-base font-medium mt-1.5 mb-5 max-w-sm">
                Peek together, hide one secretly, then pass the device to guess!
              </p>

              {/* Player Badges */}
              <div className="flex items-center justify-center gap-3 sm:gap-5 mb-6 text-xs sm:text-sm font-heading font-bold">
                <span className="inline-flex items-center gap-1.5 text-orange-800">
                  <p1.Icon className="w-4 h-4 text-orange-500" aria-hidden="true" />
                  Player 1
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 text-sky-800">
                  <p2.Icon className="w-4 h-4 text-sky-500" aria-hidden="true" />
                  Player 2
                </span>
              </div>

              {/* Difficulty Segmented Picker */}
              <div className="w-full mb-6">
                <p className="text-xs font-heading font-bold text-slate-500 mb-2">
                  Pick a level
                </p>
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 p-1.5 bg-amber-50 rounded-2xl border border-amber-200">
                  {(['easy', 'medium', 'hard'] as DifficultyId[]).map(diffId => {
                    const cfg = DIFFICULTIES[diffId];
                    const active = difficulty === diffId;
                    return (
                      <button
                        key={diffId}
                        type="button"
                        onClick={() => {
                          setDifficulty(diffId);
                          whatsMissingAudio.playSelect(stats.soundEnabled);
                        }}
                        className={`min-h-[58px] px-2 py-2 rounded-xl font-heading transition-all cursor-pointer flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                          active
                            ? 'bg-white text-slate-900 shadow-sm border border-amber-300'
                            : 'text-slate-600 hover:text-slate-900 border border-transparent'
                        }`}
                      >
                        <span className="font-bold text-sm sm:text-base leading-tight">
                          {cfg.label}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 leading-tight mt-0.5 whitespace-nowrap">
                          {cfg.shortDesc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartMatch}
                className="w-full sm:w-auto min-w-[220px] min-h-[56px] px-8 bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white rounded-2xl border-b-4 border-emerald-700 font-heading font-bold text-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
              >
                <Play className="w-5 h-5 fill-white shrink-0" />
                <span>Start Game</span>
              </button>
            </div>
          )}

          {/* PHASE 2: MEMORIZE (5 seconds) */}
          {phase === 'memorize' && round && (() => {
            const creator = playerMeta(round.creator);
            const pct = Math.max(0, Math.min(100, (secondsLeft / round.memorizeSeconds) * 100));

            return (
              <div className="w-full flex flex-col items-center">
                <div className="flex items-center gap-2 text-sm font-heading font-bold text-slate-600 mb-1">
                  <creator.Icon className={`w-4 h-4 ${creator.accentText}`} aria-hidden="true" />
                  <span className={creator.accentText}>{creator.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>Round {round.roundNumber}</span>
                </div>

                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800 mb-3">
                  Look closely!
                </h2>

                {/* Gentle 5-second visual countdown bar */}
                <div className="w-full max-w-sm flex items-center gap-3 mb-5">
                  <div className="flex-1 h-3.5 bg-amber-100 rounded-full overflow-hidden border border-amber-200">
                    <div
                      className="h-full bg-amber-400 rounded-full transition-all duration-700 ease-linear"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span
                    aria-live="polite"
                    className="w-9 h-9 rounded-full bg-amber-100 border border-amber-300 font-heading font-bold text-lg text-amber-900 flex items-center justify-center tabular-nums shrink-0"
                  >
                    {secondsLeft}
                  </span>
                </div>

                {/* Play Mat Tray */}
                <div className="w-full bg-amber-50/90 border-2 border-amber-200 rounded-[28px] p-4 sm:p-6 mb-6 flex justify-center">
                  <div className={`grid gap-3 sm:gap-4 w-full ${trayGridClass(round.originalObjects.length)}`}>
                    {round.originalObjects.map(objId => (
                      <div
                        key={objId}
                        className="bg-white rounded-2xl border border-amber-200 shadow-xs p-2.5 sm:p-3 flex flex-col items-center justify-center animate-ad-pop-in"
                      >
                        <GameObjectIllustration
                          id={objId}
                          className="w-14 h-14 sm:w-18 sm:h-18"
                        />
                        <span className="font-heading font-bold text-xs sm:text-sm text-slate-700 mt-1 truncate max-w-full">
                          {OBJECT_MAP[objId].name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={enterHideCurtain}
                  className="min-h-[50px] px-6 bg-amber-400 hover:bg-amber-500 active:translate-y-0.5 text-amber-950 rounded-2xl border-b-4 border-amber-600 font-heading font-bold text-base shadow-sm transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
                >
                  Hide Now
                </button>
              </div>
            );
          })()}

          {/* PHASE 3A: PRIVACY CURTAIN (objects hidden from Player 2 before creator picks) */}
          {phase === 'hide-curtain' && round && (() => {
            const creator = playerMeta(round.creator);
            const guesser = playerMeta(round.guesser);

            return (
              <div className="w-full max-w-md mx-auto flex flex-col items-center py-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-indigo-100 border-2 border-indigo-300 flex items-center justify-center mb-5 shadow-xs">
                  <EyeOff className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-700" aria-hidden="true" />
                </div>

                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800 leading-tight [text-wrap:balance]">
                  {guesser.name}, cover your eyes!
                </h2>

                <p className="text-slate-600 text-sm sm:text-base font-medium mt-2 mb-7">
                  {creator.name} is going to hide{' '}
                  {round.removeCount === 1 ? '1 thing' : '2 things'} secretly.
                </p>

                <button
                  type="button"
                  onClick={handleOpenSecretPicker}
                  className={`w-full sm:w-auto min-h-[56px] px-7 rounded-2xl border-b-4 font-heading font-bold text-base sm:text-lg shadow-md transition-all active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 ${creator.solidBtn}`}
                >
                  <creator.Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>I&apos;m {creator.name} — Pick to Hide</span>
                </button>
              </div>
            );
          })()}

          {/* PHASE 3B: SECRET HIDE (Creator secretly picks 1 or 2 objects to remove) */}
          {phase === 'secret-hide' && round && (() => {
            const creator = playerMeta(round.creator);
            const guesser = playerMeta(round.guesser);
            const readyToPass = round.hiddenIds.length === round.removeCount;

            return (
              <div className="w-full flex flex-col items-center">
                <p className="text-xs sm:text-sm font-heading font-bold text-indigo-700 flex items-center gap-1.5 mb-1.5">
                  <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{guesser.name}, no peeking!</span>
                </p>

                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800 mb-1">
                  {creator.name}: Tap {round.removeCount === 1 ? '1 thing' : '2 things'} to hide
                </h2>

                <p className="text-xs sm:text-sm text-slate-500 font-semibold mb-4 tabular-nums">
                  {round.hiddenIds.length} of {round.removeCount} chosen
                </p>

                <div className="w-full bg-indigo-50/70 border-2 border-indigo-200 rounded-[28px] p-4 sm:p-6 mb-6 flex justify-center">
                  <div className={`grid gap-3 sm:gap-4 w-full ${trayGridClass(round.originalObjects.length)}`}>
                    {round.originalObjects.map(objId => {
                      const isHidden = round.hiddenIds.includes(objId);
                      return (
                        <button
                          key={objId}
                          type="button"
                          onClick={() => handleToggleSecretObject(objId)}
                          aria-pressed={isHidden}
                          className={`relative rounded-2xl p-2.5 sm:p-3 flex flex-col items-center justify-center transition-all duration-150 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400 ${
                            isHidden
                              ? 'bg-indigo-600 border-2 border-indigo-800 text-white shadow-md scale-[0.98]'
                              : 'bg-white hover:bg-indigo-50 border-2 border-indigo-200 text-slate-700 shadow-xs'
                          }`}
                        >
                          {isHidden ? (
                            <>
                              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-xl bg-indigo-500/60 flex items-center justify-center">
                                <EyeOff className="w-8 h-8 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
                              </div>
                              <span className="font-heading font-bold text-xs sm:text-sm mt-1">
                                Hidden!
                              </span>
                            </>
                          ) : (
                            <>
                              <GameObjectIllustration
                                id={objId}
                                className="w-14 h-14 sm:w-18 sm:h-18"
                              />
                              <span className="font-heading font-bold text-xs sm:text-sm mt-1 truncate max-w-full">
                                {OBJECT_MAP[objId].name}
                              </span>
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!readyToPass}
                  onClick={handleConfirmHideAndPass}
                  className="w-full sm:w-auto min-w-[240px] min-h-[56px] px-7 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 disabled:cursor-not-allowed active:translate-y-0.5 text-white rounded-2xl border-b-4 border-indigo-800 font-heading font-bold text-base sm:text-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300"
                >
                  <span>Hide &amp; Pass Device</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })()}

          {/* PHASE 4: PASS THE DEVICE! (100% privacy-safe: NO objects/names/clues in DOM) */}
          {phase === 'pass-device' && round && (() => {
            const guesser = playerMeta(round.guesser);

            return (
              <div className="w-full max-w-md mx-auto flex flex-col items-center py-8 sm:py-10">
                <div
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 flex items-center justify-center mb-5 shadow-md animate-bounce-gentle ${guesser.badgeClass}`}
                >
                  <guesser.Icon className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true" />
                </div>

                <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-800 leading-tight [text-wrap:balance]">
                  Pass the device!
                </h2>

                <p className={`font-heading font-bold text-lg sm:text-xl mt-2 mb-8 ${guesser.accentText}`}>
                  Hand it to {guesser.name}
                </p>

                <button
                  type="button"
                  onClick={handleGuesserReady}
                  className={`w-full sm:w-auto min-w-[240px] min-h-[58px] px-8 rounded-2xl border-b-4 font-heading font-bold text-lg shadow-md transition-all active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${guesser.solidBtn}`}
                >
                  <guesser.Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>I&apos;m {guesser.name} — Ready!</span>
                </button>
              </div>
            );
          })()}

          {/* PHASE 5: GUESS (NO timers, NO lives, NO penalties!) */}
          {phase === 'guess' && round && (() => {
            const guesser = playerMeta(round.guesser);

            return (
              <div className="w-full flex flex-col items-center">
                <div className="flex items-center gap-2 text-sm font-heading font-bold mb-1">
                  <guesser.Icon className={`w-4 h-4 ${guesser.accentText}`} aria-hidden="true" />
                  <span className={guesser.accentText}>{guesser.name}&apos;s Turn</span>
                </div>

                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800 mb-3">
                  {round.removeCount === 1 ? "What's missing?" : 'Which 2 are missing?'}
                </h2>

                {/* Remaining objects still on the mat (shuffled order!) */}
                <div className="w-full bg-amber-50/80 border border-amber-200 rounded-[24px] p-3 sm:p-5 mb-5 flex flex-col items-center">
                  <p className="text-xs font-heading font-bold text-amber-800 mb-2.5">
                    Still here
                  </p>
                  <div className={`grid gap-2.5 sm:gap-3.5 w-full ${trayGridClass(round.remainingObjects.length)}`}>
                    {round.remainingObjects.map(objId => (
                      <div
                        key={objId}
                        className="bg-white rounded-2xl border border-amber-200/80 p-2 sm:p-2.5 flex flex-col items-center justify-center shadow-2xs"
                      >
                        <GameObjectIllustration
                          id={objId}
                          className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                        <span className="font-heading font-bold text-[11px] sm:text-xs text-slate-700 mt-0.5 truncate max-w-full">
                          {OBJECT_MAP[objId].name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Multiple Choice Answer Options */}
                <div className="w-full pt-4 border-t border-amber-100 flex flex-col items-center">
                  <p className="text-sm font-heading font-bold text-slate-700 mb-3 tabular-nums">
                    {round.removeCount === 1
                      ? 'Tap the missing one:'
                      : `Tap 2 missing ones (${round.selectedGuessIds.length}/2):`}
                  </p>

                  <div
                    className={`grid gap-3 sm:gap-4 w-full ${
                      round.answerOptions.length === 4
                        ? 'grid-cols-2 sm:grid-cols-4 max-w-[600px]'
                        : 'grid-cols-2 sm:grid-cols-5 max-w-[680px]'
                    }`}
                  >
                    {round.answerOptions.map(optId => {
                      const isSelected = round.selectedGuessIds.includes(optId);
                      return (
                        <button
                          key={optId}
                          type="button"
                          onClick={() => handlePickGuessOption(optId)}
                          aria-pressed={isSelected}
                          className={`relative min-h-[108px] sm:min-h-[124px] rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition-all duration-150 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
                            isSelected
                              ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-300 shadow-md -translate-y-0.5'
                              : 'bg-white hover:bg-amber-50 border-slate-200 hover:border-amber-300 border-b-4 shadow-xs'
                          }`}
                        >
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-sky-500 text-white flex items-center justify-center"
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          )}
                          <GameObjectIllustration
                            id={optId}
                            className="w-14 h-14 sm:w-16 sm:h-16"
                          />
                          <span className="font-heading font-bold text-sm text-slate-800 mt-1.5 truncate max-w-full">
                            {OBJECT_MAP[optId].name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* PHASE 6: REVEAL & ROLE SWITCH */}
          {phase === 'reveal' && round && round.result && (() => {
            const res = round.result;
            const nextCreator = otherPlayer(round.creator);
            const nextMeta = playerMeta(nextCreator);
            const guesser = playerMeta(round.guesser);

            return (
              <div className="w-full max-w-lg mx-auto flex flex-col items-center py-2">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800 leading-tight [text-wrap:balance]">
                  {res.isPerfect
                    ? `Yay, ${guesser.name}! You got it!`
                    : res.correctIds.length > 0
                    ? `Nice try, ${guesser.name}!`
                    : `Good try, ${guesser.name}!`}
                </h2>

                <p className="text-slate-600 text-sm sm:text-base font-medium mt-1 mb-5">
                  {res.hiddenIds.length === 1
                    ? `The missing thing was the ${OBJECT_MAP[res.hiddenIds[0]].name.toLowerCase()}!`
                    : `The missing things were the ${res.hiddenIds
                        .map(id => OBJECT_MAP[id].name.toLowerCase())
                        .join(' and ')}!`}
                </p>

                {/* Animated reveal cards for the missing object(s) */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                  {res.hiddenIds.map(id => {
                    const gotIt = res.correctIds.includes(id);
                    return (
                      <div
                        key={id}
                        className={`w-32 sm:w-36 rounded-3xl p-4 flex flex-col items-center border-2 shadow-md animate-ad-pop-in ${
                          gotIt
                            ? 'bg-gradient-to-b from-emerald-50 to-amber-50 border-emerald-400'
                            : 'bg-gradient-to-b from-yellow-50 to-amber-100 border-amber-400'
                        }`}
                      >
                        <GameObjectIllustration
                          id={id}
                          className="w-20 h-20 sm:w-22 sm:h-22 animate-bounce-gentle"
                        />
                        <span className="font-heading font-bold text-base text-slate-800 mt-1">
                          {OBJECT_MAP[id].name}
                        </span>
                        <span
                          className={`text-xs font-heading font-bold mt-0.5 ${
                            gotIt ? 'text-emerald-700' : 'text-amber-800'
                          }`}
                        >
                          {gotIt ? 'Found!' : 'Was hiding!'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Friendly Score Summary Strip */}
                <div className="w-full max-w-xs flex items-center justify-between px-5 py-3 rounded-2xl bg-amber-50 border border-amber-200 mb-6 text-sm sm:text-base font-heading font-bold tabular-nums">
                  <span className="inline-flex items-center gap-1.5 text-orange-800">
                    <Sun className="w-4 h-4 text-orange-500" aria-hidden="true" />
                    Player 1: {scores[1]}
                  </span>
                  <span className="text-amber-300">·</span>
                  <span className="inline-flex items-center gap-1.5 text-sky-800">
                    <Star className="w-4 h-4 text-sky-500" aria-hidden="true" />
                    Player 2: {scores[2]}
                  </span>
                </div>

                {/* Primary Switch-Roles Button */}
                <button
                  type="button"
                  onClick={handleNextRound}
                  className={`w-full sm:w-auto min-w-[260px] min-h-[56px] px-7 rounded-2xl border-b-4 font-heading font-bold text-base sm:text-lg shadow-md transition-all active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${nextMeta.solidBtn}`}
                >
                  <nextMeta.Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Next Round · {nextMeta.name} Hides</span>
                </button>

                {/* Replay & Level Controls */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={handleReplayNewMatch}
                    className="min-h-[44px] px-4 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>Play Again</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleChangeLevel}
                    className="min-h-[44px] px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  >
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>Change Level</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </GameFullscreenContainer>
    </div>
  );
};
