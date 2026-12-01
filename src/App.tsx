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
import { ShapeTrainGame } from './games/shape-train/ShapeTrainGame';
import { GuessMyAnimalGame } from './games/guess-my-animal/GuessMyAnimalGame';
import { BunnyMazeGame } from './games/bunny-maze/BunnyMazeGame';
import { StorybookGame } from './games/storybook/StorybookGame';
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
        onSelectShapeTrain={() => setActiveGameId('shape-train')}
        onSelectMemory={() => setActiveGameId('animal-memory')}
        onSelectGuessMyAnimal={() => setActiveGameId('guess-my-animal')}
        onSelectBunnyMaze={() => setActiveGameId('bunny-maze')}
        onSelectStorybook={() => setActiveGameId('storybook')}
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
            stickerCount={stats.earnedStickers.length}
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

        {activeGameId === 'shape-train' && (
          <ShapeTrainGame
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

        {activeGameId === 'guess-my-animal' && (
          <GuessMyAnimalGame
            stats={stats}
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
          />
        )}

        {activeGameId === 'bunny-maze' && (
          <BunnyMazeGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
          />
        )}

        {activeGameId === 'storybook' && (
          <StorybookGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
            onOpenStickers={() => setIsStickersModalOpen(true)}
          />
        )}
      </main>

      {/* Modern Child-Safe Multi-Game Footer */}
      <footer className="border-t border-amber-200 mt-auto bg-white/70 backdrop-blur-sm py-8 px-6 text-slate-600">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Kid-Safe Tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🧸</span>
              <span className="font-heading font-bold text-lg text-amber-950">TinyTots Arcade</span>
            </div>
            <span className="hidden sm:inline text-slate-300">|</span>
            <p className="text-xs text-slate-500 font-medium">
              9 Delightful Learning Games & Stories for Kids Ages 4–7
            </p>
          </div>

          {/* Quick Sitemap Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-xs font-bold text-slate-600">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('hub');
              }}
              className="hover:text-amber-700 transition-colors cursor-pointer"
            >
              Games Hub
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('letties');
              }}
              className="hover:text-amber-700 transition-colors cursor-pointer"
            >
              Letties
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('bubble-pop');
              }}
              className="hover:text-cyan-700 transition-colors cursor-pointer"
            >
              Bubble Pop
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('shape-train');
              }}
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Shape Train
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('hungry-monster');
              }}
              className="hover:text-teal-700 transition-colors cursor-pointer"
            >
              Hungry Monster
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('animal-memory');
              }}
              className="hover:text-purple-700 transition-colors cursor-pointer"
            >
              Memory Match
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('animal-word-hunt');
              }}
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Word Hunt
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('guess-my-animal');
              }}
              className="hover:text-orange-700 transition-colors cursor-pointer"
            >
              Guess My Animal
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('bunny-maze');
              }}
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Bunny Maze
            </button>
            <span>·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                setActiveGameId('storybook');
              }}
              className="hover:text-indigo-700 transition-colors cursor-pointer"
            >
              Storybook
            </button>
            <span>·</span>
            <button
              onClick={() => setIsStickersModalOpen(true)}
              className="hover:text-amber-700 transition-colors cursor-pointer"
            >
              Stickers
            </button>
            <span>·</span>
            <button
              onClick={() => {
                if (activeGameId !== 'hub') {
                  setActiveGameId('hub');
                  setTimeout(() => {
                    document.getElementById('parents')?.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                } else {
                  document.getElementById('parents')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hover:text-amber-700 transition-colors cursor-pointer"
            >
              Parents Guide
            </button>
          </div>
        </div>

        {/* Safety & Copyright Row */}
        <div className="max-w-6xl mx-auto mt-6 pt-5 border-t border-amber-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 text-center sm:text-left">
          <p>
            Made with 💖 for curious little minds · 100% ad-free, no tracking, pure play & learning.
          </p>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px] border border-emerald-300">
              🛡️ Kid-Safe Verified
            </span>
            <span>All progress saved locally</span>
          </div>
        </div>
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
