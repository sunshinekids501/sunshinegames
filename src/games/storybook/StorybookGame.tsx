import React, { useState, useEffect, useRef, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { UserStats } from '../../types/game';
import {
  buildDynamicScenes,
  DEFAULT_FALLBACK_RECORDING_DURATION_SEC,
  STORYBOOK_AUDIO_SRC,
  StoryScene
} from './storyData';
import { StoryImageStage } from './StoryImageStage';
import { StoryReadingDeck } from './StoryReadingDeck';
import { speak, stopSpeech } from '../../utils/speech';
import { ArrowLeft, Star, RotateCcw } from 'lucide-react';
import { GameFullscreenContainer, FullscreenButton } from '../../components/GameFullscreenContainer';

interface StorybookGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

const AUDIO_SOURCES = [
  STORYBOOK_AUDIO_SRC,
  encodeURI('/storybook/audio/Story Audio.mp3'),
  '/storybook/audio/story.mp3'
];

export const StorybookGame: React.FC<StorybookGameProps> = ({
  stats,
  onUpdateStats,
  onToggleSound,
  onBackToHub,
  onOpenStickers
}) => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState<number>(0);
  const [activeChunkIndex, setActiveChunkIndex] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [totalDuration, setTotalDuration] = useState<number>(DEFAULT_FALLBACK_RECORDING_DURATION_SEC);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [autoTurn, setAutoTurn] = useState<boolean>(true);
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const [audioSourceIdx, setAudioSourceIdx] = useState<number>(0);
  const [audioAvailable, setAudioAvailable] = useState<boolean>(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tickerIntervalRef = useRef<number | null>(null);
  const hasCelebratedRef = useRef<boolean>(false);

  // Dynamically recompute the 7 scene time-slots so they are equally divided across total recording length
  const dynamicScenes: StoryScene[] = useMemo(() => {
    return buildDynamicScenes(totalDuration);
  }, [totalDuration]);

  const currentScene = dynamicScenes[currentSceneIndex] || dynamicScenes[0];

  // Keep audio muted state synced with global sound toggle
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = !stats.soundEnabled;
    }
  }, [stats.soundEnabled]);

  const seekToTime = (targetSec: number) => {
    const clamped = Math.max(0, Math.min(totalDuration, targetSec));
    setCurrentTime(clamped);
    if (audioRef.current && audioAvailable) {
      try {
        audioRef.current.currentTime = clamped;
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
  };

  // Sync scene and chunk index whenever currentTime or scenes change
  useEffect(() => {
    const foundSceneIndex = dynamicScenes.findIndex(
      (s) => currentTime >= s.startSec && currentTime < s.endSec
    );

    if (autoTurn && foundSceneIndex !== -1 && foundSceneIndex !== currentSceneIndex) {
      setCurrentSceneIndex(foundSceneIndex);
    } else if (currentTime >= totalDuration && !hasCelebratedRef.current) {
      handleStoryComplete();
    }

    const activeSceneIdx = autoTurn && foundSceneIndex !== -1 ? foundSceneIndex : currentSceneIndex;
    const scene = dynamicScenes[activeSceneIdx];
    if (scene) {
      const chunkIdx = scene.chunks.findIndex(
        (c) => currentTime >= c.startSec && currentTime < c.endSec
      );
      if (chunkIdx !== -1 && chunkIdx !== activeChunkIndex) {
        setActiveChunkIndex(chunkIdx);
        if (!audioAvailable && stats.soundEnabled && isPlaying) {
          speak(scene.chunks[chunkIdx].text, { enabled: stats.soundEnabled });
        }
      }
    }
  }, [currentTime, currentSceneIndex, activeChunkIndex, audioAvailable, stats.soundEnabled, isPlaying, dynamicScenes, totalDuration, autoTurn]);

  // Fallback timer when no bundled audio file exists yet
  useEffect(() => {
    if (isPlaying && !audioAvailable) {
      tickerIntervalRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.25;
          if (next >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return next;
        });
      }, 250);
    } else if (tickerIntervalRef.current) {
      clearInterval(tickerIntervalRef.current);
      tickerIntervalRef.current = null;
    }

    return () => {
      if (tickerIntervalRef.current) {
        clearInterval(tickerIntervalRef.current);
      }
    };
  }, [isPlaying, audioAvailable, totalDuration]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && Number.isFinite(audioRef.current.duration) && audioRef.current.duration > 0) {
      setTotalDuration(audioRef.current.duration);
      setAudioAvailable(true);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    handleStoryComplete();
  };

  const handleAudioError = () => {
    if (audioSourceIdx < AUDIO_SOURCES.length - 1) {
      setAudioSourceIdx((prev) => prev + 1);
    } else {
      setAudioAvailable(false);
    }
  };

  const handleStoryComplete = () => {
    if (hasCelebratedRef.current) return;
    hasCelebratedRef.current = true;
    setIsCompleted(true);
    setIsPlaying(false);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const earned = stats.earnedStickers.includes('st_storybook')
      ? stats.earnedStickers
      : [...stats.earnedStickers, 'st_storybook'];

    onUpdateStats({
      score: stats.score + 50,
      earnedStickers: earned
    });
  };

  const togglePlay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);

    if (audioRef.current && audioAvailable) {
      if (nextState) {
        audioRef.current.play().catch(() => {
          setAudioAvailable(false);
        });
      } else {
        audioRef.current.pause();
      }
    } else if (nextState && !audioAvailable && stats.soundEnabled) {
      const activeChunk = currentScene.chunks[activeChunkIndex] || currentScene.chunks[0];
      if (activeChunk) {
        speak(activeChunk.text, { enabled: stats.soundEnabled });
      }
    } else if (!nextState) {
      stopSpeech();
    }
  };

  const handleSeekToScene = (sceneIdx: number) => {
    const targetScene = dynamicScenes[sceneIdx];
    if (targetScene) {
      seekToTime(targetScene.startSec);
      setCurrentSceneIndex(sceneIdx);
      setActiveChunkIndex(0);
    }
  };

  const handlePrevScene = () => {
    if (currentSceneIndex > 0) {
      handleSeekToScene(currentSceneIndex - 1);
    }
  };

  const handleNextScene = () => {
    if (currentSceneIndex < dynamicScenes.length - 1) {
      handleSeekToScene(currentSceneIndex + 1);
    } else {
      handleStoryComplete();
    }
  };

  const handlePrevChunk = () => {
    if (activeChunkIndex > 0) {
      const prevChunk = currentScene.chunks[activeChunkIndex - 1];
      seekToTime(prevChunk.startSec);
    } else if (currentSceneIndex > 0) {
      const prevScene = dynamicScenes[currentSceneIndex - 1];
      const lastChunk = prevScene.chunks[prevScene.chunks.length - 1];
      seekToTime(lastChunk ? lastChunk.startSec : prevScene.startSec);
    }
  };

  const handleNextChunk = () => {
    if (activeChunkIndex < currentScene.chunks.length - 1) {
      const nextChunk = currentScene.chunks[activeChunkIndex + 1];
      seekToTime(nextChunk.startSec);
    } else if (currentSceneIndex < dynamicScenes.length - 1) {
      handleSeekToScene(currentSceneIndex + 1);
    } else {
      handleStoryComplete();
    }
  };

  const handleRewind5s = () => {
    seekToTime(currentTime - 5);
  };

  const restartStory = () => {
    hasCelebratedRef.current = false;
    setIsCompleted(false);
    seekToTime(0);
    setCurrentSceneIndex(0);
    setActiveChunkIndex(0);
    setIsPlaying(true);
    if (audioRef.current && audioAvailable) {
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-2 flex flex-col gap-4">
      {audioAvailable && (
        <audio
          ref={audioRef}
          src={AUDIO_SOURCES[audioSourceIdx]}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleAudioEnded}
          onError={handleAudioError}
          preload="auto"
        />
      )}

      {/* Top Navigation & Status Bar */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 bg-white/90 backdrop-blur-sm px-3 py-2.5 sm:p-3.5 rounded-2xl border-2 border-amber-200 shadow-sm">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onBackToHub();
          }}
          className="min-h-[44px] flex items-center gap-1.5 px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">All Games</span>
          <span className="sm:hidden">Games</span>
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-lg sm:text-xl shrink-0" aria-hidden="true">📖</span>
          <h1 className="font-heading font-bold text-sm sm:text-base md:text-lg text-slate-800 truncate">
            Milo &amp; the Golden Lights
          </h1>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenStickers}
            aria-label={`Open Stickers (${stats.earnedStickers.length})`}
            className="min-h-[44px] flex items-center gap-1.5 px-3 bg-yellow-100 hover:bg-yellow-200 text-amber-900 rounded-xl text-xs sm:text-sm font-heading font-bold transition-colors cursor-pointer border border-yellow-300 shrink-0 whitespace-nowrap"
          >
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span className="tabular-nums">{stats.earnedStickers.length}</span>
          </button>

          <FullscreenButton onClick={() => setIsFullscreen(true)} />
        </div>
      </div>

      {/* Main 60% / 40% Split Presentation Container */}
      <GameFullscreenContainer
        isFullscreen={isFullscreen}
        onExitFullscreen={() => setIsFullscreen(false)}
        soundEnabled={stats.soundEnabled}
        onToggleSound={onToggleSound}
        statusText={`Page ${currentSceneIndex + 1}/${dynamicScenes.length}`}
        backgroundClass="bg-amber-50"
        overlayBar={false}
      >
        <div className={isFullscreen ? 'flex-1 min-h-0 flex flex-col gap-3' : 'flex flex-col gap-4'}>
          {/* Top 60%: Story Image Stage */}
          <div className={isFullscreen ? 'w-full flex-1 min-h-[210px] sm:min-h-[260px]' : 'w-full h-[46dvh] min-h-[260px] max-h-[500px]'}>
            <StoryImageStage
              scene={currentScene}
              onPrevScene={handlePrevScene}
              onNextScene={handleNextScene}
              hasPrev={currentSceneIndex > 0}
              hasNext={currentSceneIndex < dynamicScenes.length - 1}
              totalPages={dynamicScenes.length}
            />
          </div>

          {/* Bottom 40%: Story Reading & Audio Deck */}
          <div className={isFullscreen ? 'w-full shrink-0' : 'w-full'}>
            <StoryReadingDeck
              scenes={dynamicScenes}
              currentScene={currentScene}
              activeChunkIndex={activeChunkIndex}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              onSeekToScene={handleSeekToScene}
              onSeekToTime={seekToTime}
              onPrevChunk={handlePrevChunk}
              onNextChunk={handleNextChunk}
              onRewind5s={handleRewind5s}
              autoTurn={autoTurn}
              onToggleAutoTurn={() => setAutoTurn((prev) => !prev)}
              largeFont={largeFont}
              onToggleFontSize={() => setLargeFont((prev) => !prev)}
              currentTime={currentTime}
              totalDuration={totalDuration}
              totalScenes={dynamicScenes.length}
              currentSceneIndex={currentSceneIndex}
              soundEnabled={stats.soundEnabled}
              onToggleSound={onToggleSound}
            />
          </div>
        </div>
      </GameFullscreenContainer>

      {/* Story Completion Celebration Banner */}
      {isCompleted && (
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-3xl p-6 text-white text-center shadow-xl border-4 border-amber-200 animate-in fade-in zoom-in duration-300">
          <span className="text-5xl mb-2 inline-block">🎉📖⭐</span>
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            Hooray! You Completed the Story!
          </h2>
          <p className="text-amber-100 text-sm max-w-lg mx-auto mb-5 font-medium">
            You followed Milo and Rosie&apos;s whole 7-page firefly adventure! +50 points earned and the &quot;Story Explorer&quot; sticker is now unlocked!
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={restartStory}
              className="px-6 py-3 bg-white text-amber-950 hover:bg-amber-50 rounded-2xl font-heading font-bold text-sm shadow-md transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-amber-700" />
              <span>Read Again</span>
            </button>
            <button
              onClick={onOpenStickers}
              className="px-6 py-3 bg-yellow-300 hover:bg-yellow-400 text-amber-950 rounded-2xl font-heading font-bold text-sm shadow-md transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer border-b-2 border-yellow-600"
            >
              <Star className="w-4 h-4 fill-amber-900 text-amber-900" />
              <span>View Stickers</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
