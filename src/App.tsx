import React, { useState, useEffect } from 'react';
import { GameId, GameDefinition, UserStats } from './types/game';
import { pickRandomAvailableGame } from './games/catalog';
import { Navbar } from './components/Navbar';
import { GameHub } from './components/GameHub';
import { RewardStickersModal } from './components/RewardStickersModal';
import { LettiesGame } from './games/letties/LettiesGame';
import { AnimalWordHuntGame } from './games/animal-word-hunt/AnimalWordHuntGame';

export default function App() {
  const [activeGameId, setActiveGameId] = useState<GameId | 'hub'>('hub');
  const [featuredGame] = useState<GameDefinition>(() => pickRandomAvailableGame());
  const [isStickersModalOpen, setIsStickersModalOpen] = useState<boolean>(false);
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('tinytots_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      score: 0,
      wordsCompleted: 0,
      earnedStickers: ['st_cat'], // Starter sticker
      soundEnabled: true
    };
  });

  useEffect(() => {
    localStorage.setItem('tinytots_stats', JSON.stringify(stats));
  }, [stats]);

  // Always reset scroll to top when opening or switching games
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeGameId]);

  const handleUpdateStats = (newStats: Partial<UserStats>) => {
    setStats(prev => ({ ...prev, ...newStats }));
  };

  const toggleSound = () => {
    setStats(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 flex flex-col font-['Quicksand',sans-serif] w-full max-w-full overflow-x-hidden">
      {/* Navbar */}
      <Navbar
        soundEnabled={stats.soundEnabled}
        onToggleSound={toggleSound}
        onOpenStickers={() => setIsStickersModalOpen(true)}
        stickerCount={stats.earnedStickers.length}
        featuredGame={featuredGame}
        onSelectFeaturedGame={() => setActiveGameId(featuredGame.id)}
        onGoHub={() => setActiveGameId('hub')}
      />

      {/* Main Content View */}
      <main className="flex-1 py-6">
        {activeGameId === 'hub' && (
          <GameHub
            featuredGame={featuredGame}
            onSelectGame={(id) => setActiveGameId(id as GameId)}
            onOpenStickers={() => setIsStickersModalOpen(true)}
            wordsCompleted={stats.wordsCompleted}
            score={stats.score}
          />
        )}

        {(activeGameId === 'letties' || activeGameId === 'word-quartiles') && (
          <LettiesGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onBackToHub={() => setActiveGameId('hub')}
            onOpenStickers={() => setIsStickersModalOpen(true)}
          />
        )}

        {activeGameId === 'animal-word-hunt' && (
          <AnimalWordHuntGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onBackToHub={() => setActiveGameId('hub')}
            onOpenStickers={() => setIsStickersModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-slate-400 border-t border-amber-200 mt-auto bg-white/50">
        TinyTots Arcade · Designed for Young Kids with 💖
      </footer>

      {/* Sticker Book Modal */}
      <RewardStickersModal
        isOpen={isStickersModalOpen}
        onClose={() => setIsStickersModalOpen(false)}
        earnedStickers={stats.earnedStickers}
      />
    </div>
  );
}
