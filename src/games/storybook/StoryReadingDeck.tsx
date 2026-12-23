import React from 'react';
import { StoryScene, TextChunk } from './storyData';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Type,
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';

interface StoryReadingDeckProps {
  scenes: StoryScene[];
  currentScene: StoryScene;
  activeChunkIndex: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSeekToScene: (index: number) => void;
  onSeekToTime: (seconds: number) => void;
  onPrevChunk: () => void;
  onNextChunk: () => void;
  onRewind5s: () => void;
  autoTurn: boolean;
  onToggleAutoTurn: () => void;
  largeFont: boolean;
  onToggleFontSize: () => void;
  currentTime: number;
  totalDuration: number;
  totalScenes: number;
  currentSceneIndex: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const StoryReadingDeck: React.FC<StoryReadingDeckProps> = ({
  scenes,
  currentScene,
  activeChunkIndex,
  isPlaying,
  onTogglePlay,
  onSeekToScene,
  onSeekToTime,
  onPrevChunk,
  onNextChunk,
  onRewind5s,
  autoTurn,
  onToggleAutoTurn,
  largeFont,
  onToggleFontSize,
  currentTime,
  totalDuration,
  totalScenes,
  currentSceneIndex,
  soundEnabled,
  onToggleSound
}) => {
  const activeChunk: TextChunk | undefined = currentScene.chunks[activeChunkIndex] || currentScene.chunks[0];
  const progressPercent = Math.min(100, Math.max(0, (currentTime / totalDuration) * 100));

  return (
    <div className="w-full bg-white rounded-3xl p-5 md:p-6 shadow-md border-2 border-amber-200 flex flex-col justify-between select-none">
      {/* 1. Large Child-Friendly Reading Section (Bottom 40% deck) */}
      <div className="flex-1 flex flex-col justify-center min-h-[110px] md:min-h-[140px] px-2 md:px-4 py-2">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
            <span>
              Scene {currentScene.id} · Part {activeChunkIndex + 1} of {currentScene.chunks.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleFontSize}
              className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              title="Toggle Large / Extra Large Text"
            >
              <Type className="w-3.5 h-3.5" />
              <span>{largeFont ? 'Text: Huge' : 'Text: Large'}</span>
            </button>

            <button
              onClick={onToggleAutoTurn}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                autoTurn
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-slate-100 text-slate-600'
              }`}
              title="Auto-Turn Pages as narration plays"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>{autoTurn ? 'Auto-Turn: ON' : 'Auto-Turn: OFF'}</span>
            </button>
          </div>
        </div>

        {/* Narrative Words Card */}
        <div className="bg-amber-50/80 rounded-2xl p-4 md:p-5 border-2 border-amber-200/80 transition-all flex items-center justify-center text-center">
          <p
            className={`font-heading font-bold text-slate-800 leading-snug md:leading-normal transition-all duration-200 ${
              largeFont ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {activeChunk ? activeChunk.text : currentScene.fullText}
          </p>
        </div>
      </div>

      {/* 2. Audio Timeline & 7-Page Scene Milestones */}
      <div className="mt-3 mb-2 px-1">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5 tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span className="text-[11px] text-amber-800 font-semibold">
            {currentScene.title}
          </span>
          <span>{formatTime(totalDuration)}</span>
        </div>

        {/* Interactive Progress Bar */}
        <div
          role="slider"
          aria-label="Story progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(totalDuration)}
          aria-valuenow={Math.round(currentTime)}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
            onSeekToTime(ratio * totalDuration);
          }}
          className="relative w-full h-3.5 bg-amber-100 rounded-full overflow-hidden border border-amber-300 cursor-pointer"
        >
          <div
            className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-full transition-all duration-150 pointer-events-none"
            style={{ width: `${progressPercent}%` }}
          />

          <div className="absolute inset-0 pointer-events-none">
            {scenes.map((scene, idx) => {
              const leftPct = totalDuration > 0 ? (scene.startSec / totalDuration) * 100 : (idx / totalScenes) * 100;
              return (
                <span
                  key={scene.id}
                  style={{ left: `calc(${Math.min(98, Math.max(1, leftPct))}% - 3px)` }}
                  className={`absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${
                    idx <= currentSceneIndex ? 'bg-white' : 'bg-amber-300'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* 7 Page Quick Jump Buttons */}
        <div className="flex items-center justify-between mt-2 pt-1 gap-1">
          {Array.from({ length: totalScenes }).map((_, idx) => {
            const isCurrent = idx === currentSceneIndex;
            return (
              <button
                key={idx}
                onClick={() => onSeekToScene(idx)}
                className={`flex-1 min-h-[40px] py-2 text-center rounded-xl text-xs font-heading font-bold transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-500 text-white shadow-sm scale-105'
                    : 'bg-amber-100/60 text-amber-900 hover:bg-amber-200/80'
                }`}
              >
                P{idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Chunky Kid-Safe Audio Controls Deck */}
      <div className="mt-2 pt-3 border-t border-amber-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevChunk}
            className="min-h-[44px] min-w-[44px] px-3.5 py-2.5 bg-white hover:bg-amber-50 text-slate-700 rounded-2xl border-2 border-amber-200 shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1.5 text-xs font-heading font-bold cursor-pointer"
            title="Previous Sentence"
            aria-label="Previous Sentence"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Prev Words</span>
          </button>

          <button
            onClick={onRewind5s}
            className="min-h-[44px] min-w-[44px] p-2.5 bg-white hover:bg-amber-50 text-slate-700 rounded-2xl border-2 border-amber-200 shadow-sm transition-all active:scale-95 cursor-pointer flex items-center justify-center"
            title="Rewind 5 Seconds"
            aria-label="Rewind 5 Seconds"
          >
            <RotateCcw className="w-4 h-4 text-amber-700" />
          </button>
        </div>

        <div className="flex items-center justify-center">
          <button
            onClick={onTogglePlay}
            className={`min-h-[48px] px-6 sm:px-8 py-3 rounded-2xl font-heading font-bold text-base sm:text-lg shadow-lg transition-transform active:scale-95 flex items-center gap-2.5 sm:gap-3 cursor-pointer border-b-4 whitespace-nowrap ${
              isPlaying
                ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-700'
                : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
                <span>Pause Story</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white translate-x-0.5" />
                <span>Play Story</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSound}
            className="min-h-[44px] min-w-[44px] p-2.5 bg-white hover:bg-amber-50 text-slate-700 rounded-2xl border-2 border-amber-200 shadow-sm transition-all active:scale-95 cursor-pointer flex items-center justify-center"
            title={soundEnabled ? 'Mute' : 'Unmute'}
            aria-label={soundEnabled ? 'Mute' : 'Unmute'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <button
            onClick={onNextChunk}
            className="min-h-[44px] min-w-[44px] px-3.5 py-2.5 bg-amber-400 hover:bg-amber-500 text-amber-950 rounded-2xl border-b-2 border-amber-600 shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1.5 text-xs font-heading font-bold cursor-pointer"
            title="Next Sentence"
            aria-label="Next Sentence"
          >
            <span className="hidden sm:inline">Next Words</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
