import React from 'react';
import { StoryScene, TextChunk } from './storyData';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  Type,
  Sparkles,
  Upload,
  Volume2,
  VolumeX
} from 'lucide-react';

interface StoryReadingDeckProps {
  currentScene: StoryScene;
  activeChunkIndex: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSeekToScene: (index: number) => void;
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
  onOpenUploader: () => void;
}

export const StoryReadingDeck: React.FC<StoryReadingDeckProps> = ({
  currentScene,
  activeChunkIndex,
  isPlaying,
  onTogglePlay,
  onSeekToScene,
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
  onToggleSound,
  onOpenUploader
}) => {
  const activeChunk: TextChunk | undefined = currentScene.chunks[activeChunkIndex] || currentScene.chunks[0];
  const progressPercent = Math.min(100, Math.max(0, (currentTime / totalDuration) * 100));

  return (
    <div className="w-full bg-white rounded-3xl p-5 md:p-6 shadow-md border-2 border-amber-200 flex flex-col justify-between select-none">
      {/* 1. Large Child-Friendly Reading Section (Main focus) */}
      <div className="flex-1 flex flex-col justify-center min-h-[110px] md:min-h-[140px] px-2 md:px-4 py-2">
        <div className="flex items-center justify-between gap-2 mb-2">
          {/* Sub-sentence indicator */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>
              Scene {currentScene.id} · Sentence {activeChunkIndex + 1} of {currentScene.chunks.length}
            </span>
          </div>

          {/* Quick Toolbar (Font size toggle, Auto-Turn toggle, Upload Previewer) */}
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

            <button
              onClick={onOpenUploader}
              className="hidden sm:flex px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition-all items-center gap-1 cursor-pointer border border-indigo-200"
              title="Preview your custom GitHub images and audio in the browser"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Preview Files</span>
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

      {/* 2. Audio Timeline & 8-Page Scene Milestones */}
      <div className="mt-3 mb-2 px-1">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5">
          <span>{formatTime(currentTime)}</span>
          <span className="text-[11px] text-amber-800 font-semibold">
            {currentScene.title}
          </span>
          <span>{formatTime(totalDuration)}</span>
        </div>

        {/* Interactive Progress Bar */}
        <div className="relative w-full h-3.5 bg-amber-100 rounded-full cursor-pointer overflow-hidden border border-amber-300">
          <div
            className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-full transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />

          {/* 8 Scene Milestone Markers */}
          <div className="absolute inset-0 flex justify-between px-2 items-center pointer-events-none">
            {Array.from({ length: totalScenes }).map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full ${
                  idx <= currentSceneIndex ? 'bg-white' : 'bg-amber-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 8 Page Quick Jump Dots */}
        <div className="flex items-center justify-between mt-2 pt-1 gap-1">
          {Array.from({ length: totalScenes }).map((_, idx) => {
            const isCurrent = idx === currentSceneIndex;
            return (
              <button
                key={idx}
                onClick={() => onSeekToScene(idx)}
                className={`flex-1 py-1 text-center rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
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
        {/* Left: Previous Sentence */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevChunk}
            className="px-3.5 py-2.5 bg-white hover:bg-amber-50 text-slate-700 rounded-2xl border-2 border-amber-200 shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 text-xs font-heading font-bold cursor-pointer"
            title="Previous Sentence"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Prev Words</span>
          </button>

          <button
            onClick={onRewind5s}
            className="p-2.5 bg-white hover:bg-amber-50 text-slate-700 rounded-2xl border-2 border-amber-200 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
            title="Rewind 5 Seconds"
          >
            <RotateCcw className="w-4 h-4 text-amber-700" />
          </button>
        </div>

        {/* Center: Big Chunky Play / Pause Button */}
        <div className="flex items-center justify-center">
          <button
            onClick={onTogglePlay}
            className={`px-8 py-3.5 rounded-2xl font-heading font-bold text-lg shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer border-b-4 ${
              isPlaying
                ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-700'
                : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-6 h-6 fill-white" />
                <span>Pause Story</span>
              </>
            ) : (
              <>
                <Play className="w-6 h-6 fill-white translate-x-0.5" />
                <span>Play Story</span>
              </>
            )}
          </button>
        </div>

        {/* Right: Next Sentence + Sound toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSound}
            className="p-2.5 bg-white hover:bg-amber-50 text-slate-700 rounded-2xl border-2 border-amber-200 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
            title={soundEnabled ? 'Mute' : 'Unmute'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <button
            onClick={onNextChunk}
            className="px-3.5 py-2.5 bg-amber-400 hover:bg-amber-500 text-amber-950 rounded-2xl border-b-2 border-amber-600 shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 text-xs font-heading font-bold cursor-pointer"
            title="Next Sentence"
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
