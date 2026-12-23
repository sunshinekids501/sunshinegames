import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Home,
  Lightbulb,
  Music,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
  Volume2,
  VolumeX
} from 'lucide-react';
import { recordGameProgress } from '../../utils/gameProgress';
import { UserStats } from '../../types/game';
import { speak, stopSpeech } from '../../utils/speech';
import {
  AnimalId,
  DIFFICULTY_CONFIG,
  DifficultyId,
  GUESS_ANIMALS,
  GuessAnimalItem,
  HABITATS,
  HabitatId,
  buildRoundChoices,
  getAnimalsForHabitat,
  getCluesForDifficulty,
  getPointsForClue,
  loadUsedAnimalIds,
  saveUsedAnimalIds,
  shuffleArray
} from './animalCluesData';
import { AnimalIllustration, MysteryPassIllustration } from './AnimalIllustrations';
import { guessAnimalAudio } from './guessAnimalAudio';

interface GuessMyAnimalGameProps {
  stats: UserStats;
  onToggleSound: () => void;
  onBackToHub: () => void;
}

type GamePhase =
  | 'WELCOME'
  | 'PICK_ANIMAL'
  | 'PASS_DEVICE'
  | 'GUESSING'
  | 'REVEAL'
  | 'END_SCREEN';

const ROUNDS_PER_SET = 5;
const ROUND_TIME_SECONDS = 90;

