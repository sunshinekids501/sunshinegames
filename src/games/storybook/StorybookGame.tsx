import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { UserStats } from '../../types/game';
import { STORYBOOK_SCENES, TOTAL_STORY_DURATION_SEC } from './storyData';
import { StoryImageStage } from './StoryImageStage';
import { StoryReadingDeck } from './StoryReadingDeck';
import { StoryMediaHelperModal } from './StoryMediaHelperModal';
import { speak, stopSpeech } from '../../utils/speech';
import { ArrowLeft, BookOpen, Sparkles, Star, RotateCcw } from 'lucide-react';

interface StorybookGameProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onToggleSound: () => void;
  onBackToHub: () => void;
  onOpenStickers: () => void;
}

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
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [autoTurn, setAutoTurn] = useState<boolean>(true);
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState<boolean>(false);

  // Custom preview overrides
  const [customImages, setCustomImages] = useState<Record<number, string>>({});
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);
  const [audioAvailable, setAudioAvailable] = useState<boolean>(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tickerIntervalRef = useRef<number | null>(null);
  const hasCelebratedRef = useRef<boolean>(false);

  const currentScene = STORYBOOK_SCENES[currentSceneIndex] || STORYBOOK_SCENES[0];

  // Helper: seek audio or fallback ticker
  const seekToTime = (targetSec: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_STORY_DURATION_SEC, targetSec));
    setCurrentTime(clamped);
    if (audioRef.current && audioAvailable) {
      try {
        audioRef.current.currentTime = clamped;
      } catch (e) {
        console.warn('Audio seek error', e);
      }
    }
  };

  // Sync scene and chunk index whenever currentTime changes
  useEffect(() => {
    // Find scene matching currentTime
    const foundSceneIndex = STORYBOOK_SCENES.findIndex(
      (s) => currentTime >= s.startSec && currentTime < s.endSec
    );

    if (foundSceneIndex !== -1 && foundSceneIndex !== currentSceneIndex) {
      setCurrentSceneIndex(foundSceneIndex);
    } else if (currentTime >= TOTAL_STORY_DURATION_SEC && !hasCelebratedRef.current) {
      handleStoryComplete();
    }

    // Find chunk inside active scene
    const scene = STORYBOOK_SCENES[foundSceneIndex !== -1 ? foundSceneIndex : currentSceneIndex];
    if (scene) {
      const chunkIdx = scene.chunks.findIndex(
        (c) => currentTime >= c.startSec && currentTime < c.endSec
      );
      if (chunkIdx !== -1 && chunkIdx !== activeChunkIndex) {
        setActiveChunkIndex(chunkIdx);
        // Optional voice narration using web speech if real audio is not available
        if (!audioAvailable && stats.soundEnabled && isPlaying) {
          speak(scene.chunks[chunkIdx].text, { enabled: stats.soundEnabled });
        }
      }
    }
  }, [currentTime, currentSceneIndex, activeChunkIndex, audioAvailable, stats.soundEnabled, isPlaying]);

  // Fallback timer when real audio element has no file yet or is paused
  useEffect(() => {
    if (isPlaying && !audioAvailable) {
      tickerIntervalRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.25;
          if (next >= TOTAL_STORY_DURATION_SEC) {
            setIsPlaying(false);
            return TOTAL_STORY_DURATION_SEC;
          }
          return next;
        });
      }, 250);
    } else {
      if (tickerIntervalRef.current) {
        clearInterval(tickerIntervalRef.current);
        tickerIntervalRef.current = null;
      }
    }

    return () => {
      if (tickerIntervalRef.current) {
        clearInterval(tickerIntervalRef.current);
      }
    };
  }, [isPlaying, audioAvailable]);

  // Audio element events
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    handleStoryComplete();
  };

  const handleAudioError = () => {
    // If /storybook/audio/story.mp3 does not exist yet in public folder,
    // gracefully switch to timer mode so MVP remains fully playable!
    console.log('Storybook audio file not found on disk, using virtual timing engine');
    setAudioAvailable(false);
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

    // Reward points & unlock sticker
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
    const targetScene = STORYBOOK_SCENES[sceneIdx];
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
    if (currentSceneIndex < STORYBOOK_SCENES.length - 1) {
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
      const prevScene = STORYBOOK_SCENES[currentSceneIndex - 1];
      const lastChunk = prevScene.chunks[prevScene.chunks.length - 1];
      seekToTime(lastChunk ? lastChunk.startSec : prevScene.startSec);
    }
  };

  const handleNextChunk = () => {
    if (activeChunkIndex < currentScene.chunks.length - 1) {
      const nextChunk = currentScene.chunks[activeChunkIndex + 1];
      seekToTime(nextChunk.startSec);
    } else if (currentSceneIndex < STORYBOOK_SCENES.length - 1) {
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
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={customAudioUrl || '/storybook/audio/story.mp3'}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleAudioEnded}
        onError={handleAudioError}
        preload="auto"
      />

      {/* Top Navigation & Status Bar */}
      <div className="flex items-center justify-between gap-3 bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border-2 border-amber-200 shadow-sm">
        <button
          onClick={() => {
            stopSpeech();
            onBackToHub();
          }}
          className="flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl font-heading font-bold text-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Games</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xl">📖</span>
          <h1 className="font-heading font-bold text-base md:text-lg text-slate-800">
            Sunshine Valley Storybook
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMediaModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-100 hover:bg-indigo-200 text-indigo-900 rounded-xl text-xs font-heading font-bold transition-colors cursor-pointer border border-indigo-300"
            title="GitHub drop-in instructions & instant browser uploader"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Add Files</span>
          </button>

          <button
            onClick={onOpenStickers}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-100 hover:bg-yellow-200 text-amber-900 rounded-xl text-xs font-heading font-bold transition-colors cursor-pointer border border-yellow-300"
          >
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{stats.earnedStickers.length}</span>
          </button>
        </div>
      </div>

      {/* Main 60% / 40% Split Presentation Container */}
      <div className="flex flex-col gap-4">
        {/* Top 60%: Story Image Stage */}
        <div className="w-full h-[46vh] min-h-[300px] max-h-[500px]">
          <StoryImageStage
            scene={currentScene}
            customImageBlobUrl={customImages[currentScene.id]}
            onPrevScene={handlePrevScene}
            onNextScene={handleNextScene}
            hasPrev={currentSceneIndex > 0}
            hasNext={currentSceneIndex < STORYBOOK_SCENES.length - 1}
          />
        </div>

        {/* Bottom 40%: Story Reading & Audio Deck */}
        <div className="w-full">
          <StoryReadingDeck
            currentScene={currentScene}
            activeChunkIndex={activeChunkIndex}
            isPlaying={isPlaying}
            onTogglePlay={togglePlay}
            onSeekToScene={handleSeekToScene}
            onPrevChunk={handlePrevChunk}
            onNextChunk={handleNextChunk}
            onRewind5s={handleRewind5s}
            autoTurn={autoTurn}
            onToggleAutoTurn={() => setAutoTurn((prev) => !prev)}
            largeFont={largeFont}
            onToggleFontSize={() => setLargeFont((prev) => !prev)}
            currentTime={currentTime}
            totalDuration={TOTAL_STORY_DURATION_SEC}
            totalScenes={STORYBOOK_SCENES.length}
            currentSceneIndex={currentSceneIndex}
            soundEnabled={stats.soundEnabled}
            onToggleSound={onToggleSound}
            onOpenUploader={() => setIsMediaModalOpen(true)}
          />
        </div>
      </div>

      {/* Story Completion Celebration Banner */}
      {isCompleted && (
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-3xl p-6 text-white text-center shadow-xl border-4 border-amber-200 animate-in fade-in zoom-in duration-300">
          <span className="text-5xl mb-2 inline-block">🎉📖⭐</span>
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            Hooray! You Completed the Story!
          </h2>
          <p className="text-amber-100 text-sm max-w-lg mx-auto mb-5 font-medium">
            You followed the whole adventure from sunrise to twilight. +50 points earned and the "Story Explorer" sticker is now unlocked!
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

      {/* Asset Helper & Local Previewer Modal */}
      <StoryMediaHelperModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onApplyCustomImages={(newImages) => setCustomImages(newImages)}
        onApplyCustomAudio={(url) => {
          setCustomAudioUrl(url);
          setAudioAvailable(true);
        }}
        hasCustomImages={Object.keys(customImages).length > 0}
        hasCustomAudio={!!customAudioUrl}
        onResetToDefaults={() => {
          setCustomImages({});
          setCustomAudioUrl(null);
        }}
      />
    </div>
  );
};
