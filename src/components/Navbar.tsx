import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStickers: () => void;
  stickerCount: number;
  onSelectLetties?: () => void;
  onSelectBubblePop?: () => void;
  onSelectShapeTrain?: () => void;
  onSelectMemory?: () => void;
  onSelectGuessMyAnimal?: () => void;
  onSelectBunnyMaze?: () => void;
  onSelectStorybook?: () => void;
  onSelectHub?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenStickers,
  stickerCount,
  onSelectLetties,
  onSelectBubblePop,
  onSelectShapeTrain,
  onSelectMemory,
  onSelectGuessMyAnimal,
  onSelectBunnyMaze,
  onSelectStorybook,
  onSelectHub
}) => {
  const handleHubClick = (e: React.MouseEvent) => {
    if (onSelectHub) {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      onSelectHub();
    }
  };

  return (
    <header className="flex items-center justify-between gap-8 px-6 py-4 bg-white/80 backdrop-blur-md border-b-2 border-amber-200 sticky top-0 z-50">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-3">
        <span className="text-3xl">🧸</span>
        <a
          href="/"
          onClick={handleHubClick}
          className="text-xl font-heading font-bold tracking-tight text-amber-900 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          TinyTots Arcade
        </a>
      </div>

      {/* Zone 2: 4-5 concise single-line text navigation links */}
      <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-slate-600">
        <a href="#games" onClick={handleHubClick} className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0">Games Hub</a>
        <a
          href="#letties"
          onClick={(e) => {
            if (onSelectLetties) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectLetties();
            }
          }}
          className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0 font-bold text-amber-700"
        >
          Letties
        </a>
        <a
          href="#bubble-pop"
          onClick={(e) => {
            if (onSelectBubblePop) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectBubblePop();
            }
          }}
          className="hover:text-cyan-600 transition-colors whitespace-nowrap shrink-0 font-bold text-cyan-700"
        >
          Bubble Pop
        </a>
        <a
          href="#train"
          onClick={(e) => {
            if (onSelectShapeTrain) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectShapeTrain();
            }
          }}
          className="hover:text-emerald-600 transition-colors whitespace-nowrap shrink-0 font-bold text-emerald-700"
        >
          Shape Train
        </a>
        <a
          href="#memory"
          onClick={(e) => {
            if (onSelectMemory) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectMemory();
            }
          }}
          className="hover:text-purple-600 transition-colors whitespace-nowrap shrink-0 font-bold text-purple-700"
        >
          Memory Match
        </a>
        <a
          href="#guess-my-animal"
          onClick={(e) => {
            if (onSelectGuessMyAnimal) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectGuessMyAnimal();
            }
          }}
          className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0 font-bold text-orange-700"
        >
          Guess Animal
        </a>
        <a
          href="#bunny-maze"
          onClick={(e) => {
            if (onSelectBunnyMaze) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectBunnyMaze();
            }
          }}
          className="hover:text-emerald-600 transition-colors whitespace-nowrap shrink-0 font-bold text-emerald-700"
        >
          Bunny Maze
        </a>
        <a
          href="#storybook"
          onClick={(e) => {
            if (onSelectStorybook) {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              onSelectStorybook();
            }
          }}
          className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 font-bold text-indigo-700"
        >
          Storybook
        </a>
        <a href="#stickers" onClick={(e) => { e.preventDefault(); onOpenStickers(); }} className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0">Sticker Book</a>
        <a
          href="#parents"
          onClick={(e) => {
            if (onSelectHub) {
              e.preventDefault();
              onSelectHub();
              setTimeout(() => {
                document.getElementById('parents')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }
          }}
          className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0"
        >
          For Parents
        </a>
      </nav>

      {/* Zone 3: 1 primary action + sound toggle */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={onToggleSound}
          className="p-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl transition-colors cursor-pointer flex items-center justify-center"
          title={soundEnabled ? "Sound Enabled" : "Sound Muted"}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
        </button>

        <button
          onClick={onOpenStickers}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white rounded-2xl shadow-md transition-transform hover:scale-105 font-heading font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-orange-600"
        >
          <Sparkles className="w-4 h-4" />
          <span>Stickers ({stickerCount})</span>
        </button>
      </div>
    </header>
  );
};
