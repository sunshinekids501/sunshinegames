import React, { useState, useEffect, useRef, useCallback } from 'react';
import { UserStats, Sticker } from '../../types/game';
import {
  MONSTER_LEVELS,
  CELEBRATION_PHRASES,
  MonsterLevelConfig,
  MonsterQuestion,
  FruitItem,
  generateMonsterQuestion,
  formatFruitLabel,
} from './monsterData';
import { MonsterCharacter, MonsterExpression } from './MonsterCharacter';
import { REWARD_STICKERS } from '../letties/wordData';
import {
  ArrowLeft,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  ArrowRight,
  Home,
  Undo2,
  Check,
  Sparkles,
  Lock,
  Lightbulb,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { speak, stopSpeech } from '../../utils/speech';
import { getAudioContext } from '../../utils/audio';

interface FeedHungryMonsterGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

interface FlyingFruit {
  id: string;
  emoji: string;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  active: boolean;
}

interface DragState {
  fruit: FruitItem;
  x: number;
  y: number;
  isOverTarget: boolean;
}

export const FeedHungryMonsterGame: React.FC<FeedHungryMonsterGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub,
  onOpenStickers,
}) => {
  // Saved progression in localStorage
  const [unlockedLevel, setUnlockedLevel] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('tinytots_monster_unlocked_level');
      return saved ? Math.max(1, Math.min(10, parseInt(saved, 10))) : 1;
    } catch {
      return 1;
    }
  });

  const [levelStars, setLevelStars] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('tinytots_monster_stars');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Level & round state
  const [currentLevelNum, setCurrentLevelNum] = useState<number>(1);
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const currentLevel: MonsterLevelConfig =
    MONSTER_LEVELS.find(l => l.level === currentLevelNum) || MONSTER_LEVELS[0];

  const [question, setQuestion] = useState<MonsterQuestion>(() =>
    generateMonsterQuestion(currentLevel, undefined, 0)
  );

  // Interactive round state
  const [fedPrimaryCount, setFedPrimaryCount] = useState<number>(0);
  const [fedSecondaryCount, setFedSecondaryCount] = useState<number>(0);
  const [eatenSubIndices, setEatenSubIndices] = useState<number[]>([]);
  const [tappedCountIndices, setTappedCountIndices] = useState<number[]>([]);
  const [wrongNumberChoices, setWrongNumberChoices] = useState<number[]>([]);

  // Monster feedback & animations
  const [monsterExpression, setMonsterExpression] = useState<MonsterExpression>('hungry');
  const [statusMessage, setStatusMessage] = useState<string>(question.promptText);
  const [roundStatus, setRoundStatus] = useState<'playing' | 'celebrating' | 'ready-for-next'>('playing');
  const [hintActive, setHintActive] = useState<boolean>(false);
  const [isLevelComplete, setIsLevelComplete] = useState<boolean>(false);
  const [levelModalSpeechDone, setLevelModalSpeechDone] = useState<boolean>(true);
  const [unlockedSticker, setUnlockedSticker] = useState<Sticker | null>(null);
  const [flyingFruits, setFlyingFruits] = useState<FlyingFruit[]>([]);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const isRoundTransitioning = roundStatus !== 'playing';

  // Refs for drop zone detection, timers, and latest sound state
  const monsterDropRef = useRef<HTMLDivElement>(null);
  const basketDropRef = useRef<HTMLDivElement>(null);
  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;

  const expressionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const roundTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const subPhaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const roundSequenceRef = useRef<number>(0);

  // Clean up timers and speech on unmount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return () => {
      roundSequenceRef.current += 1;
      if (expressionTimerRef.current) clearTimeout(expressionTimerRef.current);
      if (roundTimerRef.current) clearTimeout(roundTimerRef.current);
      if (subPhaseTimerRef.current) clearTimeout(subPhaseTimerRef.current);
      stopSpeech();
    };
  }, []);

  // If user mutes sound mid-celebration, immediately unlock Next / level buttons
  useEffect(() => {
    if (!stats.soundEnabled) {
      if (roundStatus === 'celebrating') {
        setRoundStatus('ready-for-next');
      }
      if (!levelModalSpeechDone) {
        setLevelModalSpeechDone(true);
      }
    }
  }, [stats.soundEnabled, roundStatus, levelModalSpeechDone]);

  // Web Audio sound effects (zero external dependencies)
  const playSound = useCallback(
    (type: 'chomp' | 'basket' | 'undo' | 'oops' | 'celebrate') => {
      if (!soundEnabledRef.current || typeof window === 'undefined') return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;

        if (type === 'chomp') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(280, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.08);
          osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.14);
          gain.gain.setValueAtTime(0.22, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.15);
        } else if (type === 'basket') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(420, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(640, ctx.currentTime + 0.09);
          gain.gain.setValueAtTime(0.18, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        } else if (type === 'undo') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(480, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1);
          gain.gain.setValueAtTime(0.14, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.11);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.11);
        } else if (type === 'oops') {
          [340, 290].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
            gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
            gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + idx * 0.1 + 0.14);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.1);
            osc.stop(ctx.currentTime + idx * 0.1 + 0.14);
          });
        } else if (type === 'celebrate') {
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
            gain.gain.setValueAtTime(0.18, ctx.currentTime + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.08);
            osc.stop(ctx.currentTime + idx * 0.08 + 0.3);
          });
        }
      } catch {
        // AudioContext blocked or unavailable
      }
    },
    []
  );

  // Set monster expression temporarily then return to hungry
  const flashExpression = useCallback((expr: MonsterExpression, durationMs = 500) => {
    if (expressionTimerRef.current) clearTimeout(expressionTimerRef.current);
    setMonsterExpression(expr);
    expressionTimerRef.current = setTimeout(() => {
      setMonsterExpression('hungry');
    }, durationMs);
  }, []);

  // Start a specific round for a level
  const loadRound = useCallback(
    (levelCfg: MonsterLevelConfig, nextRoundIdx: number, prevSig?: string) => {
      roundSequenceRef.current += 1;
      if (expressionTimerRef.current) clearTimeout(expressionTimerRef.current);
      if (roundTimerRef.current) clearTimeout(roundTimerRef.current);
      if (subPhaseTimerRef.current) clearTimeout(subPhaseTimerRef.current);

      const newQ = generateMonsterQuestion(levelCfg, prevSig, nextRoundIdx);
      setQuestion(newQ);
      setFedPrimaryCount(0);
      setFedSecondaryCount(0);
      setEatenSubIndices([]);
      setTappedCountIndices([]);
      setWrongNumberChoices([]);
      setHintActive(false);
      setMonsterExpression('hungry');
      setStatusMessage(newQ.promptText);
      setRoundStatus('playing');

      speak(newQ.speechText, { enabled: soundEnabledRef.current });
    },
    []
  );

  // Initialize or switch level
  const startLevel = useCallback(
    (levelNum: number) => {
      const targetCfg = MONSTER_LEVELS.find(l => l.level === levelNum) || MONSTER_LEVELS[0];
      setCurrentLevelNum(targetCfg.level);
      setRoundIndex(0);
      setIsLevelComplete(false);
      setLevelModalSpeechDone(true);
      setUnlockedSticker(null);
      loadRound(targetCfg, 0);
    },
    [loadRound]
  );

  // Speak initial round prompt on first mount
  useEffect(() => {
    speak(question.speechText, { enabled: soundEnabledRef.current });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spawn animated fruit flying from tapped button to drop target
  const spawnFlyingFruit = useCallback(
    (fruit: FruitItem, sourceEl: HTMLElement | null) => {
      if (!sourceEl) return;
      const targetEl =
        question.mode === 'basket' ? basketDropRef.current : monsterDropRef.current;
      if (!targetEl) return;

      const sRect = sourceEl.getBoundingClientRect();
      const tRect = targetEl.getBoundingClientRect();

      const startX = sRect.left + sRect.width / 2;
      const startY = sRect.top + sRect.height / 2;
      const targetX = tRect.left + tRect.width / 2;
      const targetY = tRect.top + tRect.height / 2;

      const id = `fly-${Date.now()}-${Math.random()}`;
      setFlyingFruits(prev => [
        ...prev,
        {
          id,
          emoji: fruit.emoji,
          startX,
          startY,
          dx: targetX - startX,
          dy: targetY - startY,
          active: false,
        },
      ]);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFlyingFruits(prev =>
            prev.map(f => (f.id === id ? { ...f, active: true } : f))
          );
        });
      });

      setTimeout(() => {
        setFlyingFruits(prev => prev.filter(f => f.id !== id));
      }, 360);
    },
    [question.mode]
  );

  // Complete a round and wait for celebration narration before showing Next button
  const completeRound = useCallback(
    (celebrationMsg?: string) => {
      if (roundStatus !== 'playing') return;
      const activeSeq = roundSequenceRef.current;
      setRoundStatus('celebrating');
      setHintActive(false);
      if (expressionTimerRef.current) clearTimeout(expressionTimerRef.current);
      if (roundTimerRef.current) clearTimeout(roundTimerRef.current);
      setMonsterExpression('happy');
      playSound('celebrate');

      const phrase =
        celebrationMsg ||
        CELEBRATION_PHRASES[Math.floor(Math.random() * CELEBRATION_PHRASES.length)];
      setStatusMessage(`🎉 ${phrase}`);

      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.55 },
        });
      } catch {
        // Ignore confetti failures
      }

      let minBeatDone = false;
      let speechDone = !soundEnabledRef.current;

      const tryRevealNext = () => {
        if (roundSequenceRef.current !== activeSeq) return;
        if (minBeatDone && speechDone) {
          setRoundStatus('ready-for-next');
        }
      };

      roundTimerRef.current = setTimeout(() => {
        minBeatDone = true;
        tryRevealNext();
      }, 650);

      if (soundEnabledRef.current) {
        speak(phrase, {
          enabled: true,
          maxWaitMs: 6500,
          onEnd: () => {
            speechDone = true;
            tryRevealNext();
          },
        });
      }
    },
    [roundStatus, playSound]
  );

  // Advance to next round OR open Level Complete modal after user clicks Next
  const handleAdvanceAfterRound = useCallback(() => {
    if (roundStatus !== 'ready-for-next') return;

    const nextRound = roundIndex + 1;
    if (nextRound >= currentLevel.roundsRequired) {
      const activeSeq = ++roundSequenceRef.current;
      setIsLevelComplete(true);

      const nextLvl = Math.min(10, currentLevel.level + 1);
      if (nextLvl > unlockedLevel) {
        setUnlockedLevel(nextLvl);
        try {
          localStorage.setItem('tinytots_monster_unlocked_level', String(nextLvl));
        } catch {
          // Ignore storage error
        }
      }

      const updatedStars = { ...levelStars, [currentLevel.level]: 3 };
      setLevelStars(updatedStars);
      try {
        localStorage.setItem('tinytots_monster_stars', JSON.stringify(updatedStars));
      } catch {
        // Ignore storage error
      }

      const unearned = REWARD_STICKERS.filter(
        s => !stats.earnedStickers.includes(s.id)
      );
      const prize =
        unearned.length > 0
          ? unearned[Math.floor(Math.random() * unearned.length)]
          : REWARD_STICKERS[Math.floor(Math.random() * REWARD_STICKERS.length)];
      const updatedStickers = stats.earnedStickers.includes(prize.id)
        ? stats.earnedStickers
        : [...stats.earnedStickers, prize.id];

      onUpdateStats({
        score: stats.score + currentLevel.level * 10,
        wordsCompleted: stats.wordsCompleted + currentLevel.roundsRequired,
        earnedStickers: updatedStickers,
      });
      setUnlockedSticker(prize);

      try {
        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.5 },
        });
      } catch {
        // Ignore confetti failures
      }

      if (soundEnabledRef.current) {
        setLevelModalSpeechDone(false);
        speak(`Hooray! You finished Level ${currentLevel.level}!`, {
          enabled: true,
          maxWaitMs: 6500,
          onEnd: () => {
            if (roundSequenceRef.current === activeSeq) {
              setLevelModalSpeechDone(true);
            }
          },
        });
      } else {
        setLevelModalSpeechDone(true);
      }
    } else {
      setRoundIndex(nextRound);
      loadRound(currentLevel, nextRound, question.signature);
    }
  }, [
    roundStatus,
    roundIndex,
    currentLevel,
    unlockedLevel,
    levelStars,
    stats.earnedStickers,
    stats.score,
    stats.wordsCompleted,
    onUpdateStats,
    loadRound,
    question.signature,
  ]);

  // Mode-aware interactive Hint button handler
  const handleShowHint = useCallback(() => {
    if (isRoundTransitioning || isLevelComplete) return;
    setHintActive(true);

    let hintMsg = '';
    if (question.mode === 'feed') {
      const diff = question.targetCount - fedPrimaryCount;
      if (diff > 0) {
        hintMsg = `Hint: Look at the empty circles! Need ${formatFruitLabel(diff, question.primaryFruit)} more!`;
      } else if (diff < 0) {
        hintMsg = `Hint: Too many! Tap a ${question.primaryFruit.name} in the box to take ${Math.abs(diff)} back.`;
      }
    } else if (question.mode === 'count-select') {
      hintMsg = `Hint: Follow the numbers 1 to ${question.targetCount} on the fruits, then tap ${question.targetCount}!`;
    } else if (question.mode === 'basket') {
      const diff = question.targetCount - fedPrimaryCount;
      if (diff > 0) {
        hintMsg = `Hint: Put ${formatFruitLabel(diff, question.primaryFruit)} more into the basket!`;
      } else if (diff === 0) {
        hintMsg = `Hint: That makes ${question.targetCount}! Tap Feed Monster now!`;
      } else {
        hintMsg = `Hint: Take ${Math.abs(diff)} out of the basket to make ${question.targetCount}!`;
      }
    } else if (question.mode === 'two-groups' && question.secondaryFruit) {
      const remA = question.targetCount - fedPrimaryCount;
      const remB = (question.secondaryTargetCount || 0) - fedSecondaryCount;
      if (remA > 0) {
        hintMsg = `Hint: Feed ${formatFruitLabel(remA, question.primaryFruit)} more!`;
      } else if (remA < 0) {
        hintMsg = `Hint: Take ${Math.abs(remA)} ${question.primaryFruit.plural} back from the bowl!`;
      } else if (remB > 0) {
        hintMsg = `Hint: Now feed ${formatFruitLabel(remB, question.secondaryFruit)} more!`;
      } else if (remB < 0) {
        hintMsg = `Hint: Take ${Math.abs(remB)} ${question.secondaryFruit.plural} back from the bowl!`;
      }
    } else if (question.mode === 'addition') {
      const rem = question.targetCount - fedPrimaryCount;
      if (rem > 0) {
        hintMsg = `Hint: Count all the dots together! Feed ${formatFruitLabel(rem, question.primaryFruit)} more!`;
      } else if (rem < 0) {
        hintMsg = `Hint: Too many! Tap Take 1 Back ${Math.abs(rem)} time${Math.abs(rem) === 1 ? '' : 's'}!`;
      }
    } else if (question.mode === 'subtraction' && question.eatCount) {
      const isAnswerStep = eatenSubIndices.length >= question.eatCount;
      if (!isAnswerStep) {
        const remEat = question.eatCount - eatenSubIndices.length;
        hintMsg = `Hint: Tap ${formatFruitLabel(remEat, question.primaryFruit)} on the plate to feed the monster!`;
      } else {
        hintMsg = `Hint: Count the numbers 1 to ${question.targetCount} left on the plate!`;
      }
    }

    if (hintMsg) {
      setStatusMessage(`💡 ${hintMsg}`);
      speak(hintMsg, { enabled: soundEnabledRef.current });
    }
  }, [
    isRoundTransitioning,
    isLevelComplete,
    question,
    fedPrimaryCount,
    fedSecondaryCount,
    eatenSubIndices.length,
  ]);

  // Handle adding a fruit to the monster / basket / plate
  const handleFeedFruit = useCallback(
    (fruit: FruitItem, plateIndex?: number) => {
      if (isRoundTransitioning || isLevelComplete) return;

      // Mode: Feed or Addition
      if (question.mode === 'feed' || question.mode === 'addition') {
        if (fruit.id !== question.primaryFruit.id) {
          playSound('oops');
          flashExpression('oops', 1100);
          const msg = `Oops! I asked for ${question.primaryFruit.plural}! Try a ${question.primaryFruit.name}!`;
          setStatusMessage(msg);
          speak(`Oops! Try a ${question.primaryFruit.name}!`, {
            enabled: soundEnabledRef.current,
          });
          return;
        }

        const nextCount = fedPrimaryCount + 1;
        setFedPrimaryCount(nextCount);
        playSound('chomp');
        flashExpression('eating', 380);
        speak(String(nextCount), { enabled: soundEnabledRef.current });

        if (nextCount === question.targetCount) {
          if (question.mode === 'addition' && question.addendA && question.addendB) {
            completeRound(
              `Yay! ${question.addendA} + ${question.addendB} = ${question.targetCount}!`
            );
          } else {
            completeRound();
          }
        } else if (nextCount > question.targetCount) {
          flashExpression('oops', 1200);
          const msg = `Whoa, that's ${nextCount}! Tap Take 1 Back to get ${question.targetCount}!`;
          setStatusMessage(msg);
          speak(`Oops, ${nextCount} is too many! Take one back!`, {
            enabled: soundEnabledRef.current,
          });
        } else {
          setStatusMessage(
            `Yum! ${formatFruitLabel(nextCount, question.primaryFruit)} fed! Keep counting!`
          );
        }
        return;
      }

      // Mode: Basket (allows overshooting & correcting before pressing Feed Monster)
      if (question.mode === 'basket') {
        const nextCount = fedPrimaryCount + 1;
        setFedPrimaryCount(nextCount);
        playSound('basket');
        speak(String(nextCount), { enabled: soundEnabledRef.current });
        setStatusMessage(
          `In the basket: ${formatFruitLabel(nextCount, question.primaryFruit)}. Tap Feed Monster when ready!`
        );
        return;
      }

      // Mode: Two separate groups
      if (question.mode === 'two-groups' && question.secondaryFruit) {
        if (fruit.id === question.primaryFruit.id) {
          const nextPrimary = fedPrimaryCount + 1;
          setFedPrimaryCount(nextPrimary);
          playSound('chomp');
          flashExpression('eating', 380);
          speak(String(nextPrimary), { enabled: soundEnabledRef.current });

          if (
            nextPrimary === question.targetCount &&
            fedSecondaryCount === question.secondaryTargetCount
          ) {
            completeRound(
              `Awesome! ${question.targetCount} ${question.primaryFruit.plural} and ${question.secondaryTargetCount} ${question.secondaryFruit.plural}!`
            );
          } else if (nextPrimary > question.targetCount) {
            flashExpression('oops', 1200);
            setStatusMessage(
              `Oops, too many ${question.primaryFruit.plural}! Tap one in the bowl to take it back!`
            );
            speak(`Too many ${question.primaryFruit.plural}! Take one back!`, {
              enabled: soundEnabledRef.current,
            });
          } else {
            setStatusMessage(question.promptText);
          }
        } else if (fruit.id === question.secondaryFruit.id) {
          const nextSecondary = fedSecondaryCount + 1;
          setFedSecondaryCount(nextSecondary);
          playSound('chomp');
          flashExpression('eating', 380);
          speak(String(nextSecondary), { enabled: soundEnabledRef.current });

          if (
            fedPrimaryCount === question.targetCount &&
            nextSecondary === question.secondaryTargetCount
          ) {
            completeRound(
              `Awesome! ${question.targetCount} ${question.primaryFruit.plural} and ${question.secondaryTargetCount} ${question.secondaryFruit.plural}!`
            );
          } else if (nextSecondary > (question.secondaryTargetCount || 0)) {
            flashExpression('oops', 1200);
            setStatusMessage(
              `Oops, too many ${question.secondaryFruit.plural}! Tap one in the bowl to take it back!`
            );
            speak(`Too many ${question.secondaryFruit.plural}! Take one back!`, {
              enabled: soundEnabledRef.current,
            });
          } else {
            setStatusMessage(question.promptText);
          }
        }
        return;
      }

      // Mode: Subtraction step 1 (eat N fruits from plate)
      if (question.mode === 'subtraction' && question.eatCount) {
        if (eatenSubIndices.length >= question.eatCount) return;

        let targetIdx = plateIndex;
        if (targetIdx === undefined) {
          const totalOnPlate = question.startCount || 0;
          for (let i = 0; i < totalOnPlate; i++) {
            if (!eatenSubIndices.includes(i)) {
              targetIdx = i;
              break;
            }
          }
        }
        if (targetIdx === undefined || eatenSubIndices.includes(targetIdx)) return;

        const nextEatenIndices = [...eatenSubIndices, targetIdx];
        const nextEaten = nextEatenIndices.length;
        setEatenSubIndices(nextEatenIndices);
        playSound('chomp');
        flashExpression('eating', 420);
        speak(String(nextEaten), { enabled: soundEnabledRef.current });

        if (nextEaten === question.eatCount) {
          const leftLabel = question.primaryFruit.plural;
          if (subPhaseTimerRef.current) clearTimeout(subPhaseTimerRef.current);
          subPhaseTimerRef.current = setTimeout(() => {
            const nextMsg = `Yum! I ate ${question.eatCount}. How many ${leftLabel} are left?`;
            setStatusMessage(nextMsg);
            speak(`Yum! How many ${leftLabel} are left?`, {
              enabled: soundEnabledRef.current,
            });
          }, 480);
        }
      }
    },
    [
      isRoundTransitioning,
      isLevelComplete,
      question,
      fedPrimaryCount,
      fedSecondaryCount,
      eatenSubIndices,
      playSound,
      flashExpression,
      completeRound,
    ]
  );

  // Undo / remove fed fruit
  const handleRemoveFruit = (group: 'primary' | 'secondary') => {
    if (isRoundTransitioning || isLevelComplete) return;
    if (group === 'primary' && fedPrimaryCount > 0) {
      const next = fedPrimaryCount - 1;
      setFedPrimaryCount(next);
      playSound('undo');
      setMonsterExpression('hungry');
      setStatusMessage(
        question.mode === 'basket'
          ? `In the basket: ${formatFruitLabel(next, question.primaryFruit)}.`
          : question.promptText
      );
      if (
        question.mode === 'two-groups' &&
        next === question.targetCount &&
        fedSecondaryCount === question.secondaryTargetCount &&
        question.secondaryFruit
      ) {
        completeRound(
          `Awesome! ${question.targetCount} ${question.primaryFruit.plural} and ${question.secondaryTargetCount} ${question.secondaryFruit.plural}!`
        );
      } else if (
        (question.mode === 'feed' || question.mode === 'addition') &&
        next === question.targetCount
      ) {
        completeRound();
      }
    } else if (group === 'secondary' && fedSecondaryCount > 0) {
      const next = fedSecondaryCount - 1;
      setFedSecondaryCount(next);
      playSound('undo');
      setMonsterExpression('hungry');
      setStatusMessage(question.promptText);
      if (
        question.mode === 'two-groups' &&
        fedPrimaryCount === question.targetCount &&
        next === question.secondaryTargetCount &&
        question.secondaryFruit
      ) {
        completeRound(
          `Awesome! ${question.targetCount} ${question.primaryFruit.plural} and ${question.secondaryTargetCount} ${question.secondaryFruit.plural}!`
        );
      }
    }
  };

  // Check Basket button handler (Level 6 / Mixed)
  const handleCheckBasket = () => {
    if (isRoundTransitioning || isLevelComplete || fedPrimaryCount === 0) return;

    if (fedPrimaryCount === question.targetCount) {
      flashExpression('eating', 400);
      completeRound(`Yum! ${formatFruitLabel(fedPrimaryCount, question.primaryFruit)} just right!`);
    } else if (fedPrimaryCount < question.targetCount) {
      const diff = question.targetCount - fedPrimaryCount;
      playSound('oops');
      flashExpression('oops', 1400);
      const msg = `Almost! There are ${fedPrimaryCount} in the basket. Add ${diff} more!`;
      setStatusMessage(msg);
      speak(`Almost! Add ${diff} more!`, { enabled: soundEnabledRef.current });
    } else {
      const diff = fedPrimaryCount - question.targetCount;
      playSound('oops');
      flashExpression('oops', 1400);
      const msg = `Oops, ${fedPrimaryCount} is a bit too many! Tap fruits in the basket to take ${diff} out!`;
      setStatusMessage(msg);
      speak(`Oops, too many! Take ${diff} out of the basket!`, {
        enabled: soundEnabledRef.current,
      });
    }
  };

  // Number choice handler (Level 5 Count-Select & Level 9 Subtraction Phase 2)
  const handleSelectNumber = (num: number) => {
    if (isRoundTransitioning || isLevelComplete) return;

    if (num === question.targetCount) {
      if (question.mode === 'subtraction' && question.startCount && question.eatCount) {
        completeRound(
          `Yes! ${question.startCount} take away ${question.eatCount} leaves ${question.targetCount}!`
        );
      } else {
        completeRound(`Yes! There are ${formatFruitLabel(num, question.primaryFruit)}!`);
      }
    } else {
      playSound('oops');
      flashExpression('oops', 1100);
      if (!wrongNumberChoices.includes(num)) {
        setWrongNumberChoices(prev => [...prev, num]);
      }
      const msg = 'Good try! Let’s count the fruits carefully and pick another number!';
      setStatusMessage(msg);
      speak('Good try! Let us count again!', { enabled: soundEnabledRef.current });
    }
  };

  // Tap-to-count helper for Level 5 displayed fruits
  const handleTapCountableFruit = (idx: number) => {
    if (isRoundTransitioning) return;
    if (tappedCountIndices.includes(idx)) return;
    const nextTapped = [...tappedCountIndices, idx];
    setTappedCountIndices(nextTapped);
    playSound('basket');
    speak(String(nextTapped.length), { enabled: soundEnabledRef.current });
  };

  // Pointer drag + tap handler for fruit items
  const handleFruitPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    fruit: FruitItem,
    plateIndex?: number
  ) => {
    if (isRoundTransitioning || isLevelComplete) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const sourceEl = e.currentTarget;
    const startX = e.clientX;
    const startY = e.clientY;
    let dragging = false;

    const checkOverDropZone = (x: number, y: number): boolean => {
      const targetEl =
        question.mode === 'basket' ? basketDropRef.current : monsterDropRef.current;
      if (!targetEl) return false;
      const rect = targetEl.getBoundingClientRect();
      const pad = 28;
      return (
        x >= rect.left - pad &&
        x <= rect.right + pad &&
        y >= rect.top - pad &&
        y <= rect.bottom + pad
      );
    };

    const handleMove = (moveEvent: PointerEvent) => {
      const dist = Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY);
      if (!dragging && dist > 8) {
        dragging = true;
      }
      if (dragging) {
        const over = checkOverDropZone(moveEvent.clientX, moveEvent.clientY);
        setDragState({
          fruit,
          x: moveEvent.clientX,
          y: moveEvent.clientY,
          isOverTarget: over,
        });
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleCancel);
      setDragState(null);
    };

    const handleUp = (upEvent: PointerEvent) => {
      if (dragging) {
        if (checkOverDropZone(upEvent.clientX, upEvent.clientY)) {
          handleFeedFruit(fruit, plateIndex);
        }
      } else {
        // Clean tap
        spawnFlyingFruit(fruit, sourceEl);
        handleFeedFruit(fruit, plateIndex);
      }
      cleanup();
    };

    const handleCancel = () => {
      cleanup();
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
  };

  // Determine whether monster drop target is currently active
  const isMonsterDropActive = Boolean(
    dragState?.isOverTarget && question.mode !== 'basket'
  );
  const isBasketDropActive = Boolean(
    dragState?.isOverTarget && question.mode === 'basket'
  );

  // Derived expression when dragging over monster
  const effectiveExpression: MonsterExpression = isMonsterDropActive
    ? 'excited'
    : monsterExpression;

  const eatenInSubCount = eatenSubIndices.length;

  // Displayed tummy count on monster
  const monsterTummyCount =
    question.mode === 'two-groups'
      ? fedPrimaryCount + fedSecondaryCount
      : question.mode === 'subtraction'
      ? eatenInSubCount
      : question.mode === 'basket'
      ? 0
      : fedPrimaryCount;

  const isSubtractionAnswerPhase =
    question.mode === 'subtraction' &&
    question.eatCount !== undefined &&
    eatenInSubCount >= question.eatCount;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3 md:py-5 select-none font-['Quicksand',sans-serif]">
      {/* Flying fruit overlay */}
      {flyingFruits.map(ff => (
        <div
          key={ff.id}
          className="fixed z-50 pointer-events-none text-5xl"
          style={{
            left: ff.startX,
            top: ff.startY,
            transform: ff.active
              ? `translate(calc(-50% + ${ff.dx}px), calc(-50% + ${ff.dy}px)) scale(0.55)`
              : 'translate(-50%, -50%) scale(1.1)',
            opacity: ff.active ? 0.2 : 1,
            transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease-out',
          }}
        >
          {ff.emoji}
        </div>
      ))}

      {/* Active dragged fruit floating preview */}
      {dragState && (
        <div
          className="fixed z-50 pointer-events-none text-6xl drop-shadow-xl"
          style={{
            left: dragState.x,
            top: dragState.y,
            transform: 'translate(-50%, -50%) scale(1.18)',
          }}
        >
          {dragState.fruit.emoji}
        </div>
      )}

      {/* Top Navigation & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4 bg-white px-3 sm:px-3.5 py-2.5 sm:py-3 rounded-3xl shadow-sm border-2 border-amber-200">
        <button
          type="button"
          onClick={onBackToHub}
          className="min-h-[44px] flex items-center gap-1.5 px-3 sm:px-3.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl font-bold text-sm transition-colors cursor-pointer border border-amber-300 shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Arcade</span>
          <span className="sm:hidden">Games</span>
        </button>

        <div className="text-center order-3 sm:order-2 w-full sm:w-auto min-w-0">
          <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider block truncate">
            Level {currentLevel.level} of 10 · {currentLevel.title}
          </span>
          <h1 className="text-base sm:text-xl font-heading font-bold text-slate-800 flex items-center justify-center gap-1.5 truncate">
            <span aria-hidden="true">👾</span>
            <span className="truncate">Feed the Hungry Monster</span>
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-2xl transition-colors cursor-pointer border border-amber-300"
            title={stats.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
            aria-label={stats.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
          >
            {stats.soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenStickers}
            aria-label={`Open Stickers (${stats.earnedStickers.length})`}
            className="min-h-[44px] flex items-center gap-1 px-3 bg-yellow-300 hover:bg-yellow-400 text-yellow-900 rounded-2xl font-heading font-bold text-xs shadow-sm transition-colors cursor-pointer border border-yellow-400 shrink-0"
          >
            <Star className="w-4 h-4 fill-yellow-700 text-yellow-700" />
            <span className="tabular-nums">{stats.earnedStickers.length}</span>
          </button>

          <button
            type="button"
            onClick={() => startLevel(currentLevelNum)}
            title="Restart Level"
            aria-label="Restart Level"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition-colors cursor-pointer border border-slate-300"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sequential Level Progression Strip (1 to 10) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
        {MONSTER_LEVELS.map(lvl => {
          const isCurrent = lvl.level === currentLevelNum;
          const isUnlocked = lvl.level <= unlockedLevel;
          const isDone = Boolean(levelStars[lvl.level]);

          return (
            <button
              key={lvl.level}
              disabled={!isUnlocked}
              onClick={() => startLevel(lvl.level)}
              title={`${lvl.title}: ${lvl.subtitle}`}
              className={`px-3 py-1.5 rounded-2xl font-heading font-bold text-xs whitespace-nowrap shrink-0 transition-all flex items-center gap-1 border-2 ${
                isCurrent
                  ? 'bg-teal-500 text-white border-teal-700 shadow-md scale-105 cursor-pointer'
                  : isUnlocked
                  ? 'bg-white text-slate-700 hover:bg-teal-50 border-amber-200 cursor-pointer'
                  : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-65'
              }`}
            >
              {!isUnlocked && <Lock className="w-3 h-3" />}
              <span>Lvl {lvl.level}</span>
              {isDone && (
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-500 inline" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Play Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl border-4 border-amber-200">
        {/* Level Info + Round Progress Dots */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-amber-100">
          <div>
            <span className="text-xs font-bold text-slate-500">
              {currentLevel.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">
              Round {Math.min(roundIndex + 1, currentLevel.roundsRequired)} of{' '}
              {currentLevel.roundsRequired}:
            </span>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: currentLevel.roundsRequired }).map((_, idx) => {
                const completed = idx < roundIndex || isLevelComplete;
                const active = idx === roundIndex && !isLevelComplete;
                return (
                  <span
                    key={idx}
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      completed
                        ? 'bg-emerald-400 text-white scale-105'
                        : active
                        ? 'bg-amber-400 text-white ring-2 ring-amber-200 animate-pulse'
                        : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}
                  >
                    {completed ? '★' : idx + 1}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Monster Speech Bubble Prompt + Hint & Replay Controls */}
        <div className="bg-gradient-to-r from-amber-100 via-yellow-100 to-teal-100 rounded-2xl p-3.5 sm:p-4 mb-5 border-2 border-amber-300 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
            <Sparkles className="w-5 h-5 text-amber-700 shrink-0" />
            <p className="font-heading font-bold text-base sm:text-xl text-slate-800 leading-snug">
              {statusMessage}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={handleShowHint}
              disabled={isRoundTransitioning || isLevelComplete}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl font-heading font-bold text-sm shadow-sm border transition-transform flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isRoundTransitioning || isLevelComplete
                  ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                  : hintActive
                  ? 'bg-amber-400 text-amber-950 border-amber-500 cursor-pointer'
                  : 'bg-white hover:bg-amber-50 text-amber-900 border-amber-300 hover:scale-105 cursor-pointer'
              }`}
              title="Show a visual hint"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Hint</span>
            </button>
            <button
              type="button"
              onClick={() => speak(statusMessage, { enabled: stats.soundEnabled })}
              className="min-h-[44px] min-w-[44px] p-2.5 bg-white hover:bg-amber-50 text-amber-900 rounded-xl shadow-sm border border-amber-300 transition-transform hover:scale-105 cursor-pointer shrink-0 flex items-center justify-center"
              title="Hear instruction again"
              aria-label="Replay voice instruction"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Monster + Interactive Stage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mb-6">
          {/* Monster Drop Zone */}
          <div
            ref={monsterDropRef}
            className={`md:col-span-5 rounded-3xl p-4 flex flex-col items-center justify-center transition-all border-2 ${
              isMonsterDropActive
                ? 'bg-emerald-50 border-emerald-400 shadow-lg scale-102'
                : 'bg-teal-50/50 border-teal-200'
            }`}
          >
            <MonsterCharacter
              expression={effectiveExpression}
              isDropTargetActive={isMonsterDropActive}
              fedCount={monsterTummyCount}
            />
            <span className="text-xs font-bold text-teal-800 mt-1">
              {isMonsterDropActive
                ? 'Drop fruit right into my mouth!'
                : question.mode === 'count-select'
                ? 'Count the fruits and pick a number!'
                : question.mode === 'basket'
                ? 'Fill the picnic basket first!'
                : 'Tap or drag fruit to feed me!'}
            </span>
          </div>

          {/* Right Stage: Mode-Specific Visuals & Counters */}
          <div className="md:col-span-7 flex flex-col gap-4">
            {/* MODE: FEED (Levels 1-4) */}
            {question.mode === 'feed' && (
              <div className="bg-amber-50/70 rounded-3xl p-4 border-2 border-amber-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-heading font-bold text-slate-700">
                    Fed so far:
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-white rounded-xl border border-amber-300 font-heading font-bold text-lg text-amber-900 tabular-nums">
                      {fedPrimaryCount} {question.primaryFruit.emoji}
                    </span>
                    {fedPrimaryCount > 0 && !isRoundTransitioning && (
                      <button
                        onClick={() => handleRemoveFruit('primary')}
                        className="flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
                      >
                        <Undo2 className="w-3.5 h-3.5" />
                        <span>Take 1 Back</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Visual row of fed fruits (+ hint target circles) */}
                <div className="min-h-[64px] bg-white rounded-2xl p-3 border-2 border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-2">
                  {fedPrimaryCount === 0 && !hintActive ? (
                    <span className="text-xs font-bold text-slate-400">
                      Tap or drag {question.primaryFruit.plural} below to feed!
                    </span>
                  ) : (
                    <>
                      {Array.from({ length: fedPrimaryCount }).map((_, idx) => (
                        <button
                          key={`fed-${idx}`}
                          onClick={() => handleRemoveFruit('primary')}
                          title="Tap to take back"
                          className={`text-3xl sm:text-4xl transition-transform hover:scale-110 cursor-pointer animate-bounce-gentle ${
                            hintActive && fedPrimaryCount > question.targetCount
                              ? 'ring-2 ring-orange-400 rounded-xl px-1'
                              : ''
                          }`}
                        >
                          {question.primaryFruit.emoji}
                        </button>
                      ))}
                      {hintActive &&
                        fedPrimaryCount < question.targetCount &&
                        Array.from({ length: question.targetCount - fedPrimaryCount }).map((_, idx) => (
                          <span
                            key={`hint-slot-${idx}`}
                            className="w-10 h-10 rounded-full border-2 border-dashed border-amber-400 bg-amber-50/80 flex items-center justify-center text-xs font-heading font-bold text-amber-700"
                            aria-hidden="true"
                          >
                            {fedPrimaryCount + idx + 1}
                          </span>
                        ))}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* MODE: COUNT & SELECT (Level 5 — single & multi-fruit groups) */}
            {question.mode === 'count-select' && (() => {
              const groups = question.displayGroups || [
                { fruit: question.primaryFruit, count: question.targetCount },
              ];
              const isMultiGroup = groups.length > 1;
              let runningOffset = 0;

              return (
                <div className="bg-amber-50/70 rounded-3xl p-4 border-2 border-amber-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Tap each fruit to count together:
                    </span>
                    <div className="flex items-center gap-2">
                      {tappedCountIndices.length > 0 && (
                        <>
                          <span className="text-xs font-heading font-bold text-teal-800 bg-teal-100 px-2.5 py-0.5 rounded-full tabular-nums">
                            Counted: {tappedCountIndices.length}
                          </span>
                          {!isRoundTransitioning && (
                            <button
                              type="button"
                              onClick={() => setTappedCountIndices([])}
                              className="text-xs font-bold text-slate-600 hover:text-slate-900 underline cursor-pointer"
                            >
                              Recount
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border-2 border-amber-200 flex flex-wrap items-center justify-center gap-3 min-h-[110px]">
                    {groups.map((group, gIdx) => {
                      const groupStart = runningOffset;
                      runningOffset += group.count;

                      return (
                        <div
                          key={`${group.fruit.id}-${gIdx}`}
                          className={`flex flex-wrap items-center justify-center gap-2.5 ${
                            isMultiGroup
                              ? `${group.fruit.cardBg} border ${group.fruit.borderColor} rounded-2xl p-2.5`
                              : ''
                          }`}
                        >
                          {Array.from({ length: group.count }).map((_, itemIdx) => {
                            const globalIdx = groupStart + itemIdx;
                            const orderNum = tappedCountIndices.indexOf(globalIdx);
                            const isCounted = orderNum !== -1;
                            const showHintNum = hintActive && !isCounted;

                            return (
                              <button
                                key={globalIdx}
                                type="button"
                                disabled={isRoundTransitioning}
                                onClick={() => handleTapCountableFruit(globalIdx)}
                                className={`relative p-2 rounded-2xl transition-all cursor-pointer min-w-[52px] min-h-[52px] flex items-center justify-center ${
                                  isCounted
                                    ? 'bg-teal-50 ring-2 ring-teal-400 scale-105'
                                    : hintActive
                                    ? 'bg-amber-50/70 ring-2 ring-amber-300 hover:scale-110'
                                    : 'hover:bg-amber-50 hover:scale-110'
                                }`}
                              >
                                <span className="text-4xl sm:text-5xl block">
                                  {group.fruit.emoji}
                                </span>
                                {isCounted && (
                                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-teal-500 text-white text-xs font-heading font-bold flex items-center justify-center shadow tabular-nums">
                                    {orderNum + 1}
                                  </span>
                                )}
                                {showHintNum && (
                                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-400 text-amber-950 text-xs font-heading font-bold flex items-center justify-center shadow tabular-nums">
                                    {globalIdx + 1}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* MODE: BASKET (Level 6) */}
            {question.mode === 'basket' && (
              <div
                ref={basketDropRef}
                className={`rounded-3xl p-4 border-3 transition-all ${
                  isBasketDropActive
                    ? 'bg-emerald-50 border-emerald-400 shadow-lg scale-102'
                    : 'bg-amber-50 border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-heading font-bold text-amber-900 flex items-center gap-1.5">
                    <span>🧺</span>
                    <span>Picnic Basket ({fedPrimaryCount})</span>
                  </span>
                  {fedPrimaryCount > 0 && !isRoundTransitioning && (
                    <button
                      onClick={() => handleRemoveFruit('primary')}
                      className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
                    >
                      <Undo2 className="w-3.5 h-3.5" />
                      <span>Take 1 Out</span>
                    </button>
                  )}
                </div>

                <div className="min-h-[84px] bg-white rounded-2xl p-3 border-2 border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-2 mb-3">
                  {fedPrimaryCount === 0 && !hintActive ? (
                    <span className="text-xs font-bold text-slate-400">
                      Tap or drag {question.primaryFruit.plural} into the basket!
                    </span>
                  ) : (
                    <>
                      {Array.from({ length: fedPrimaryCount }).map((_, idx) => (
                        <button
                          key={`basket-${idx}`}
                          onClick={() => handleRemoveFruit('primary')}
                          title="Tap to take out of basket"
                          className={`text-3xl sm:text-4xl transition-transform hover:scale-110 cursor-pointer ${
                            hintActive && fedPrimaryCount > question.targetCount
                              ? 'ring-2 ring-orange-400 rounded-xl px-1'
                              : ''
                          }`}
                        >
                          {question.primaryFruit.emoji}
                        </button>
                      ))}
                      {hintActive &&
                        fedPrimaryCount < question.targetCount &&
                        Array.from({ length: question.targetCount - fedPrimaryCount }).map((_, idx) => (
                          <span
                            key={`basket-hint-${idx}`}
                            className="w-10 h-10 rounded-full border-2 border-dashed border-amber-400 bg-amber-50/80 flex items-center justify-center text-xs font-heading font-bold text-amber-700"
                            aria-hidden="true"
                          >
                            {fedPrimaryCount + idx + 1}
                          </span>
                        ))}
                    </>
                  )}
                </div>

                <button
                  onClick={handleCheckBasket}
                  disabled={fedPrimaryCount === 0 || isRoundTransitioning}
                  className={`w-full py-3 rounded-2xl font-heading font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 border-b-4 ${
                    fedPrimaryCount === 0 || isRoundTransitioning
                      ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                      : hintActive && fedPrimaryCount === question.targetCount
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700 cursor-pointer ring-4 ring-amber-300'
                      : 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700 cursor-pointer hover:scale-102'
                  }`}
                >
                  <Check className="w-5 h-5" />
                  <span>Feed Monster!</span>
                </button>
              </div>
            )}

            {/* MODE: TWO GROUPS (Level 7) */}
            {question.mode === 'two-groups' && question.secondaryFruit && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Group 1 */}
                <div
                  className={`rounded-2xl p-3.5 border-2 transition-all ${
                    fedPrimaryCount === question.targetCount
                      ? 'bg-emerald-50 border-emerald-400'
                      : fedPrimaryCount > question.targetCount
                      ? 'bg-orange-50 border-orange-300'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading font-bold text-sm text-slate-800 capitalize">
                      {question.primaryFruit.emoji} {question.primaryFruit.plural}
                    </span>
                    <span className="font-heading font-bold text-sm text-amber-900 bg-white px-2 py-0.5 rounded-lg border border-amber-200 tabular-nums">
                      {fedPrimaryCount} / {question.targetCount}
                    </span>
                  </div>
                  <div className="min-h-[48px] bg-white rounded-xl p-2 border border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-1.5">
                    {fedPrimaryCount === 0 && !hintActive ? (
                      <span className="text-[11px] font-bold text-slate-400">0 fed</span>
                    ) : (
                      <>
                        {Array.from({ length: fedPrimaryCount }).map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleRemoveFruit('primary')}
                            title="Tap to take 1 back"
                            className="text-2xl hover:scale-110 transition-transform cursor-pointer"
                          >
                            {question.primaryFruit.emoji}
                          </button>
                        ))}
                        {hintActive &&
                          fedPrimaryCount < question.targetCount &&
                          Array.from({ length: question.targetCount - fedPrimaryCount }).map((_, idx) => (
                            <span
                              key={`g1-hint-${idx}`}
                              className="w-7 h-7 rounded-full border-2 border-dashed border-amber-400 bg-amber-50 flex items-center justify-center text-[11px] font-heading font-bold text-amber-700"
                              aria-hidden="true"
                            >
                              {fedPrimaryCount + idx + 1}
                            </span>
                          ))}
                      </>
                    )}
                  </div>
                  {fedPrimaryCount > 0 && !isRoundTransitioning && (
                    <button
                      onClick={() => handleRemoveFruit('primary')}
                      className="mt-2 w-full py-1 bg-white hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-300 text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Undo2 className="w-3 h-3" />
                      <span>Take 1 Back</span>
                    </button>
                  )}
                </div>

                {/* Group 2 */}
                <div
                  className={`rounded-2xl p-3.5 border-2 transition-all ${
                    fedSecondaryCount === question.secondaryTargetCount
                      ? 'bg-emerald-50 border-emerald-400'
                      : fedSecondaryCount > (question.secondaryTargetCount || 0)
                      ? 'bg-orange-50 border-orange-300'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading font-bold text-sm text-slate-800 capitalize">
                      {question.secondaryFruit.emoji} {question.secondaryFruit.plural}
                    </span>
                    <span className="font-heading font-bold text-sm text-amber-900 bg-white px-2 py-0.5 rounded-lg border border-amber-200 tabular-nums">
                      {fedSecondaryCount} / {question.secondaryTargetCount}
                    </span>
                  </div>
                  <div className="min-h-[48px] bg-white rounded-xl p-2 border border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-1.5">
                    {fedSecondaryCount === 0 && !hintActive ? (
                      <span className="text-[11px] font-bold text-slate-400">0 fed</span>
                    ) : (
                      <>
                        {Array.from({ length: fedSecondaryCount }).map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleRemoveFruit('secondary')}
                            title="Tap to take 1 back"
                            className="text-2xl hover:scale-110 transition-transform cursor-pointer"
                          >
                            {question.secondaryFruit!.emoji}
                          </button>
                        ))}
                        {hintActive &&
                          fedSecondaryCount < (question.secondaryTargetCount || 0) &&
                          Array.from({
                            length: (question.secondaryTargetCount || 0) - fedSecondaryCount,
                          }).map((_, idx) => (
                            <span
                              key={`g2-hint-${idx}`}
                              className="w-7 h-7 rounded-full border-2 border-dashed border-amber-400 bg-amber-50 flex items-center justify-center text-[11px] font-heading font-bold text-amber-700"
                              aria-hidden="true"
                            >
                              {fedSecondaryCount + idx + 1}
                            </span>
                          ))}
                      </>
                    )}
                  </div>
                  {fedSecondaryCount > 0 && !isRoundTransitioning && (
                    <button
                      onClick={() => handleRemoveFruit('secondary')}
                      className="mt-2 w-full py-1 bg-white hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-300 text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Undo2 className="w-3 h-3" />
                      <span>Take 1 Back</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* MODE: ADDITION (Level 8) */}
            {question.mode === 'addition' && (
              <div className="bg-amber-50/70 rounded-3xl p-4 border-2 border-amber-200">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-3">
                  {/* Group A */}
                  <div className="bg-white rounded-2xl px-3 py-2.5 border-2 border-amber-200 flex flex-col items-center">
                    <div className="flex flex-wrap justify-center gap-1 max-w-[120px]">
                      {Array.from({ length: question.addendA || 0 }).map((_, idx) => (
                        <span key={idx} className="text-2xl sm:text-3xl">
                          {question.primaryFruit.emoji}
                        </span>
                      ))}
                    </div>
                    <span className="font-heading font-bold text-sm text-amber-900 mt-1">
                      {question.addendA}
                    </span>
                  </div>

                  <span className="text-2xl font-heading font-bold text-amber-600">+</span>

                  {/* Group B */}
                  <div className="bg-white rounded-2xl px-3 py-2.5 border-2 border-amber-200 flex flex-col items-center">
                    <div className="flex flex-wrap justify-center gap-1 max-w-[120px]">
                      {Array.from({ length: question.addendB || 0 }).map((_, idx) => (
                        <span key={idx} className="text-2xl sm:text-3xl">
                          {question.primaryFruit.emoji}
                        </span>
                      ))}
                    </div>
                    <span className="font-heading font-bold text-sm text-amber-900 mt-1">
                      {question.addendB}
                    </span>
                  </div>

                  <span className="text-2xl font-heading font-bold text-amber-600">=</span>

                  {/* Total Fed */}
                  <div className="bg-teal-50 rounded-2xl px-4 py-2.5 border-2 border-teal-300 flex flex-col items-center min-w-[70px]">
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-teal-800 tabular-nums">
                      {fedPrimaryCount > 0 ? fedPrimaryCount : '?'}
                    </span>
                    <span className="text-[11px] font-bold text-teal-700">Fed</span>
                  </div>
                </div>

                {/* Visual Addition Hint Strip */}
                {hintActive && (
                  <div className="bg-white rounded-2xl p-2.5 border-2 border-amber-300 mb-3 flex flex-wrap items-center justify-center gap-1.5">
                    <span className="text-xs font-bold text-amber-800 mr-1">Count together:</span>
                    {Array.from({ length: question.targetCount }).map((_, idx) => {
                      const alreadyFed = idx < fedPrimaryCount;
                      return (
                        <span
                          key={idx}
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-heading font-bold tabular-nums border ${
                            alreadyFed
                              ? 'bg-emerald-500 text-white border-emerald-600'
                              : 'bg-amber-100 text-amber-900 border-amber-300'
                          }`}
                        >
                          {idx + 1}
                        </span>
                      );
                    })}
                  </div>
                )}

                {fedPrimaryCount > 0 && !isRoundTransitioning && (
                  <div className="flex justify-center">
                    <button
                      onClick={() => handleRemoveFruit('primary')}
                      className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
                    >
                      <Undo2 className="w-3.5 h-3.5" />
                      <span>Take 1 Back</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MODE: SUBTRACTION (Level 9) */}
            {question.mode === 'subtraction' && (() => {
              let remainingCounter = 0;
              return (
                <div className="bg-amber-50/70 rounded-3xl p-4 border-2 border-amber-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                      {isSubtractionAnswerPhase
                        ? 'Count the fruits left on the plate:'
                        : `Tap or drag ${question.eatCount} off the plate (${question.startCount} total)`}
                    </span>
                    <span className="text-xs font-heading font-bold text-amber-900 bg-white px-2.5 py-0.5 rounded-full border border-amber-200 tabular-nums">
                      Eaten: {eatenInSubCount} / {question.eatCount}
                    </span>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border-2 border-amber-200 flex flex-wrap items-center justify-center gap-3 min-h-[100px]">
                    {Array.from({ length: question.startCount || 0 }).map((_, idx) => {
                      const isEaten = eatenSubIndices.includes(idx);
                      const leftNumber = !isEaten ? ++remainingCounter : 0;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isEaten || isSubtractionAnswerPhase || isRoundTransitioning}
                          onPointerDown={e => {
                            if (!isEaten && !isSubtractionAnswerPhase) {
                              handleFruitPointerDown(e, question.primaryFruit, idx);
                            }
                          }}
                          style={{ touchAction: isEaten || isSubtractionAnswerPhase ? 'auto' : 'none' }}
                          aria-label={isEaten ? `${question.primaryFruit.name} eaten` : `Feed ${question.primaryFruit.name} from plate`}
                          className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all ${
                            isEaten
                              ? 'bg-slate-100 border-2 border-dashed border-slate-300 opacity-40 scale-90 cursor-default'
                              : isSubtractionAnswerPhase
                              ? `bg-emerald-50 border-2 ${hintActive ? 'border-amber-400 ring-2 ring-amber-300' : 'border-emerald-300'} shadow-sm cursor-default`
                              : `bg-amber-50 hover:bg-amber-100 border-2 ${hintActive ? 'border-amber-500 ring-4 ring-amber-300' : 'border-amber-300'} shadow-sm hover:scale-110 active:scale-95 cursor-grab active:cursor-grabbing`
                          }`}
                        >
                          <span className="text-3xl sm:text-4xl pointer-events-none">
                            {question.primaryFruit.emoji}
                          </span>
                          {hintActive && isSubtractionAnswerPhase && !isEaten && (
                            <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-400 text-amber-950 text-xs font-heading font-bold flex items-center justify-center shadow tabular-nums">
                              {leftNumber}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Bottom Area: Celebration Voice Gate -> Next Button OR Interactive Choices/Tray */}
        {roundStatus !== 'playing' ? (
          <div className="bg-emerald-50 rounded-3xl p-5 border-2 border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                {roundStatus === 'celebrating' ? (
                  <Volume2 className="w-5 h-5" />
                ) : (
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-500" />
                )}
              </div>
              <div className="text-center sm:text-left">
                <p className="font-heading font-bold text-base sm:text-lg text-emerald-950">
                  {roundStatus === 'celebrating'
                    ? 'Listening to the monster...'
                    : roundIndex + 1 >= currentLevel.roundsRequired
                    ? `All ${currentLevel.roundsRequired} rounds complete!`
                    : 'Great job! Ready for the next round?'}
                </p>
                <p className="text-xs font-bold text-emerald-700">
                  {roundStatus === 'celebrating'
                    ? 'Next button appears as soon as the voice finishes'
                    : 'Tap the button to continue'}
                </p>
              </div>
            </div>

            {roundStatus === 'ready-for-next' && (
              <button
                type="button"
                onClick={handleAdvanceAfterRound}
                className="w-full sm:w-auto min-h-[52px] px-7 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-heading font-bold text-lg shadow-lg border-b-4 border-emerald-700 transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                {roundIndex + 1 >= currentLevel.roundsRequired ? (
                  <>
                    <Star className="w-5 h-5 fill-white" />
                    <span>See Level Reward</span>
                  </>
                ) : (
                  <>
                    <span>Next Round</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        ) : question.mode === 'count-select' || isSubtractionAnswerPhase ? (
          <div className="bg-amber-50/80 rounded-3xl p-4 sm:p-5 border-2 border-amber-200">
            <p className="text-center text-sm font-heading font-bold text-slate-700 mb-3">
              Tap the matching number:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
              {(question.numberChoices || []).map(num => {
                const isWrong = wrongNumberChoices.includes(num);
                return (
                  <button
                    key={num}
                    disabled={isRoundTransitioning}
                    onClick={() => handleSelectNumber(num)}
                    className={`py-4 px-6 rounded-2xl font-heading font-bold text-3xl shadow-md transition-all border-b-4 cursor-pointer tabular-nums ${
                      isWrong
                        ? 'bg-slate-100 text-slate-400 border-slate-300 opacity-60'
                        : 'bg-white hover:bg-teal-50 text-teal-900 border-teal-400 hover:scale-105 active:scale-95'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-amber-50/80 rounded-3xl p-4 sm:p-5 border-2 border-amber-200">
            <p className="text-center text-xs sm:text-sm font-heading font-bold text-slate-600 mb-3">
              {question.mode === 'basket'
                ? 'Tap or drag fruit into the picnic basket:'
                : 'Tap or drag fruit to the monster’s mouth:'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {question.trayFruits.map(fruit => {
                const isHighlightedHint =
                  hintActive &&
                  ((question.mode === 'feed' ||
                    question.mode === 'basket' ||
                    question.mode === 'addition') &&
                    fruit.id === question.primaryFruit.id &&
                    fedPrimaryCount < question.targetCount ||
                    (question.mode === 'two-groups' &&
                      ((fruit.id === question.primaryFruit.id &&
                        fedPrimaryCount < question.targetCount) ||
                        (fruit.id === question.secondaryFruit?.id &&
                          fedSecondaryCount < (question.secondaryTargetCount || 0)))));

                return (
                  <button
                    key={fruit.id}
                    type="button"
                    disabled={isRoundTransitioning}
                    onPointerDown={e => handleFruitPointerDown(e, fruit)}
                    style={{ touchAction: 'none' }}
                    className={`min-w-[115px] sm:min-w-[136px] px-5 py-4 rounded-3xl border-2 border-b-4 shadow-md transition-transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-1 cursor-grab active:cursor-grabbing ${fruit.cardBg} ${fruit.borderColor} ${
                      isHighlightedHint ? 'ring-4 ring-amber-400 scale-105' : ''
                    } ${isRoundTransitioning ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    <span className="text-5xl sm:text-6xl pointer-events-none">
                      {fruit.emoji}
                    </span>
                    <span
                      className={`text-sm font-heading font-bold capitalize pointer-events-none ${fruit.textColor}`}
                    >
                      {fruit.plural}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Level Complete Celebration Modal */}
      {isLevelComplete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl border-4 border-amber-300 animate-bounce-gentle">
            <div className="text-6xl mb-3">👾🍓⭐</div>
            <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-300 inline-block mb-2">
              Level {currentLevel.level} Complete!
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-800 mb-2">
              Happy Full Monster!
            </h2>
            <p className="text-slate-600 text-sm mb-5">
              You completed all {currentLevel.roundsRequired} rounds of{' '}
              <strong>{currentLevel.title}</strong>!
            </p>

            {/* Stars Won */}
            <div className="flex items-center justify-center gap-2 mb-5">
              {[1, 2, 3].map(s => (
                <Star
                  key={s}
                  className="w-8 h-8 fill-yellow-400 text-yellow-500 animate-bounce-gentle"
                />
              ))}
            </div>

            {/* Sticker Reward */}
            {unlockedSticker && (
              <div className="bg-amber-50 p-3.5 rounded-2xl border-2 border-amber-300 mb-6 flex items-center justify-center gap-3">
                <span className="text-3xl">{unlockedSticker.emoji}</span>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-amber-600 uppercase">
                    Sticker Unlocked!
                  </p>
                  <p className="font-heading font-bold text-slate-800 text-sm">
                    +{unlockedSticker.name}
                  </p>
                </div>
              </div>
            )}

            {/* Modal Actions (gated so level celebration voice finishes before advancing) */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => startLevel(currentLevel.level)}
                disabled={!levelModalSpeechDone}
                className={`flex-1 py-3 rounded-2xl font-heading font-bold text-sm border-2 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  !levelModalSpeechDone
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300 cursor-pointer'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay Level</span>
              </button>

              <button
                onClick={() =>
                  startLevel(currentLevel.level < 10 ? currentLevel.level + 1 : 1)
                }
                disabled={!levelModalSpeechDone}
                className={`flex-1 py-3 rounded-2xl font-heading font-bold text-sm shadow-md border-b-4 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  !levelModalSpeechDone
                    ? 'bg-slate-200 text-slate-500 border-slate-300 cursor-not-allowed'
                    : 'bg-teal-500 hover:bg-teal-600 text-white border-teal-700 cursor-pointer'
                }`}
              >
                <span>
                  {!levelModalSpeechDone
                    ? 'Listening...'
                    : currentLevel.level < 10
                    ? `Play Level ${currentLevel.level + 1}`
                    : 'Play Again!'}
                </span>
                {levelModalSpeechDone && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            <div className="mt-4">
              <button
                onClick={onBackToHub}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer py-1"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Back to TinyTots Arcade</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
