import React, { useState, useEffect } from 'react';
import { GameId, UserStats } from './types/game';
import { Navbar } from './components/Navbar';
import { GameHub } from './components/GameHub';
import { RewardStickersModal } from './components/RewardStickersModal';
import { LettiesGame } from './games/letties/LettiesGame';
import { AnimalWordHuntGame } from './games/animal-word-hunt/AnimalWordHuntGame';
import { AnimalMemoryGame } from './games/animal-memory/AnimalMemoryGame';
import { FeedHungryMonsterGame } from './games/hungry-monster/FeedHungryMonsterGame';
import { BubblePopGame } from './games/bubble-pop/BubblePopGame';
import { stopSpeech } from './utils/speech';

export default function App() {
  const [activeGameId, setActiveGameId] = useState<GameId | 'hub'>('hub');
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

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (activeGameId === 'hub') {
      stopSpeech();
    }
  }, [activeGameId]);

  const handleUpdateStats = (newStats: Partial<UserStats>) => {
    setStats(prev => ({ ...prev, ...newStats }));
  };

  const toggleSound = () => {
    setStats(prev => {
      const nextSound = !prev.soundEnabled;
      if (!nextSound) {
        stopSpeech();
      }
      return { ...prev, soundEnabled: nextSound };
    });
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 flex flex-col font-['Quicksand',sans-serif]">
      {/* Navbar */}
      <Navbar
        soundEnabled={stats.soundEnabled}
        onToggleSound={toggleSound}
        onOpenStickers={() => setIsStickersModalOpen(true)}
        stickerCount={stats.earnedStickers.length}
        onSelectLetties={() => setActiveGameId('letties')}
        onSelectBubblePop={() => setActiveGameId('bubble-pop')}
        onSelectMemory={() => setActiveGameId('animal-memory')}
        onSelectHub={() => setActiveGameId('hub')}
      />

      {/* Main Content View */}
      <main className="flex-1 py-6">
        {activeGameId === 'hub' && (
          <GameHub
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

        {activeGameId === 'bubble-pop' && (
          <BubblePopGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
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

        {activeGameId === 'animal-memory' && (
          <AnimalMemoryGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onBackToHub={() => setActiveGameId('hub')}
            onOpenStickers={() => setIsStickersModalOpen(true)}
          />
        )}

        {activeGameId === 'hungry-monster' && (
          <FeedHungryMonsterGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
            onOpenStickers={() => setIsStickersModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-slate-400 border-t border-amber-200 mt-auto bg-white/50">
        TinyTots Arcade & Letties · Designed for 5-Year-Old Kids with 💖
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
