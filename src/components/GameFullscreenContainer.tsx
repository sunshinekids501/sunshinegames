import React, { useEffect } from 'react';
import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';

interface FullscreenButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export const FullscreenButton: React.FC<FullscreenButtonProps> = ({
  onClick,
  label = 'Play fullscreen',
  className = ''
}) => (
  <button
    type="button"
    onClick={onClick}
    title={label}
    aria-label={label}
    className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-2xl border transition-colors cursor-pointer shrink-0 bg-sky-100 hover:bg-sky-200 text-sky-900 border-sky-300 ${className}`}
  >
    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
  </button>
);

interface GameFullscreenContainerProps {
  isFullscreen: boolean;
  onExitFullscreen: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  statusText?: string;
  backgroundClass?: string;
  overlayBar?: boolean;
  children: React.ReactNode;
}

/**
 * Viewport-locked CSS fullscreen container designed for iPhone Safari
 * (where element.requestFullscreen() is unsupported on regular divs).
 * Uses 100dvh and safe-area insets for notches and the home indicator.
 */
export const GameFullscreenContainer: React.FC<GameFullscreenContainerProps> = ({
  isFullscreen,
  onExitFullscreen,
  soundEnabled = true,
  onToggleSound,
  statusText,
  backgroundClass = 'bg-amber-50',
  overlayBar = false,
  children
}) => {
  useEffect(() => {
    if (!isFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExitFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen, onExitFullscreen]);

  if (!isFullscreen) {
    return <>{children}</>;
  }

  const bar = (
    <div
      className={
        overlayBar
          ? 'fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pointer-events-none'
          : 'shrink-0 flex items-center justify-between gap-2 pb-2'
      }
    >
      <button
        type="button"
        onClick={onExitFullscreen}
        aria-label="Exit fullscreen"
        className="pointer-events-auto min-h-[44px] px-3.5 rounded-2xl bg-white/90 hover:bg-white backdrop-blur-md shadow-md border border-slate-200/80 text-slate-800 font-heading font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
      >
        <Minimize2 className="w-4 h-4 text-slate-700" />
        <span>Exit</span>
      </button>

      <div className="pointer-events-auto flex items-center gap-2 shrink-0">
        {statusText && (
          <span className="min-h-[44px] px-3.5 rounded-2xl bg-white/85 backdrop-blur-md shadow-sm border border-slate-200/80 text-slate-800 font-heading font-bold text-xs sm:text-sm flex items-center tabular-nums whitespace-nowrap">
            {statusText}
          </span>
        )}

        {onToggleSound && (
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Turn sound on'}
            title={soundEnabled ? 'Sound On' : 'Sound Muted'}
            className={`min-h-[44px] min-w-[44px] rounded-2xl backdrop-blur-md shadow-md border flex items-center justify-center cursor-pointer transition-colors ${
              soundEnabled
                ? 'bg-white/90 hover:bg-white text-amber-800 border-amber-200'
                : 'bg-slate-100/90 hover:bg-slate-200 text-slate-400 border-slate-300'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );

  if (overlayBar) {
    return (
      <div className={`fixed inset-0 z-40 h-[100dvh] w-screen overflow-hidden ${backgroundClass}`}>
        {bar}
        <div className="w-full h-full flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-40 h-[100dvh] w-screen overflow-hidden flex flex-col ${backgroundClass} pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]`}
    >
      {bar}
      <div className="flex-1 min-h-0 flex flex-col overflow-y-auto">
        {children}
      </div>
    </div>
  );
};