export const GuessMyAnimalGame: React.FC<GuessMyAnimalGameProps> = ({
  stats,
  onToggleSound,
  onBackToHub
}) => {
  // Always scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // All game state lives strictly in browser memory (no localStorage or backend)
  const [phase, setPhase] = useState<GamePhase>('WELCOME');
  const [player1Input, setPlayer1Input] = useState<string>('');
  const [player2Input, setPlayer2Input] = useState<string>('');
  const [player1Name, setPlayer1Name] = useState<string>('Player 1');
  const [player2Name, setPlayer2Name] = useState<string>('Player 2');

  const [scores, setScores] = useState<{ p1: number; p2: number }>({ p1: 0, p2: 0 });
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [targetEndRound, setTargetEndRound] = useState<number>(ROUNDS_PER_SET);
  const [habitat, setHabitat] = useState<HabitatId>('all');
  const [difficulty, setDifficulty] = useState<DifficultyId>('easy');
  const [usedAnimalIds, setUsedAnimalIds] = useState<AnimalId[]>(() => loadUsedAnimalIds());

  // Persist discovered animals locally so they don't repeat across sessions
  useEffect(() => {
    saveUsedAnimalIds(usedAnimalIds);
  }, [usedAnimalIds]);

  const diffConfig = DIFFICULTY_CONFIG[difficulty];
  const habitatMeta = HABITATS.find(h => h.id === habitat) || HABITATS[0];
  const packAnimals = getAnimalsForHabitat(habitat);
  const discoveredInPack = packAnimals.filter(a => usedAnimalIds.includes(a.id)).length;

  // Current round state
  const [pickerChoices, setPickerChoices] = useState<GuessAnimalItem[]>([]);
  const [guesserChoices, setGuesserChoices] = useState<GuessAnimalItem[]>([]);
  const [secretAnimal, setSecretAnimal] = useState<GuessAnimalItem | null>(null);
  const [cluesRevealed, setCluesRevealed] = useState<number>(1);
  const [wrongGuessIds, setWrongGuessIds] = useState<AnimalId[]>([]);
  const [encouragementMsg, setEncouragementMsg] = useState<string>('');
  const [roundPointsEarned, setRoundPointsEarned] = useState<number>(0);
  const [roundOutcome, setRoundOutcome] = useState<'guessed' | 'timeout'>('guessed');
  const [timeLeft, setTimeLeft] = useState<number>(ROUND_TIME_SECONDS);

  // Music toggle (optional background music)
  const [musicEnabled, setMusicEnabled] = useState<boolean>(false);

  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  // Alternate roles every round: odd rounds -> P1 picks, P2 guesses; even rounds -> P2 picks, P1 guesses
  const isPlayer1ClueGiver = roundNumber % 2 === 1;
  const clueGiverName = isPlayer1ClueGiver ? player1Name : player2Name;
  const guesserName = isPlayer1ClueGiver ? player2Name : player1Name;

  // Manage background music cleanly
  useEffect(() => {
    if (stats.soundEnabled && musicEnabled) {
      guessAnimalAudio.startBackgroundMusic(stats.soundEnabled, musicEnabled);
    } else {
      guessAnimalAudio.stopBackgroundMusic();
    }
  }, [stats.soundEnabled, musicEnabled]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSpeech();
      guessAnimalAudio.stopBackgroundMusic();
    };
  }, []);

  // Round countdown timer during GUESSING phase (90s gentle limit)
  useEffect(() => {
    if (phase !== 'GUESSING') return;

    const timer = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase]);

  // Handle gentle timeout when timeLeft reaches 0 during GUESSING
  useEffect(() => {
    if (phase === 'GUESSING' && timeLeft === 0 && secretAnimal) {
      setRoundOutcome('timeout');
      setRoundPointsEarned(0);
      setPhase('REVEAL');
      guessAnimalAudio.playEncouragement(soundEnabledRef.current);
      speak(
        `Time is up! The secret animal was ${secretAnimal.name}! ${secretAnimal.fact}`,
        { enabled: soundEnabledRef.current }
      );
    }
  }, [phase, timeLeft, secretAnimal]);

  const setupRound = useCallback(
    (
      nextRound: number,
      currentUsedIds: AnimalId[],
      selectedHabitat: HabitatId,
      selectedDifficulty: DifficultyId
    ) => {
      const { choices, resetUsedPool } = buildRoundChoices(
        currentUsedIds,
        selectedHabitat,
        selectedDifficulty
      );
      if (resetUsedPool) {
        const packIds = new Set(getAnimalsForHabitat(selectedHabitat).map(a => a.id));
        setUsedAnimalIds(prev => prev.filter(id => !packIds.has(id)));
      }
      setPickerChoices(choices);
      setGuesserChoices([]);
      setSecretAnimal(null);
      setCluesRevealed(1);
      setWrongGuessIds([]);
      setEncouragementMsg('');
      setRoundPointsEarned(0);
      setRoundOutcome('guessed');
      setTimeLeft(ROUND_TIME_SECONDS);
      setRoundNumber(nextRound);
      setPhase('PICK_ANIMAL');

      const nextIsP1Picker = nextRound % 2 === 1;
      const nextPicker = nextIsP1Picker ? player1Name : player2Name;
      speak(`${nextPicker}, secretly pick an animal!`, {
        enabled: soundEnabledRef.current
      });
    },
    [player1Name, player2Name]
  );

  const handleStartGame = () => {
    const cleanP1 = player1Input.trim() || 'Player 1';
    const cleanP2 = player2Input.trim() || 'Player 2';
    setPlayer1Name(cleanP1);
    setPlayer2Name(cleanP2);
    setScores({ p1: 0, p2: 0 });
    setTargetEndRound(ROUNDS_PER_SET);

    const { choices, resetUsedPool } = buildRoundChoices(usedAnimalIds, habitat, difficulty);
    if (resetUsedPool) {
      const packIds = new Set(getAnimalsForHabitat(habitat).map(a => a.id));
      setUsedAnimalIds(prev => prev.filter(id => !packIds.has(id)));
    }
    setPickerChoices(choices);
    setGuesserChoices([]);
    setSecretAnimal(null);
    setCluesRevealed(1);
    setWrongGuessIds([]);
    setEncouragementMsg('');
    setRoundPointsEarned(0);
    setRoundOutcome('guessed');
    setTimeLeft(ROUND_TIME_SECONDS);
    setRoundNumber(1);
    setPhase('PICK_ANIMAL');

    guessAnimalAudio.playReadyChime(stats.soundEnabled);
    speak(`${cleanP1}, secretly pick an animal!`, { enabled: stats.soundEnabled });
  };

  const handleRestartToWelcome = () => {
    stopSpeech();
    setPhase('WELCOME');
    setScores({ p1: 0, p2: 0 });
    setRoundNumber(1);
    setTargetEndRound(ROUNDS_PER_SET);
    setSecretAnimal(null);
  };

  const handleResetDiscoveredPack = () => {
    guessAnimalAudio.playPop(stats.soundEnabled);
    if (habitat === 'all') {
      setUsedAnimalIds([]);
    } else {
      const packIds = new Set(getAnimalsForHabitat(habitat).map(a => a.id));
      setUsedAnimalIds(prev => prev.filter(id => !packIds.has(id)));
    }
  };

  const handleClueGiverPick = (animal: GuessAnimalItem) => {
    guessAnimalAudio.playPop(stats.soundEnabled);

    // Record this animal as seen so it doesn't repeat until the pack is exhausted
    setUsedAnimalIds(prev => (prev.includes(animal.id) ? prev : [...prev, animal.id]));
    setSecretAnimal(animal);

    // Shuffle the choices again so position gives zero hint to the guessing player
    setGuesserChoices(shuffleArray(pickerChoices));
    setPhase('PASS_DEVICE');

    speak(
      `Pass the device to ${guesserName}! Tap I'm ready when you have it.`,
      { enabled: stats.soundEnabled }
    );
  };

  const handleGuesserReady = () => {
    if (!secretAnimal) return;
    guessAnimalAudio.playReadyChime(stats.soundEnabled);
    setCluesRevealed(1);
    setWrongGuessIds([]);
    setEncouragementMsg('');
    setTimeLeft(ROUND_TIME_SECONDS);
    setPhase('GUESSING');

    const activeClues = getCluesForDifficulty(secretAnimal, difficulty);
    speak(`Clue 1: ${activeClues[0]}`, { enabled: stats.soundEnabled });
  };

  const handleRevealNextClue = () => {
    if (!secretAnimal || cluesRevealed >= 3) return;
    const nextClueIndex = cluesRevealed + 1;
    setCluesRevealed(nextClueIndex);
    setEncouragementMsg('');
    guessAnimalAudio.playPop(stats.soundEnabled);

    const activeClues = getCluesForDifficulty(secretAnimal, difficulty);
    speak(`Clue ${nextClueIndex}: ${activeClues[nextClueIndex - 1]}`, {
      enabled: stats.soundEnabled
    });
  };

  const handleSpeakCurrentClues = () => {
    if (!secretAnimal) return;
    const activeClues = getCluesForDifficulty(secretAnimal, difficulty);
    const latestClue = activeClues[cluesRevealed - 1];
    speak(`Clue ${cluesRevealed}: ${latestClue}`, { enabled: stats.soundEnabled });
  };

  const handleGuesserPick = (choice: GuessAnimalItem) => {
    if (!secretAnimal || phase !== 'GUESSING') return;
    if (wrongGuessIds.includes(choice.id)) return;

    if (choice.id === secretAnimal.id) {
      // Correct guess!
      const earned = getPointsForClue(cluesRevealed, difficulty);
      setRoundPointsEarned(earned);
      setRoundOutcome('guessed');
      setScores(prev =>
        isPlayer1ClueGiver
          ? { ...prev, p2: prev.p2 + earned }
          : { ...prev, p1: prev.p1 + earned }
      );
      setPhase('REVEAL');
      recordGameProgress('guess-my-animal', 1);
      guessAnimalAudio.playCorrectChime(stats.soundEnabled);

      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.65 }
      });

      const praisePrefix =
        cluesRevealed === 1
          ? `Amazing ${guesserName}! You guessed ${secretAnimal.name} on the very first clue!`
          : `Hooray ${guesserName}! You guessed ${secretAnimal.name}!`;
      speak(`${praisePrefix} ${secretAnimal.fact}`, { enabled: stats.soundEnabled });
    } else {
      // Gentle encouragement for wrong guess
      setWrongGuessIds(prev => [...prev, choice.id]);
      guessAnimalAudio.playEncouragement(stats.soundEnabled);

      const prompts = [
        `Nice try! That's the ${choice.name}. Try another animal!`,
        `Good guess! Not the ${choice.name} this time — have another look!`,
        `Almost! Have another try${cluesRevealed < 3 ? ' or tap Next Clue!' : '!'}`
      ];
      const msg = prompts[wrongGuessIds.length % prompts.length];
      setEncouragementMsg(msg);
      speak(msg, { enabled: stats.soundEnabled });
    }
  };

  const handleNextAfterReveal = () => {
    stopSpeech();
    if (roundNumber >= targetEndRound) {
      setPhase('END_SCREEN');
      guessAnimalAudio.playEndFanfare(stats.soundEnabled);
      confetti({
        particleCount: 95,
        spread: 85,
        origin: { y: 0.55 }
      });

      const isTie = scores.p1 === scores.p2;
      if (isTie) {
        speak(
          `What a great game! ${player1Name} and ${player2Name} tied! You are both animal superstars!`,
          { enabled: stats.soundEnabled }
        );
      } else {
        speak(
          `Hooray! ${player1Name} and ${player2Name} played an awesome game! Ready to play again?`,
          { enabled: stats.soundEnabled }
        );
      }
      return;
    }

    setupRound(roundNumber + 1, usedAnimalIds, habitat, difficulty);
  };

  const handleContinuePlaying = () => {
    stopSpeech();
    setTargetEndRound(prev => prev + ROUNDS_PER_SET);
    setupRound(roundNumber + 1, usedAnimalIds, habitat, difficulty);
  };

  const handlePlayAgainSamePlayers = () => {
    stopSpeech();
    setScores({ p1: 0, p2: 0 });
    setTargetEndRound(ROUNDS_PER_SET);
    setupRound(1, usedAnimalIds, habitat, difficulty);
  };

  const handleBackHome = () => {
    stopSpeech();
    guessAnimalAudio.stopBackgroundMusic();
    onBackToHub();
  };

  // Format timer display mm:ss
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  const timerPercent = Math.round((timeLeft / ROUND_TIME_SECONDS) * 100);

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pb-8">
      {/* Compact Top Game Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-5 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-2.5 sm:py-3 rounded-3xl border-2 border-amber-200 shadow-sm">
        <button
          type="button"
          onClick={handleBackHome}
          className="min-h-[44px] flex items-center gap-1.5 px-3 sm:px-3.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-heading font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label="Back to Games"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Games</span>
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-xl shrink-0" aria-hidden="true">🐾</span>
          <h1 className="font-heading font-bold text-base sm:text-xl text-amber-950 whitespace-nowrap truncate">
            Guess My Animal
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMusicEnabled(prev => !prev)}
            className={`min-h-[44px] min-w-[44px] px-2.5 rounded-2xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 text-xs font-bold ${
              musicEnabled && stats.soundEnabled
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
            title={musicEnabled ? 'Turn Off Music' : 'Turn On Gentle Music'}
            aria-label={musicEnabled ? 'Turn Off Music' : 'Turn On Gentle Music'}
          >
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">Music</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl transition-colors cursor-pointer"
            title={stats.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
            aria-label={stats.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
          >
            {stats.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {phase !== 'WELCOME' && (
            <button
              type="button"
              onClick={handleRestartToWelcome}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-orange-100 hover:bg-orange-200 text-orange-800 rounded-2xl transition-colors cursor-pointer"
              title="Restart Game"
              aria-label="Restart Game"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Live Score & Round Header (shown during active rounds) */}
      {phase !== 'WELCOME' && phase !== 'END_SCREEN' && (
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
          {/* Player 1 Score Card */}
          <div
            className={`rounded-2xl p-3 border-2 transition-all flex items-center justify-between ${
              isPlayer1ClueGiver
                ? 'bg-amber-50 border-amber-300'
                : 'bg-emerald-50 border-emerald-400 shadow-sm'
            }`}
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-500 truncate">{player1Name}</p>
              <p className="text-[11px] font-bold text-amber-800 truncate">
                {isPlayer1ClueGiver ? '🤫 Clue Giver' : '🔍 Guesser'}
              </p>
            </div>
            <span className="font-heading font-bold text-xl sm:text-2xl text-slate-800 tabular-nums ml-2">
              {scores.p1}
            </span>
          </div>

          {/* Round Indicator */}
          <div className="bg-white rounded-2xl p-2.5 sm:p-3 border-2 border-amber-200 flex flex-col items-center justify-center text-center">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wide">
              Round
            </span>
            <span className="font-heading font-bold text-lg sm:text-xl text-slate-800 tabular-nums leading-tight">
              {roundNumber} / {targetEndRound}
            </span>
            <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap">
              {habitatMeta.emoji} {diffConfig.label}
            </span>
          </div>

          {/* Player 2 Score Card */}
          <div
            className={`rounded-2xl p-3 border-2 transition-all flex items-center justify-between ${
              !isPlayer1ClueGiver
                ? 'bg-amber-50 border-amber-300'
                : 'bg-emerald-50 border-emerald-400 shadow-sm'
            }`}
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-500 truncate">{player2Name}</p>
              <p className="text-[11px] font-bold text-emerald-800 truncate">
                {!isPlayer1ClueGiver ? '🤫 Clue Giver' : '🔍 Guesser'}
              </p>
            </div>
            <span className="font-heading font-bold text-xl sm:text-2xl text-slate-800 tabular-nums ml-2">
              {scores.p2}
            </span>
          </div>
        </div>
      )}

      {/* PHASE 1: WELCOME SCREEN */}
      {phase === 'WELCOME' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-4 border-amber-200 text-center">
          <div className="flex justify-center gap-3 mb-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 animate-bounce-gentle">
              <AnimalIllustration animalId="giraffe" className="w-full h-full" />
            </div>
            <div className="w-20 h-20 sm:w-24 sm:h-24 animate-float">
              <AnimalIllustration animalId="octopus" className="w-full h-full" />
            </div>
            <div className="w-20 h-20 sm:w-24 sm:h-24 animate-bounce-gentle">
              <AnimalIllustration animalId="panda" className="w-full h-full" />
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-amber-950 mb-2">
            Guess My Animal
          </h2>
          <p className="text-slate-600 font-medium text-sm sm:text-base max-w-md mx-auto mb-5">
            {GUESS_ANIMALS.length} animals across 4 habitats! Pick a secret animal, pass the device, and guess from spoken clues.
          </p>

          {/* Visual 3-step How to Play */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-5 text-left">
            <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 flex items-center sm:flex-col sm:text-center gap-3 sm:gap-1">
              <span className="text-2xl sm:text-3xl shrink-0">🤫</span>
              <div>
                <p className="font-heading font-bold text-sm text-amber-950">1. Pick Secretly</p>
                <p className="text-xs text-slate-600">
                  Choose 1 of {diffConfig.choiceCount} animals
                </p>
              </div>
            </div>
            <div className="bg-sky-50 p-3 rounded-2xl border border-sky-200 flex items-center sm:flex-col sm:text-center gap-3 sm:gap-1">
              <span className="text-2xl sm:text-3xl shrink-0">📱</span>
              <div>
                <p className="font-heading font-bold text-sm text-sky-950">2. Pass Device</p>
                <p className="text-xs text-slate-600">Hand it to the other player</p>
              </div>
            </div>
            <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 flex items-center sm:flex-col sm:text-center gap-3 sm:gap-1">
              <span className="text-2xl sm:text-3xl shrink-0">🌟</span>
              <div>
                <p className="font-heading font-bold text-sm text-emerald-950">3. Guess & Switch</p>
                <p className="text-xs text-slate-600">Listen to clues & take turns!</p>
              </div>
            </div>
          </div>

          {/* Habitat Pack Selector */}
          <div className="bg-sky-50/70 rounded-2xl p-4 border-2 border-sky-200 mb-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="font-heading font-bold text-sm text-sky-950">
                Habitat Pack
              </span>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-800">
                <span className="tabular-nums">
                  {discoveredInPack} / {packAnimals.length} seen
                </span>
                {discoveredInPack > 0 && (
                  <button
                    type="button"
                    onClick={handleResetDiscoveredPack}
                    className="underline hover:text-sky-950 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {HABITATS.map(h => {
                const isSelected = habitat === h.id;
                const hAnimals = getAnimalsForHabitat(h.id);
                const hSeen = hAnimals.filter(a => usedAnimalIds.includes(a.id)).length;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      guessAnimalAudio.playPop(stats.soundEnabled);
                      setHabitat(h.id);
                    }}
                    className={`min-h-[56px] px-2.5 py-2 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-sky-500 border-sky-700 text-white shadow-sm'
                        : 'bg-white border-sky-200 text-slate-700 hover:bg-sky-100'
                    } ${h.id === 'all' ? 'col-span-2 sm:col-span-1' : ''}`}
                  >
                    <span className="text-lg leading-none mb-0.5" aria-hidden="true">
                      {h.emoji}
                    </span>
                    <span className="font-heading font-bold text-xs leading-tight whitespace-nowrap">
                      {h.id === 'all' ? 'All Packs' : h.label}
                    </span>
                    <span
                      className={`text-[10px] font-bold tabular-nums mt-0.5 ${
                        isSelected ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      {hSeen}/{hAnimals.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Selector */}
          <div className="bg-emerald-50/70 rounded-2xl p-4 border-2 border-emerald-200 mb-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="font-heading font-bold text-sm text-emerald-950">
                Difficulty
              </span>
              <span className="text-xs font-bold text-emerald-800">
                {diffConfig.shortDesc}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['easy', 'medium', 'hard'] as DifficultyId[]).map(level => {
                const cfg = DIFFICULTY_CONFIG[level];
                const isSelected = difficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => {
                      guessAnimalAudio.playPop(stats.soundEnabled);
                      setDifficulty(level);
                    }}
                    className={`min-h-[48px] px-3 py-2 rounded-2xl border-2 font-heading font-bold text-sm transition-all cursor-pointer flex flex-col items-center justify-center ${
                      isSelected
                        ? level === 'easy'
                          ? 'bg-emerald-500 border-emerald-700 text-white shadow-sm'
                          : level === 'medium'
                          ? 'bg-amber-500 border-amber-700 text-white shadow-sm'
                          : 'bg-orange-500 border-orange-700 text-white shadow-sm'
                        : 'bg-white border-emerald-200 text-slate-700 hover:bg-emerald-100'
                    }`}
                  >
                    <span className="whitespace-nowrap">{cfg.label}</span>
                    <span
                      className={`text-[10px] font-bold ${
                        isSelected ? 'text-white/90' : 'text-slate-400'
                      }`}
                    >
                      {cfg.choiceCount} choices
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Player Names */}
          <div className="bg-amber-50/70 rounded-2xl p-4 sm:p-5 border-2 border-amber-200 mb-6 text-left">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-amber-700" />
              <span className="font-heading font-bold text-sm text-amber-950">
                Player Names (Optional)
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="p1-name"
                  className="block text-xs font-bold text-slate-600 mb-1"
                >
                  Player 1
                </label>
                <input
                  id="p1-name"
                  type="text"
                  maxLength={18}
                  value={player1Input}
                  onChange={e => setPlayer1Input(e.target.value)}
                  placeholder="Player 1"
                  className="w-full px-4 py-3 bg-white rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none font-bold text-slate-800 text-base"
                />
              </div>
              <div>
                <label
                  htmlFor="p2-name"
                  className="block text-xs font-bold text-slate-600 mb-1"
                >
                  Player 2
                </label>
                <input
                  id="p2-name"
                  type="text"
                  maxLength={18}
                  value={player2Input}
                  onChange={e => setPlayer2Input(e.target.value)}
                  placeholder="Player 2"
                  className="w-full px-4 py-3 bg-white rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none font-bold text-slate-800 text-base"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl font-heading font-bold text-xl shadow-lg border-b-4 border-orange-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center justify-center gap-3"
          >
            <Play className="w-6 h-6 fill-white" />
            <span>Start Playing!</span>
          </button>

          <p className="text-xs text-slate-400 font-semibold mt-4">
            5 Rounds · {diffConfig.label} · {habitatMeta.label} · Works Offline
          </p>
        </div>
      )}

      {/* PHASE 2: CLUE GIVER PICKS SECRET ANIMAL */}
      {phase === 'PICK_ANIMAL' && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-lg border-4 border-amber-200">
          <div className="text-center mb-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold border border-amber-300 mb-2">
              <span>🤫</span>
              <span>{guesserName}, look away!</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-800">
              {clueGiverName}, pick a secret animal!
            </h2>
            <p className="text-sm text-slate-600 font-medium mt-1">
              Tap one picture below. {guesserName} will try to guess it from clues!
            </p>
          </div>

          <div
            className={
              pickerChoices.length > 4
                ? 'grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5'
                : 'grid grid-cols-2 gap-4'
            }
          >
            {pickerChoices.map(animal => (
              <div
                key={animal.id}
                onClick={() => handleClueGiverPick(animal)}
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClueGiverPick(animal);
                  }
                }}
                className={`relative ${animal.cardBg} ${animal.borderColor} border-4 rounded-3xl flex flex-col items-center justify-center gap-1.5 shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all cursor-pointer select-none ${
                  pickerChoices.length > 4
                    ? 'p-3 sm:p-4 min-h-[145px] sm:min-h-[175px]'
                    : 'p-4 sm:p-5 min-h-[170px] sm:min-h-[200px]'
                }`}
              >
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    speak(animal.name, { enabled: stats.soundEnabled });
                  }}
                  className="absolute top-2 right-2 p-2 bg-white/85 hover:bg-white text-slate-700 rounded-full shadow-sm cursor-pointer"
                  aria-label={`Hear ${animal.name}`}
                  title={`Hear "${animal.name}"`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                <AnimalIllustration
                  animalId={animal.id}
                  className={
                    pickerChoices.length > 4
                      ? 'w-20 h-20 sm:w-24 sm:h-24'
                      : 'w-28 h-28 sm:w-32 sm:h-32'
                  }
                />
                <span
                  className={`font-heading font-bold text-slate-800 ${
                    pickerChoices.length > 4 ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
                  }`}
                >
                  {animal.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 3: PASS-THE-DEVICE SCREEN (STRICTLY HIDES SELECTED ANIMAL) */}
      {phase === 'PASS_DEVICE' && (
        <div className="bg-gradient-to-b from-amber-50 to-orange-50 rounded-3xl p-6 sm:p-10 shadow-xl border-4 border-amber-300 text-center">
          <div className="flex justify-center mb-4">
            <div className="animate-bounce-gentle">
              <MysteryPassIllustration className="w-36 h-36 sm:w-44 sm:h-44" />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-amber-900 rounded-full text-xs font-bold border-2 border-amber-200 mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Secret Animal Safely Hidden!</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-amber-950 mb-2">
            Pass the device to {guesserName}!
          </h2>
          <p className="text-slate-600 font-medium text-base max-w-md mx-auto mb-8">
            {clueGiverName} picked a secret animal. When {guesserName} is holding the screen, tap the big button below!
          </p>

          <button
            onClick={handleGuesserReady}
            className="w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-3xl font-heading font-bold text-2xl shadow-xl border-b-4 border-teal-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center justify-center gap-3"
          >
            <CheckCircle2 className="w-7 h-7" />
            <span>I&apos;m Ready!</span>
          </button>
        </div>
      )}

      {/* PHASE 4: GUESSING PLAYER RECEIVES PROGRESSIVE CLUES */}
      {phase === 'GUESSING' && secretAnimal && (
        <div className="space-y-4">
          {/* Clue Box + Gentle Timer */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-lg border-4 border-sky-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-heading font-bold text-sm sm:text-base text-sky-900">
                🔍 {guesserName}&apos;s Turn to Guess!
              </span>

              {/* Gentle Round Timer (1-2 min cap) */}
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                <span className="tabular-nums">{formattedTime}</span>
              </div>
            </div>

            {/* Timer visual bar */}
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-1000"
                style={{ width: `${timerPercent}%` }}
              />
            </div>

            {/* Revealed Clues List */}
            <div className="space-y-2.5 mb-4">
              {getCluesForDifficulty(secretAnimal, difficulty)
                .slice(0, cluesRevealed)
                .map((clueText, idx) => {
                  const isLatest = idx === cluesRevealed - 1;
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 transition-all ${
                      isLatest
                        ? 'bg-sky-50 border-sky-300 shadow-sm'
                        : 'bg-slate-50 border-slate-200 opacity-85'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="px-2.5 py-0.5 bg-sky-500 text-white rounded-xl font-heading font-bold text-xs shrink-0 mt-0.5">
                        Clue {idx + 1}
                      </span>
                      <p className="font-heading font-bold text-base sm:text-lg text-slate-800 leading-snug">
                        &ldquo;{clueText}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(`Clue ${idx + 1}: ${clueText}`, { enabled: stats.soundEnabled })}
                      className="p-2.5 bg-white hover:bg-sky-100 text-sky-700 rounded-xl border border-sky-200 shrink-0 cursor-pointer"
                      aria-label={`Listen to Clue ${idx + 1}`}
                      title="Hear clue again"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Clue Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSpeakCurrentClues}
                className="px-4 py-2.5 bg-sky-100 hover:bg-sky-200 text-sky-900 rounded-2xl font-heading font-bold text-sm cursor-pointer flex items-center gap-2 transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                <span>Read Clue Aloud</span>
              </button>

              {cluesRevealed < 3 ? (
                <button
                  type="button"
                  onClick={handleRevealNextClue}
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-amber-950 rounded-2xl font-heading font-bold text-sm shadow-sm border-b-2 border-amber-600 cursor-pointer flex items-center gap-2 transition-transform active:scale-95"
                >
                  <Lightbulb className="w-4 h-4" />
                  <span>Need Another Clue? ({cluesRevealed}/3)</span>
                </button>
              ) : (
                <span className="text-xs font-bold text-slate-500">
                  All 3 clues shown!
                </span>
              )}
            </div>

            {/* Bonus Points Tip */}
            {!encouragementMsg && cluesRevealed < 3 && (
              <p className="text-xs font-bold text-emerald-700 mt-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {difficulty === 'easy'
                    ? cluesRevealed === 1
                      ? 'Bonus tip: Guess on Clue 1 to earn +2 points!'
                      : 'Take your time and pick the matching animal!'
                    : `Guess now on Clue ${cluesRevealed} to earn +${getPointsForClue(cluesRevealed, difficulty)} points!`}
                </span>
              </p>
            )}

            {/* Gentle Encouragement Banner */}
            {encouragementMsg && (
              <div className="mt-3 p-3 bg-amber-50 border-2 border-amber-300 rounded-2xl text-amber-900 font-heading font-bold text-sm text-center animate-bounce-gentle">
                💛 {encouragementMsg}
              </div>
            )}
          </div>

          {/* 4 or 6 Answer Animal Choices */}
          <div
            className={
              guesserChoices.length > 4
                ? 'grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5'
                : 'grid grid-cols-2 gap-3.5 sm:gap-4'
            }
          >
            {guesserChoices.map(choice => {
              const isTriedWrong = wrongGuessIds.includes(choice.id);
              const isSixGrid = guesserChoices.length > 4;
              return (
                <div
                  key={choice.id}
                  onClick={() => !isTriedWrong && handleGuesserPick(choice)}
                  role="button"
                  tabIndex={isTriedWrong ? -1 : 0}
                  onKeyDown={e => {
                    if (!isTriedWrong && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleGuesserPick(choice);
                    }
                  }}
                  aria-disabled={isTriedWrong}
                  className={`relative rounded-3xl border-4 flex flex-col items-center justify-center gap-1 transition-all select-none ${
                    isSixGrid
                      ? 'p-3 min-h-[140px] sm:min-h-[168px]'
                      : 'p-4 min-h-[160px] sm:min-h-[185px]'
                  } ${
                    isTriedWrong
                      ? 'bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed'
                      : `${choice.cardBg} ${choice.borderColor} shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95 cursor-pointer`
                  }`}
                >
                  {!isTriedWrong && (
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        speak(choice.name, { enabled: stats.soundEnabled });
                      }}
                      className="absolute top-2 right-2 p-2 bg-white/85 hover:bg-white text-slate-700 rounded-full shadow-sm cursor-pointer"
                      aria-label={`Hear ${choice.name}`}
                      title={`Hear "${choice.name}"`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}

                  <AnimalIllustration
                    animalId={choice.id}
                    className={
                      isSixGrid
                        ? 'w-20 h-20 sm:w-24 sm:h-24'
                        : 'w-24 h-24 sm:w-28 sm:h-28'
                    }
                  />
                  <span
                    className={`font-heading font-bold text-slate-800 ${
                      isSixGrid ? 'text-base sm:text-lg' : 'text-lg'
                    }`}
                  >
                    {choice.name}
                  </span>
                  {isTriedWrong && (
                    <span className="text-[11px] font-bold text-slate-500">
                      Try another!
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PHASE 5: REVEAL ANIMAL + FUN FACT */}
      {phase === 'REVEAL' && secretAnimal && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-emerald-300 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 text-emerald-900 rounded-full text-xs font-bold border border-emerald-300 mb-4">
            {roundOutcome === 'guessed' ? (
              <>
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span>
                  Great job, {guesserName}! +{roundPointsEarned}{' '}
                  {roundPointsEarned === 1
                    ? 'Point'
                    : roundPointsEarned === 3
                    ? 'Points (First Clue Bonus!)'
                    : 'Points (Bonus!)'}
                </span>
              </>
            ) : (
              <span>⏰ Time&apos;s Up! Let&apos;s meet the animal!</span>
            )}
          </div>

          <div className="flex justify-center mb-3">
            <div className="w-40 h-40 sm:w-44 sm:h-44 animate-bounce-gentle">
              <AnimalIllustration animalId={secretAnimal.id} className="w-full h-full" />
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-800 mb-1">
            It&apos;s a {secretAnimal.name}!
          </h2>
          <p className="text-sm font-bold text-amber-600 mb-4">
            &ldquo;{secretAnimal.soundCue}&rdquo;
          </p>

          {/* Interesting Fact Box */}
          <div className="bg-amber-50 rounded-2xl p-4 sm:p-5 border-2 border-amber-200 max-w-lg mx-auto mb-6 text-left flex items-start gap-3">
            <span className="text-2xl shrink-0">💡</span>
            <div className="flex-1">
              <p className="font-heading font-bold text-xs uppercase tracking-wider text-amber-800 mb-1">
                Fun Animal Fact
              </p>
              <p className="text-slate-700 font-semibold text-sm sm:text-base leading-relaxed">
                {secretAnimal.fact}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speak(secretAnimal.fact, { enabled: stats.soundEnabled })}
              className="p-2 bg-white hover:bg-amber-100 text-amber-800 rounded-xl border border-amber-200 shrink-0 cursor-pointer"
              aria-label="Hear fun fact"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleNextAfterReveal}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl font-heading font-bold text-xl shadow-lg border-b-4 border-orange-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2.5"
          >
            <span>
              {roundNumber >= targetEndRound ? 'See Final Scores!' : 'Switch Roles & Next Round'}
            </span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* PHASE 6: FRIENDLY END SCREEN */}
      {phase === 'END_SCREEN' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-4 border-amber-300 text-center">
          <div className="inline-flex p-4 bg-yellow-100 text-amber-600 rounded-3xl mb-3">
            <Trophy className="w-12 h-12" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-amber-950 mb-2">
            {scores.p1 === scores.p2
              ? "It's a Super Tie!"
              : 'Hooray! What a Great Game!'}
          </h2>
          <p className="text-slate-600 font-medium text-base max-w-md mx-auto mb-6">
            {scores.p1 === scores.p2
              ? `${player1Name} and ${player2Name} both scored the exact same! You are both Animal Superstars!`
              : `${player1Name} and ${player2Name} made an awesome guessing team!`}
          </p>

          {/* Both Players' Score Cards (Warm & Celebratory, No Harsh Loser Labels) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-8">
            <div className="bg-amber-50 border-3 border-amber-300 rounded-3xl p-5 flex flex-col items-center">
              <div className="w-16 h-16 mb-2">
                <AnimalIllustration animalId="lion" className="w-full h-full" />
              </div>
              <p className="font-heading font-bold text-lg text-slate-800">{player1Name}</p>
              <p className="font-heading font-bold text-3xl text-amber-600 tabular-nums mt-1">
                {scores.p1} {scores.p1 === 1 ? 'Point' : 'Points'}
              </p>
              <span className="text-xs font-bold text-amber-800 mt-1">
                ⭐ Animal Superstar
              </span>
            </div>

            <div className="bg-emerald-50 border-3 border-emerald-300 rounded-3xl p-5 flex flex-col items-center">
              <div className="w-16 h-16 mb-2">
                <AnimalIllustration animalId="frog" className="w-full h-full" />
              </div>
              <p className="font-heading font-bold text-lg text-slate-800">{player2Name}</p>
              <p className="font-heading font-bold text-3xl text-emerald-600 tabular-nums mt-1">
                {scores.p2} {scores.p2 === 1 ? 'Point' : 'Points'}
              </p>
              <span className="text-xs font-bold text-emerald-800 mt-1">
                🌟 Animal Superstar
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleContinuePlaying}
              className="w-full sm:w-auto px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-heading font-bold text-base shadow-md border-b-4 border-emerald-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Keep Playing (+5 Rounds)</span>
            </button>

            <button
              onClick={handlePlayAgainSamePlayers}
              className="w-full sm:w-auto px-7 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold text-base shadow-md border-b-4 border-amber-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>

            <button
              onClick={handleBackHome}
              className="w-full sm:w-auto px-7 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-heading font-bold text-base border-2 border-slate-300 transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
