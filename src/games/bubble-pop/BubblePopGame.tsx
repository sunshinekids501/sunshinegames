import React, { useState, useEffect, useRef, useCallback } from 'react';
import { UserStats, Sticker } from '../../types/game';
import {
  BUBBLE_STAGES,
  REGULAR_BUBBLE_COLORS,
  GOLDEN_BUBBLE_STYLE,
  RAINBOW_BUBBLE_STYLE,
  SURPRISE_ITEMS,
  StageConfig,
  BubbleModel,
  BubbleType,
  BubbleSize,
  PopParticle,
  FloatingScore,
  ActiveSurprise,
  SurpriseItem
} from './bubblePopData';
import { bubbleAudio } from './bubbleAudio';
import { REWARD_STICKERS } from '../letties/wordData';
import { speak, stopSpeech } from '../../utils/speech';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  RotateCcw,
  Volume2,
  VolumeX,
  Music,
  Star,
  Sparkles,
  Trophy,
  Play,
  Flame,
  CheckCircle2
} from 'lucide-react';

interface BubblePopGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound?: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

export const BubblePopGame: React.FC<BubblePopGameProps> = ({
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

  // Stage and gameplay state
  const [currentStageNum, setCurrentStageNum] = useState<number>(1);
  const [sessionScore, setSessionScore] = useState<number>(0);
  const [bubblesPoppedCount, setBubblesPoppedCount] = useState<number>(0);
  const [bubbles, setBubbles] = useState<BubbleModel[]>([]);
  const [particles, setParticles] = useState<PopParticle[]>([]);
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [activeSurprises, setActiveSurprises] = useState<ActiveSurprise[]>([]);

  // Music state (defaults to on, respects master sound)
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(true);

  // Stage celebration banner & session victory modal
  const [stageBanner, setStageBanner] = useState<{ show: boolean; title: string; subtitle: string; icon: string } | null>({
    show: true,
    title: 'Stage 1: Warm Up',
    subtitle: 'Big, gentle floating bubbles. Tap to pop!',
    icon: '🎈'
  });
  const [isSessionComplete, setIsSessionComplete] = useState<boolean>(false);
  const [unlockedSticker, setUnlockedSticker] = useState<Sticker | null>(null);

  // Arena layout & dimensions for accurate floating calculation
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const [arenaHeight, setArenaHeight] = useState<number>(650);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Tracking popped IDs to completely eliminate double taps
  const poppedIdsRef = useRef<Set<string>>(new Set());
  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);
  soundEnabledRef.current = stats.soundEnabled;
  const sessionScoreRef = useRef<number>(0);
  const currentStageNumRef = useRef<number>(1);
  const statsRef = useRef<UserStats>(stats);
  statsRef.current = stats;

  const currentStage: StageConfig =
    BUBBLE_STAGES.find(s => s.stage === currentStageNum) || BUBBLE_STAGES[0];

  // Measure arena height on resize and fullscreen toggle
  useEffect(() => {
    const updateSize = () => {
      if (arenaRef.current) {
        const h = arenaRef.current.getBoundingClientRect().height;
        if (h > 100) setArenaHeight(Math.round(h));
      }
    };
    updateSize();
    const timer = window.setTimeout(updateSize, 80);
    window.addEventListener('resize', updateSize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', updateSize);
    };
  }, [isFullscreen]);

  // Background music management
  useEffect(() => {
    if (stats.soundEnabled && isMusicEnabled && !isSessionComplete) {
      bubbleAudio.startBackgroundMusic(true, true);
    } else {
      bubbleAudio.stopBackgroundMusic();
    }
    return () => {
      bubbleAudio.stopBackgroundMusic();
    };
  }, [stats.soundEnabled, isMusicEnabled, isSessionComplete]);

  // Cheerful initial voice greeting
  useEffect(() => {
    speak('Welcome to Bubble Pop! Tap the bubbles to pop them!', { enabled: stats.soundEnabled });
    return () => {
      stopSpeech();
    };
  }, []);

  // Particle physics animation loop
  useEffect(() => {
    if (particles.length === 0) return;
    let animId: number;
    let lastTime = performance.now();

    const loop = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      setParticles(prev =>
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx * dt * 60,
            y: p.y + p.vy * dt * 60,
            vy: p.vy + 0.18, // gentle gravity
            size: p.size * 0.96,
            rotation: p.rotation + p.vx * 2
          }))
          .filter(p => p.size > 1.5)
      );

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [particles.length]);

  // Bubble Spawner Interval based on current stage
  useEffect(() => {
    if (isSessionComplete) return;

    const interval = setInterval(() => {
      // Determine bubble type
      const rand = Math.random();
      const probs = currentStage.specialProbabilities;
      let type: BubbleType = 'regular';
      let points = 10;
      let colorDef = REGULAR_BUBBLE_COLORS[Math.floor(Math.random() * REGULAR_BUBBLE_COLORS.length)];

      if (probs.rainbow > 0 && rand < probs.rainbow) {
        type = 'rainbow';
        points = 100;
        colorDef = RAINBOW_BUBBLE_STYLE;
      } else if (probs.golden > 0 && rand < probs.rainbow + probs.golden) {
        type = 'golden';
        points = 50;
        colorDef = GOLDEN_BUBBLE_STYLE;
      } else if (probs.large > 0 && rand < probs.rainbow + probs.golden + probs.large) {
        type = 'large';
        points = 25;
      }

      // Determine size category
      let sizeCategory: BubbleSize = 'medium';
      if (type === 'golden') {
        sizeCategory = 'large';
      } else if (type === 'rainbow') {
        sizeCategory = 'giant';
      } else if (type === 'large') {
        sizeCategory = Math.random() > 0.4 ? 'giant' : 'large';
      } else {
        const availableSizes = currentStage.sizes;
        sizeCategory = availableSizes[Math.floor(Math.random() * availableSizes.length)];
      }

      // Pixel diameter matching size category
      let sizePx = 90;
      if (sizeCategory === 'small') sizePx = 72;
      else if (sizeCategory === 'medium') sizePx = 92;
      else if (sizeCategory === 'large') sizePx = 118;
      else if (sizeCategory === 'giant') sizePx = 142;

      // Speed duration (longer = slower float)
      const speedSpan = currentStage.speedMaxSec - currentStage.speedMinSec;
      const durationSec = currentStage.speedMinSec + Math.random() * speedSpan;

      // Horizontal position: keep inside 6% to 86%
      const xPercent = 6 + Math.random() * 80;

      // Horizontal sway offsets in px
      const sway1 = (Math.random() - 0.5) * 40;
      const sway2 = (Math.random() - 0.5) * 50;
      const sway3 = (Math.random() - 0.5) * 35;

      // Hidden surprise
      let surprise: SurpriseItem | null = null;
      if (Math.random() < probs.surprise) {
        surprise = SURPRISE_ITEMS[Math.floor(Math.random() * SURPRISE_ITEMS.length)];
      }

      const newBubble: BubbleModel = {
        id: `bubble_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        xPercent,
        sizePx,
        sizeCategory,
        type,
        points,
        durationSec,
        sway1,
        sway2,
        sway3,
        colorDef,
        surprise,
        createdAt: Date.now(),
        popped: false
      };

      setBubbles(prev => {
        // Keep max 18 bubbles to prevent clutter & ensure smooth 60fps
        const active = prev.filter(b => !b.popped);
        if (active.length >= 18) return prev;
        return [...prev, newBubble];
      });
    }, currentStage.spawnIntervalMs);

    return () => clearInterval(interval);
  }, [currentStage, isSessionComplete]);

  // Clean up bubbles that floated off the top
  const handleBubbleAnimationEnd = useCallback((bubbleId: string) => {
    setBubbles(prev => prev.filter(b => b.id !== bubbleId));
    poppedIdsRef.current.delete(bubbleId);
  }, []);

  // Spawn visual particle burst at tap location
  const triggerParticleBurst = useCallback((x: number, y: number, colorDef: typeof REGULAR_BUBBLE_COLORS[0], count = 12) => {
    const newParticles: PopParticle[] = [];
    const colors = colorDef.particleColors;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 2.5 + Math.random() * 5.5;
      const shapes: ('circle' | 'star' | 'droplet')[] = ['circle', 'droplet', 'star'];

      newParticles.push({
        id: `p_${Date.now()}_${i}_${Math.random()}`,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 7 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        shape: shapes[Math.floor(Math.random() * shapes.length)]
      });
    }

    setParticles(prev => [...prev.slice(-30), ...newParticles]);
  }, []);

  // Pop a bubble on user tap/click
  const handlePopBubble = useCallback((bubble: BubbleModel, e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();

    // Prevent double taps on the same bubble
    if (poppedIdsRef.current.has(bubble.id)) return;
    poppedIdsRef.current.add(bubble.id);

    // Calculate exact pop coordinates relative to game arena
    let popX = 0;
    let popY = 0;
    if (arenaRef.current) {
      const rect = arenaRef.current.getBoundingClientRect();
      popX = e.clientX - rect.left;
      popY = e.clientY - rect.top;
    }

    // Play sound according to bubble type
    bubbleAudio.playPop(bubble.type === 'regular' ? bubble.sizeCategory : bubble.type, soundEnabledRef.current);

    // Spawn particle burst
    const particleCount = bubble.type === 'rainbow' ? 24 : bubble.type === 'golden' ? 20 : bubble.sizeCategory === 'giant' ? 18 : 12;
    triggerParticleBurst(popX, popY, bubble.colorDef, particleCount);

    // Floating score animation
    const scoreItem: FloatingScore = {
      id: `score_${Date.now()}_${Math.random()}`,
      x: popX,
      y: popY,
      points: bubble.points,
      isSpecial: bubble.type === 'golden' || bubble.type === 'rainbow'
    };
    setFloatingScores(prev => [...prev, scoreItem]);
    setTimeout(() => {
      setFloatingScores(prev => prev.filter(s => s.id !== scoreItem.id));
    }, 750);

    // Handle surprise revelation if present
    if (bubble.surprise) {
      const surprise = bubble.surprise;
      bubbleAudio.playSurpriseSound(soundEnabledRef.current);
      speak(surprise.soundText, { enabled: soundEnabledRef.current });

      const surpriseObj: ActiveSurprise = {
        id: `surp_${Date.now()}`,
        x: popX,
        y: popY,
        emoji: surprise.emoji,
        label: surprise.label
      };
      setActiveSurprises(prev => [...prev, surpriseObj]);
      setTimeout(() => {
        setActiveSurprises(prev => prev.filter(s => s.id !== surpriseObj.id));
      }, 1100);
    } else {
      // Occasional voice praise on special bubbles or milestones
      if (bubble.type === 'golden') {
        speak('Golden bubble! Sparkle!', { enabled: soundEnabledRef.current });
      } else if (bubble.type === 'rainbow') {
        speak('Rainbow magic! Super!', { enabled: soundEnabledRef.current });
        confetti({
          particleCount: 25,
          spread: 60,
          origin: {
            x: Math.max(0.1, Math.min(0.9, e.clientX / window.innerWidth)),
            y: Math.max(0.1, Math.min(0.9, e.clientY / window.innerHeight))
          }
        });
      }
    }

    // Mark bubble as popped in state
    setBubbles(prev =>
      prev.map(b => (b.id === bubble.id ? { ...b, popped: true } : b))
    );

    // Remove from DOM after pop animation completes
    setTimeout(() => {
      setBubbles(prev => prev.filter(b => b.id !== bubble.id));
    }, 220);

    // Session completion celebration
    const nextScore = sessionScoreRef.current + bubble.points;
    sessionScoreRef.current = nextScore;
    setSessionScore(nextScore);

    // Update app stats outside of any state updater
    onUpdateStats({
      score: statsRef.current.score + bubble.points
    });

    // Check stage progression
    const activeStageNum = currentStageNumRef.current;
    const activeStage = BUBBLE_STAGES.find(s => s.stage === activeStageNum) || BUBBLE_STAGES[0];
    if (nextScore >= activeStage.targetScore) {
      if (activeStageNum < 5) {
        // Advance to next stage!
        const nextStageNum = activeStageNum + 1;
        const nextStageDef = BUBBLE_STAGES.find(s => s.stage === nextStageNum) || BUBBLE_STAGES[0];
        currentStageNumRef.current = nextStageNum;
        setCurrentStageNum(nextStageNum);

        bubbleAudio.playStageComplete(soundEnabledRef.current);
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 }
        });

        setStageBanner({
          show: true,
          title: `Stage ${nextStageNum}: ${nextStageDef.name}`,
          subtitle: nextStageDef.subtitle,
          icon: nextStageDef.icon
        });

        speak(`Hooray! Stage ${nextStageNum}! ${nextStageDef.name}!`, { enabled: soundEnabledRef.current });

        setTimeout(() => {
          setStageBanner(null);
        }, 3500);
      } else {
        // Reached 1000 points in Stage 5: Session Complete!
        setIsSessionComplete(true);
        bubbleAudio.playVictoryFanfare(soundEnabledRef.current);
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.55 }
        });

        const latestStickers = statsRef.current.earnedStickers;
        const unearned = REWARD_STICKERS.filter(s => !latestStickers.includes(s.id));
        const prizeSticker = unearned[0] || REWARD_STICKERS[Math.floor(Math.random() * REWARD_STICKERS.length)];
        if (prizeSticker && !latestStickers.includes(prizeSticker.id)) {
          onUpdateStats({
            score: statsRef.current.score + bubble.points,
            earnedStickers: [...latestStickers, prizeSticker.id]
          });
          setUnlockedSticker(prizeSticker);
        }

        speak('Hooray! You popped all the bubbles! You are a Bubble Master!', {
          enabled: soundEnabledRef.current
        });
      }
    }

    setBubblesPoppedCount(prev => prev + 1);
  }, [onUpdateStats, triggerParticleBurst]);

  // Replay from beginning (Stage 1)
  const handlePlayAgain = () => {
    setIsSessionComplete(false);
    setUnlockedSticker(null);
    currentStageNumRef.current = 1;
    setCurrentStageNum(1);
    sessionScoreRef.current = 0;
    setSessionScore(0);
    setBubblesPoppedCount(0);
    setBubbles([]);
    setParticles([]);
    poppedIdsRef.current.clear();

    const stage1 = BUBBLE_STAGES[0];
    setStageBanner({
      show: true,
      title: `Stage 1: ${stage1.name}`,
      subtitle: stage1.subtitle,
      icon: stage1.icon
    });

    bubbleAudio.playPop('medium', soundEnabledRef.current);
    speak('Ready, set, pop!', { enabled: soundEnabledRef.current });

    setTimeout(() => {
      setStageBanner(null);
    }, 2800);
  };

  // Direct stage switcher (for easy testing of all 5 stages and replaying favorites)
  const handleSelectStage = (stageNum: number) => {
    currentStageNumRef.current = stageNum;
    setCurrentStageNum(stageNum);
    const targetStage = BUBBLE_STAGES.find(s => s.stage === stageNum) || BUBBLE_STAGES[0];
    // Adjust session score baseline to match the start of that stage
    const prevStage = BUBBLE_STAGES.find(s => s.stage === stageNum - 1);
    const baselineScore = prevStage ? prevStage.targetScore : 0;
    sessionScoreRef.current = baselineScore;
    setSessionScore(baselineScore);

    setBubbles([]);
    setParticles([]);
    poppedIdsRef.current.clear();

    setStageBanner({
      show: true,
      title: `Stage ${stageNum}: ${targetStage.name}`,
      subtitle: targetStage.subtitle,
      icon: targetStage.icon
    });

    bubbleAudio.playPop('medium', soundEnabledRef.current);
    speak(`Stage ${stageNum}! ${targetStage.name}!`, { enabled: soundEnabledRef.current });

    setTimeout(() => {
      setStageBanner(null);
    }, 2800);
  };

  // Calculate current stage progress percentage
  const prevStageTarget = currentStageNum === 1 ? 0 : (BUBBLE_STAGES[currentStageNum - 2]?.targetScore || 0);
  const currentStageGoal = currentStage.targetScore - prevStageTarget;
  const currentStageCurrent = Math.max(0, sessionScore - prevStageTarget);
  const progressPercent = Math.min(100, Math.round((currentStageCurrent / currentStageGoal) * 100));

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 sm:py-4 select-none flex flex-col font-['Quicksand',sans-serif]">
      {/* Top Header & HUD */}
      <div className="bg-white rounded-3xl p-3 sm:p-4 md:p-5 shadow-md border-2 border-amber-200 mb-3 sm:mb-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Back to Hub + Title */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              bubbleAudio.stopBackgroundMusic();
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
              <span className="text-xl sm:text-2xl shrink-0" aria-hidden="true">🫧</span>
              <h1 className="text-base sm:text-xl md:text-2xl font-heading font-bold text-slate-800 truncate">
                Bubble Pop
              </h1>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              {currentStage.name} · {currentStage.subtitle}
            </p>
          </div>
        </div>

        {/* Center: Large, readable Score & Stage Progress */}
        <div className="flex items-center gap-3 sm:gap-4 bg-amber-50 px-3 sm:px-5 py-1.5 sm:py-2 rounded-2xl border border-amber-200 order-3 sm:order-2 w-full sm:w-auto justify-between sm:justify-center">
          <div className="flex items-center gap-1.5 sm:flex-col sm:gap-0 sm:text-center">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">
              Score
            </span>
            <span className="text-lg sm:text-2xl md:text-3xl font-heading font-bold text-amber-600 flex items-center gap-1 justify-center tabular-nums">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-500 text-amber-500" />
              <span>{sessionScore}</span>
            </span>
          </div>

          <div className="h-6 sm:h-8 w-px bg-amber-200" />

          {/* Progress bar towards next stage */}
          <div className="flex-1 sm:flex-none sm:min-w-[130px] max-w-[180px]">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-0.5 sm:mb-1 tabular-nums">
              <span>Stage {currentStageNum}/5</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-amber-200/60 rounded-full h-2.5 sm:h-3 overflow-hidden p-0.5">
              <div
                className="bg-gradient-to-r from-amber-400 to-orange-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Sound, Music & Restart controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3 shrink-0">
          {/* Music Toggle */}
          <button
            type="button"
            onClick={() => setIsMusicEnabled(!isMusicEnabled)}
            className={`min-h-[44px] min-w-[44px] rounded-2xl border transition-colors cursor-pointer flex items-center justify-center ${
              isMusicEnabled && stats.soundEnabled
                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-emerald-300'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-400 border-slate-300'
            }`}
            title={isMusicEnabled ? 'Music Playing' : 'Music Off'}
            aria-label="Toggle music"
          >
            <Music className="w-5 h-5" />
          </button>

          {/* Master Sound Toggle */}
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

          {/* Restart Button */}
          <button
            type="button"
            onClick={handlePlayAgain}
            className="min-h-[44px] min-w-[44px] bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl border border-amber-300 transition-transform active:scale-95 cursor-pointer flex items-center justify-center"
            title="Restart Game"
            aria-label="Restart game"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          {/* Fullscreen Toggle */}
          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Main Interactive Game Arena */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`${sessionScore} pts · Stage ${currentStageNum}/5`}
        backgroundClass="bg-gradient-to-b from-sky-200 via-cyan-100 to-sky-300"
        overlayBar={true}
      >
        <div
          ref={arenaRef}
          className={`relative w-full overflow-hidden bg-gradient-to-b from-sky-200 via-cyan-100 to-sky-300 select-none touch-none ${
            isFullscreen
              ? 'h-full rounded-none border-0'
              : 'h-[calc(100dvh-210px)] min-h-[360px] max-h-[680px] rounded-3xl shadow-xl border-4 border-sky-200'
          }`}
          style={{
            // @ts-expect-error custom CSS variable for GPU keyframes
            '--arena-height': `-${arenaHeight + 160}px`
          }}
        >
        {/* Atmospheric Floating Sunbeams & Clouds in background */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.7),transparent_70%)]" />

        {/* Gentle background clouds */}
        <div className="absolute top-6 left-12 text-6xl opacity-35 pointer-events-none animate-float">
          ☁️
        </div>
        <div className="absolute top-16 right-16 text-5xl opacity-30 pointer-events-none animate-float" style={{ animationDelay: '1.5s' }}>
          ☁️
        </div>
        <div className="absolute top-28 left-1/3 text-4xl opacity-20 pointer-events-none animate-float" style={{ animationDelay: '2.5s' }}>
          🌤️
        </div>

        {/* Ambient rising tiny background shimmer bubbles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute bottom-4 left-[15%] w-4 h-4 rounded-full bg-white/60 animate-bounce-gentle" />
          <div className="absolute bottom-12 left-[45%] w-3 h-3 rounded-full bg-white/50 animate-bounce-gentle" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-8 right-[25%] w-5 h-5 rounded-full bg-white/60 animate-bounce-gentle" style={{ animationDelay: '2s' }} />
        </div>

        {/* Stage Progress Banner Popup */}
        {stageBanner && stageBanner.show && (
          <div
            className={`absolute left-1/2 -translate-x-1/2 z-40 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-3xl shadow-xl border-3 border-amber-300 flex items-center gap-3 animate-bounce-gentle pointer-events-none ${
              isFullscreen ? 'top-[max(4.5rem,calc(env(safe-area-inset-top)+4rem))]' : 'top-4 sm:top-6'
            }`}
          >
            <span className="text-3xl">{stageBanner.icon}</span>
            <div>
              <h2 className="text-lg md:text-xl font-heading font-bold text-amber-900 leading-tight">
                {stageBanner.title}
              </h2>
              <p className="text-xs text-amber-700 font-medium">{stageBanner.subtitle}</p>
            </div>
          </div>
        )}

        {/* Interactive Floating Bubbles */}
        {bubbles.map(bubble => {
          return (
            <div
              key={bubble.id}
              onAnimationEnd={() => handleBubbleAnimationEnd(bubble.id)}
              className={`absolute top-full cursor-pointer touch-none select-none ${
                bubble.popped ? 'animate-pop-burst' : 'animate-bubble-float'
              }`}
              style={{
                left: `${bubble.xPercent}%`,
                animationDuration: `${bubble.durationSec}s`,
                // @ts-expect-error custom CSS variable
                '--sway-1': `${bubble.sway1}px`,
                '--sway-2': `${bubble.sway2}px`,
                '--sway-3': `${bubble.sway3}px`
              }}
            >
              {/* Glossy Translucent Bubble Body */}
              <div
                onPointerDown={(e) => handlePopBubble(bubble, e)}
                className={`relative rounded-full select-none flex items-center justify-center transition-transform active:scale-95 ${
                  bubble.type === 'rainbow' ? 'animate-rainbow-shift' : 'animate-bubble-wobble'
                }`}
                style={{
                  width: `${bubble.sizePx}px`,
                  height: `${bubble.sizePx}px`,
                  background: bubble.colorDef.background,
                  border: bubble.colorDef.border,
                  boxShadow: bubble.colorDef.shadow,
                  backdropFilter: 'blur(1px)'
                }}
              >
                {/* Curved specular crescent highlight on top-left */}
                <div className="absolute top-[12%] left-[16%] w-[38%] h-[24%] rounded-[50%] bg-white/75 -rotate-[35deg] pointer-events-none blur-[0.4px]" />

                {/* Secondary subtle reflection on bottom-right */}
                <div className="absolute bottom-[16%] right-[18%] w-[18%] h-[12%] rounded-[50%] bg-white/40 -rotate-[25deg] pointer-events-none" />

                {/* Golden Bubble Sparkle Aura */}
                {bubble.type === 'golden' && (
                  <div className="absolute inset-0 rounded-full animate-pulse border-2 border-yellow-200 pointer-events-none" />
                )}

                {/* Icons inside special bubbles */}
                {bubble.type === 'golden' && (
                  <span className="text-3xl filter drop-shadow animate-bounce-gentle pointer-events-none">
                    ✨
                  </span>
                )}
                {bubble.type === 'rainbow' && (
                  <span className="text-3xl filter drop-shadow pointer-events-none animate-pulse">
                    🌈
                  </span>
                )}
                {bubble.type === 'large' && !bubble.surprise && (
                  <span className="text-2xl opacity-75 filter drop-shadow pointer-events-none">
                    ⭐
                  </span>
                )}
                {bubble.surprise && bubble.type !== 'golden' && bubble.type !== 'rainbow' && (
                  <span className="text-xl opacity-50 blur-[0.3px] scale-90 pointer-events-none">
                    🎁
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Burst Particle Sprays */}
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute pointer-events-none rounded-full"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
              boxShadow: `0 0 8px ${p.color}`
            }}
          />
        ))}

        {/* Floating Score Indicators */}
        {floatingScores.map(score => (
          <div
            key={score.id}
            className={`absolute pointer-events-none font-heading font-extrabold text-2xl md:text-3xl animate-score-float ${
              score.isSpecial ? 'text-amber-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]' : 'text-sky-700 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]'
            }`}
            style={{
              left: `${score.x}px`,
              top: `${score.y}px`
            }}
          >
            +{score.points}
          </div>
        ))}

        {/* Floating Surprise Reveals */}
        {activeSurprises.map(s => (
          <div
            key={s.id}
            className="absolute pointer-events-none flex flex-col items-center justify-center animate-surprise-pop z-30"
            style={{
              left: `${s.x}px`,
              top: `${s.y}px`
            }}
          >
            <span className="text-5xl filter drop-shadow-lg">{s.emoji}</span>
            <span className="text-xs font-bold text-amber-900 bg-white/90 px-2 py-0.5 rounded-full mt-1 border border-amber-300 shadow">
              {s.label}
            </span>
          </div>
        ))}

        {/* Instructions banner for tiny tots (gentle prompt if idle) */}
        {bubblesPoppedCount === 0 && bubbles.length > 0 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border-2 border-amber-300 pointer-events-none animate-bounce-gentle">
            <p className="text-sm md:text-base font-heading font-bold text-amber-900 flex items-center gap-2">
              <span>👉</span>
              <span>Tap the bubbles to pop them!</span>
              <span>🫧</span>
            </p>
          </div>
        )}

        {/* Session Victory Modal (after Stage 5 completion) */}
        {isSessionComplete && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border-4 border-amber-300 text-center animate-bounce-gentle">
              {/* Grand Trophy Icon */}
              <div className="w-20 h-20 bg-amber-100 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-4 border-2 border-amber-300 shadow-inner">
                🏆
              </div>

              <span className="text-xs font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                All 5 Stages Completed!
              </span>

              <h2 className="text-3xl font-heading font-bold text-slate-800 mb-2">
                Bubble Master!
              </h2>

              <p className="text-slate-600 text-sm mb-6">
                You popped every single bubble like a superstar!
              </p>

              {/* Stats Summary */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                  <p className="text-xs font-bold text-amber-700">Bubbles Popped</p>
                  <p className="text-2xl font-heading font-bold text-amber-900 mt-1">
                    {bubblesPoppedCount}
                  </p>
                </div>
                <div className="bg-sky-50 p-4 rounded-2xl border border-sky-200">
                  <p className="text-xs font-bold text-sky-700">Final Score</p>
                  <p className="text-2xl font-heading font-bold text-sky-900 mt-1">
                    {sessionScore} pts
                  </p>
                </div>
              </div>

              {/* Unlocked Reward Sticker */}
              {unlockedSticker && (
                <div className="bg-gradient-to-r from-amber-100 via-yellow-100 to-orange-100 p-4 rounded-2xl border-2 border-amber-300 mb-6 flex items-center gap-3">
                  <span className="text-4xl">{unlockedSticker.emoji}</span>
                  <div className="text-left">
                    <p className="text-xs font-bold text-amber-700">New Sticker Unlocked!</p>
                    <p className="text-base font-heading font-bold text-slate-800">
                      {unlockedSticker.name}
                    </p>
                  </div>
                </div>
              )}

              {/* Large Play Again CTA */}
              <button
                onClick={handlePlayAgain}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl font-heading font-bold text-lg shadow-lg transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-3 border-b-4 border-orange-700 mb-3"
              >
                <Play className="w-6 h-6 fill-white" />
                <span>Play Again!</span>
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    bubbleAudio.stopBackgroundMusic();
                    onOpenStickers();
                  }}
                  className="flex-1 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl font-heading font-bold text-xs transition-colors border border-amber-300 cursor-pointer"
                >
                  View Sticker Book
                </button>
                <button
                  onClick={() => {
                    bubbleAudio.stopBackgroundMusic();
                    onBackToHub();
                  }}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-heading font-bold text-xs transition-colors border border-slate-300 cursor-pointer"
                >
                  Back to Hub
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </GameFullscreenContainer>

      {/* Stage Selector & Testing Bar */}
      <div className="bg-white rounded-3xl p-4 md:p-5 shadow-md border-2 border-amber-200 mt-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-heading font-bold text-slate-800 flex items-center gap-2">
              <span>🎈</span>
              <span>5 Progressive Stages</span>
            </h3>
            <p className="text-xs text-slate-500">
              Stages advance automatically when reaching the score threshold, or tap any stage to jump!
            </p>
          </div>

          <div className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1.5 rounded-full border border-amber-300">
            Total Popped: {bubblesPoppedCount} bubbles
          </div>
        </div>

        {/* Stage selection buttons for easy testing */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {BUBBLE_STAGES.map(stage => {
            const isActive = stage.stage === currentStageNum;
            return (
              <button
                key={stage.stage}
                onClick={() => handleSelectStage(stage.stage)}
                className={`p-2.5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-md scale-102'
                    : 'bg-amber-50/70 hover:bg-amber-100/80 text-slate-700 border-amber-200'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-xl">{stage.icon}</span>
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-amber-600 text-white' : 'bg-amber-200 text-amber-900'
                  }`}>
                    {stage.targetScore} pts
                  </span>
                </div>
                <div>
                  <p className="text-xs font-heading font-bold truncate">
                    {stage.stage}. {stage.name}
                  </p>
                  <p className="text-[10px] text-slate-500 line-clamp-1">
                    {stage.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
