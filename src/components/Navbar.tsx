import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStickers: () => void;
  stickerCount: number;
  onSelectLetties?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenStickers,
  stickerCount,
  onSelectLetties
}) => {
  return (
    <header className="flex items-center justify-between gap-8 px-6 py-4 bg-white/80 backdrop-blur-md border-b-2 border-amber-200 sticky top-0 z-50">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-3">
        <span className="text-3xl">🧸</span>
        <a href="/" className="text-xl font-heading font-bold tracking-tight text-amber-900 whitespace-nowrap shrink-0">
          TinyTots Arcade
        </a>
      </div>

      {/* Zone 2: 4-5 concise single-line text navigation links */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
        <a href="#games" className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0">Games Hub</a>
        <a
          href="#letties"
          onClick={(e) => {
            if (onSelectLetties) {
              e.preventDefault();
              onSelectLetties();
            }
          }}
          className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0 font-bold text-amber-700"
        >
          Letties
        </a>
        <a href="#stickers" onClick={(e) => { e.preventDefault(); onOpenStickers(); }} className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0">Sticker Book</a>
        <a href="#parents" className="hover:text-amber-600 transition-colors whitespace-nowrap shrink-0">For Parents</a>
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
