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
import { AnimalDetectiveGame } from './games/animal-detective/AnimalDetectiveGame';
import { WhatsMissingGame } from './games/whats-missing/WhatsMissingGame';
import { BuildABridgeGame } from './games/build-a-bridge/BuildABridgeGame';
import { StorybookGame } from './games/storybook/StorybookGame';
import { stopSpeech } from './utils/speech';
import { recordGameProgress } from './utils/gameProgress';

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
    if (
      activeGameId !== 'hub' &&
      ((newStats.score !== undefined && newStats.score > stats.score) ||
        (newStats.wordsCompleted !== undefined && newStats.wordsCompleted > stats.wordsCompleted))
    ) {
      const normalizedGameId: GameId = activeGameId === 'word-quartiles' ? 'letties' : activeGameId;
      recordGameProgress(normalizedGameId, 1);
    }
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

  const navigateToSection = (sectionId: 'games' | 'parents') => {
    if (activeGameId !== 'hub') {
      setActiveGameId('hub');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-dvh bg-amber-50 text-slate-800 flex flex-col font-['Quicksand',sans-serif]">
      {/* Hub-only Navbar so active games maximize mobile viewport space */}
      {activeGameId === 'hub' && (
        <Navbar
          soundEnabled={stats.soundEnabled}
          onToggleSound={toggleSound}
          onOpenStickers={() => setIsStickersModalOpen(true)}
          stickerCount={stats.earnedStickers.length}
          onSelectHub={() => setActiveGameId('hub')}
          onNavigateSection={navigateToSection}
        />
      )}

      {/* Main Content View */}
      <main
        className={
          activeGameId === 'hub'
            ? 'flex-1 py-3 sm:py-6 px-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]'
            : 'flex-1 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] sm:pt-4'
        }
      >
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
            onToggleSound={toggleSound}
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
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
            onOpenStickers={() => setIsStickersModalOpen(true)}
          />
        )}

        {activeGameId === 'animal-memory' && (
          <AnimalMemoryGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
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

        {activeGameId === 'animal-detective' && (
          <AnimalDetectiveGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
          />
        )}

        {activeGameId === 'whats-missing' && (
          <WhatsMissingGame
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onToggleSound={toggleSound}
            onBackToHub={() => setActiveGameId('hub')}
          />
        )}

        {activeGameId === 'build-a-bridge' && (
          <BuildABridgeGame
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

      {/* Hub-only streamlined footer so active games maximize mobile viewport space */}
      {activeGameId === 'hub' && (
        <footer className="border-t border-amber-200 mt-auto bg-white/70 backdrop-blur-sm pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 text-slate-600">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-center sm:text-left">
              <span aria-hidden="true" className="text-2xl leading-none">🧸</span>
              <div>
                <span className="font-heading font-bold text-base text-amber-950 block leading-tight">
                  TinyTots Arcade
                </span>
                <span className="text-xs text-slate-500">
                  Learning games &amp; stories for ages 4–7
                </span>
              </div>
            </div>

            <div className="flex items-center gap-5 text-xs font-bold text-slate-600">
              <button
                type="button"
                onClick={() => navigateToSection('games')}
                className="hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                Games
              </button>
              <button
                type="button"
                onClick={() => setIsStickersModalOpen(true)}
                className="hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                Stickers
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('parents')}
                className="hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                For Parents
              </button>
            </div>
          </div>

          <div className="max-w-6xl mx-auto mt-4 pt-4 border-t border-amber-200/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 text-center sm:text-left">
            <p>100% ad-free · No tracking · Kid-safe learning</p>
            <p>Progress saved locally on this device</p>
          </div>
        </footer>
      )}

      {/* Sticker Book Modal */}
      <RewardStickersModal
        isOpen={isStickersModalOpen}
        onClose={() => setIsStickersModalOpen(false)}
        earnedStickers={stats.earnedStickers}
      />
    </div>
  );
}
