import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStickers: () => void;
  stickerCount: number;
  onSelectHub: () => void;
  onNavigateSection: (sectionId: 'games' | 'parents') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenStickers,
  stickerCount,
  onSelectHub,
  onNavigateSection
}) => {
  const handleHubClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    onSelectHub();
  };

  return (
    <header className="min-h-14 sm:min-h-16 pt-[env(safe-area-inset-top)] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 flex items-center justify-between gap-4 sm:gap-8 bg-white/90 backdrop-blur-md border-b border-amber-200 sticky top-0 z-50">
      {/* Zone 1: Single-line Brand Wordmark */}
      <a
        href="/"
        onClick={handleHubClick}
        className="flex items-center gap-2 text-base sm:text-xl font-heading font-bold tracking-tight text-amber-950 whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg"
      >
        <span aria-hidden="true" className="text-2xl sm:text-3xl leading-none">🧸</span>
        <span>TinyTots Arcade</span>
      </a>

      {/* Zone 2: Concise single-line desktop links */}
      <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-600">
        <a
          href="#games"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('games');
          }}
          className="hover:text-amber-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
        >
          Games
        </a>
        <a
          href="#stickers"
          onClick={(e) => {
            e.preventDefault();
            onOpenStickers();
          }}
          className="hover:text-amber-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
        >
          Stickers
        </a>
        <a
          href="#parents"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('parents');
          }}
          className="hover:text-amber-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
        >
          For Parents
        </a>
      </nav>

      {/* Zone 3: Sound toggle + compact Stickers button */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleSound}
          className="min-h-[44px] min-w-[44px] bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          title={soundEnabled ? 'Sound On' : 'Sound Muted'}
          aria-label={soundEnabled ? 'Mute sound' : 'Turn sound on'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
        </button>

        <button
          type="button"
          onClick={onOpenStickers}
          aria-label={`Open Sticker Book (${stickerCount} ${stickerCount === 1 ? 'sticker' : 'stickers'})`}
          className="min-h-[44px] flex items-center gap-1.5 px-3 sm:px-4 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white rounded-2xl shadow-sm transition-transform active:scale-[0.98] font-heading font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-1"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Stickers</span>
          <span className="tabular-nums">{stickerCount}</span>
        </button>
      </div>
    </header>
  );
};
