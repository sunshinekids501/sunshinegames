import React, { useState, useEffect } from 'react';
import { StoryScene } from './storyData';
import { StorySceneArtwork } from './StorySceneArtwork';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface StoryImageStageProps {
  scene: StoryScene;
  onPrevScene: () => void;
  onNextScene: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  totalPages?: number;
}

export const StoryImageStage: React.FC<StoryImageStageProps> = ({
  scene,
  onPrevScene,
  onNextScene,
  hasPrev,
  hasNext,
  totalPages = 7
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgError(false);
    setImgLoaded(false);
  }, [scene.id, scene.imageSrc]);

  const encodedSrc = encodeURI(scene.imageSrc);

  return (
    <div className="relative w-full h-full min-h-[280px] max-h-[58vh] bg-slate-900 rounded-3xl overflow-hidden shadow-lg border-4 border-amber-200 flex items-center justify-center group select-none">
      {/* Fallback Illustrated Artwork if image is missing */}
      <div className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${imgLoaded && !imgError ? 'opacity-0' : 'opacity-100'}`}>
        <StorySceneArtwork sceneId={scene.id} />
      </div>

      {/* Subtle blurred ambient backdrop so mixed 1:1 and 3:2 illustrations fill the stage harmoniously */}
      {!imgError && imgLoaded && (
        <img
          src={encodedSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-55 pointer-events-none"
        />
      )}

      {/* Primary Foreground Story Illustration */}
      {!imgError && (
        <img
          key={encodedSrc}
          src={encodedSrc}
          alt={`Illustration for ${scene.title}`}
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`relative z-10 max-w-full max-h-full w-full h-full object-contain transition-opacity duration-500 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Clean Page Indicator Badge */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
        <div className="flex items-center gap-2 bg-amber-950/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white shadow-md border border-white/20">
          <span className="text-base">{scene.defaultIllustrationEmoji.slice(0, 2)}</span>
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-amber-200">
            Page {scene.id} of {totalPages}
          </span>
          <span className="hidden sm:inline text-xs text-white/60">·</span>
          <span className="hidden sm:inline text-xs font-semibold text-white truncate max-w-[260px]">
            {scene.title}
          </span>
        </div>
      </div>

      {/* Left / Right Scene Flipping Arrows */}
      {hasPrev && (
        <button
          onClick={onPrevScene}
          aria-label="Previous story page"
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/85 hover:bg-white text-slate-800 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm z-20"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={onNextScene}
          aria-label="Next story page"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/85 hover:bg-white text-slate-800 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm z-20"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5]" />
        </button>
      )}
    </div>
  );
};
