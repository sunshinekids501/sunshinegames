import React, { useState, useEffect } from 'react';
import { StoryScene } from './storyData';
import { StorySceneArtwork } from './StorySceneArtwork';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

interface StoryImageStageProps {
  scene: StoryScene;
  customImageBlobUrl?: string;
  onPrevScene: () => void;
  onNextScene: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const StoryImageStage: React.FC<StoryImageStageProps> = ({
  scene,
  customImageBlobUrl,
  onPrevScene,
  onNextScene,
  hasPrev,
  hasNext
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // Reset image status whenever scene or custom URL changes
  useEffect(() => {
    setImgError(false);
    setImgLoaded(false);
  }, [scene.id, customImageBlobUrl]);

  const activeSrc = customImageBlobUrl || scene.imageSrc;

  return (
    <div className="relative w-full h-full min-h-[280px] max-h-[58vh] bg-slate-900 rounded-3xl overflow-hidden shadow-lg border-4 border-amber-200 flex items-center justify-center group select-none">
      {/* Fallback Artwork Container (Always in DOM as fallback or background) */}
      <div className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${imgLoaded && !imgError ? 'opacity-0' : 'opacity-100'}`}>
        <StorySceneArtwork sceneId={scene.id} />
      </div>

      {/* Actual Story Image if provided */}
      {!imgError && (
        <img
          key={activeSrc}
          src={activeSrc}
          alt={`Illustration for ${scene.title}`}
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`absolute inset-0 w-full h-full object-contain md:object-cover transition-opacity duration-500 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Top Header Badge Strip */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        <div className="flex items-center gap-2 bg-amber-950/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white shadow-md border border-white/20">
          <span className="text-base">{scene.defaultIllustrationEmoji.slice(0, 2)}</span>
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-amber-200">
            Page {scene.id} of 8
          </span>
          <span className="hidden sm:inline text-xs text-white/60">·</span>
          <span className="hidden sm:inline text-xs font-semibold text-white truncate max-w-[200px]">
            {scene.title}
          </span>
        </div>

        {/* Custom or Fallback Indicator Pill */}
        <div className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-medium text-amber-100 flex items-center gap-1.5 border border-white/10">
          {customImageBlobUrl ? (
            <>
              <span className="text-emerald-400">●</span>
              <span>Custom Image</span>
            </>
          ) : imgLoaded && !imgError ? (
            <>
              <span className="text-cyan-400">●</span>
              <span>Loaded from /images</span>
            </>
          ) : (
            <>
              <ImageIcon className="w-3 h-3 text-amber-300" />
              <span>Illustrated Scene</span>
            </>
          )}
        </div>
      </div>

      {/* Left / Right Fast Scene Flipping Arrows */}
      {hasPrev && (
        <button
          onClick={onPrevScene}
          aria-label="Previous story page"
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/80 hover:bg-white text-slate-800 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm z-20"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={onNextScene}
          aria-label="Next story page"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/80 hover:bg-white text-slate-800 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm z-20"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5]" />
        </button>
      )}
    </div>
  );
};
