import React from 'react';
import { GameDefinition } from '../types/game';
import { Play, Sparkles, Star, Lock, BookOpen } from 'lucide-react';

interface GameHubProps {
  onSelectGame: (gameId: string) => void;
  onOpenStickers: () => void;
  wordsCompleted: number;
  score: number;
}

const GAMES: GameDefinition[] = [
  {
    id: 'letties',
    title: 'Letties',
    description: 'Combine colorful tile parts to build simple 3-5 letter words with natural phonics audio and sticker rewards!',
    age: 'Ages 4-6',
    icon: '🧩',
    color: 'bg-amber-400 hover:bg-amber-500 border-amber-600',
    badge: 'Available Now',
    isAvailable: true
  },
  {
    id: 'animal-word-hunt',
    title: 'Animal Word Hunt',
    description: 'Touch and drag across letter grids to discover hidden animal names, reveal cute illustrations, and win stickers!',
    age: 'Ages 5-7',
    icon: '🦁',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    badge: 'New Game!',
    isAvailable: true
  },
  {
    id: 'hungry-monster',
    title: 'Feed the Hungry Monster',
    description: 'Tap or drag colorful fruits to feed the hungry monster while learning to count, add, and take away!',
    age: 'Ages 4-5',
    icon: '👾',
    color: 'bg-teal-400 hover:bg-teal-500 border-teal-600',
    badge: 'New Game!',
    isAvailable: true
  },
  {
    id: 'bubble-pop',
    title: 'Bubble Pop',
    description: 'Tap colorful floating bubbles to pop them! Enjoy delightful pops, shiny rainbow surprises, and 5 exciting stages.',
    age: 'Ages 4-5',
    icon: '🫧',
    color: 'bg-cyan-400 hover:bg-cyan-500 border-cyan-600',
    badge: 'New Game!',
    isAvailable: true
  },
  {
    id: 'animal-memory',
    title: 'Animal Friends Memory',
    description: 'Flip cards to match cute animal friends across Safari, Farm, Ocean, and Jungle with voice & fun facts!',
    age: 'Ages 4-6',
    icon: '🦁',
    color: 'bg-purple-400 hover:bg-purple-500 border-purple-600',
    badge: 'New Game!',
    isAvailable: true
  }
];

export const GameHub: React.FC<GameHubProps> = ({
  onSelectGame,
  onOpenStickers,
  wordsCompleted,
  score
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-3xl p-8 md:p-12 text-white shadow-xl mb-10 relative overflow-hidden border-4 border-amber-200">
        <div className="absolute right-6 -bottom-6 text-9xl opacity-20 select-none">
          🧸✨🎨
        </div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/30 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm mb-4 inline-block">
            🌟 Fun Learning Arcade for 5-Year-Olds
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight">
            Play, Learn & Grow with TinyTots!
          </h1>
          <p className="text-amber-50 text-lg mb-6 font-medium">
            Delightful games designed with simple words, phonics audio, and colorful rewards to keep your little ones happily engaged.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                onSelectGame('letties');
              }}
              className="px-8 py-4 bg-white text-amber-900 hover:bg-amber-50 rounded-2xl font-heading font-bold text-lg shadow-lg transition-transform hover:scale-105 border-b-4 border-amber-200 cursor-pointer flex items-center gap-3"
            >
              <Play className="w-6 h-6 fill-amber-900 text-amber-900" />
              <span>Play Letties Now!</span>
            </button>

            <button
              onClick={onOpenStickers}
              className="px-6 py-4 bg-amber-600/40 hover:bg-amber-600/60 text-white rounded-2xl font-heading font-bold text-lg backdrop-blur-md transition-all border-2 border-white/40 cursor-pointer flex items-center gap-3"
            >
              <Star className="w-6 h-6 fill-white text-white" />
              <span>Sticker Book ({wordsCompleted} Words)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-md border-2 border-amber-200 flex items-center gap-4">
          <div className="p-4 bg-amber-100 text-amber-600 rounded-2xl text-3xl">🧩</div>
          <div>
            <p className="text-sm font-bold text-slate-400">Words Mastered</p>
            <h3 className="text-2xl font-heading font-bold text-slate-800">{wordsCompleted} Words</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md border-2 border-amber-200 flex items-center gap-4">
          <div className="p-4 bg-yellow-100 text-yellow-600 rounded-2xl text-3xl">🏆</div>
          <div>
            <p className="text-sm font-bold text-slate-400">Total Score</p>
            <h3 className="text-2xl font-heading font-bold text-slate-800">{score} Points</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md border-2 border-amber-200 flex items-center gap-4">
          <div className="p-4 bg-emerald-100 text-emerald-600 rounded-2xl text-3xl">⭐</div>
          <div>
            <p className="text-sm font-bold text-slate-400">Learning Goal</p>
            <h3 className="text-2xl font-heading font-bold text-slate-800">Phonics & Spells</h3>
          </div>
        </div>
      </div>

      {/* Game Grid */}
      <div className="mb-12" id="games">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-800">
            🎮 Arcade Games Collection
          </h2>
          <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
            Modular Architecture
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GAMES.map(game => (
            <div
              key={game.id}
              className={`bg-white rounded-3xl p-6 shadow-md border-2 border-amber-200 flex flex-col justify-between transition-all relative overflow-hidden ${
                game.isAvailable ? 'hover:shadow-xl hover:-translate-y-1' : 'opacity-80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-5xl">{game.icon}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    game.isAvailable ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    {game.badge}
                  </span>
                </div>

                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">{game.age}</span>
                <h3 className="text-xl font-heading font-bold text-slate-800 mt-1 mb-2">{game.title}</h3>
                <p className="text-slate-600 text-sm mb-6">{game.description}</p>
              </div>

              <div>
                {game.isAvailable ? (
                  <button
                    onClick={() => {
                      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                      onSelectGame(game.id);
                    }}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border-b-4 border-amber-700"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    <span>Play Game</span>
                  </button>
                ) : (
                  <div className="w-full py-3 bg-slate-100 text-slate-400 rounded-2xl font-heading font-bold flex items-center justify-center gap-2 border-2 border-slate-200 cursor-not-allowed">
                    <Lock className="w-4 h-4" />
                    <span>Coming Soon</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* For Parents Section */}
      <div className="bg-white rounded-3xl p-8 shadow-md border-2 border-amber-200" id="parents">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">👨‍👩‍👧</span>
            <h2 className="text-2xl font-heading font-bold text-slate-800">For Parents & Educators</h2>
          </div>
          <p className="text-slate-600 mb-4 leading-relaxed">
            TinyTots Arcade is designed specifically for 5-year-old children to build early reading confidence. <strong>Letties</strong> breaks down 3-5 letter words (animals, foods, nature) into phonics tile chunks. When tapped, built-in natural speech synthesis reads the phonics and words aloud to reinforce letter-sound recognition.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-bold text-amber-800 bg-amber-50 p-4 rounded-2xl border border-amber-200">
            <span>✨ 3-5 Letter Words</span>
            <span>·</span>
            <span>🔊 Phonics Speech Audio</span>
            <span>·</span>
            <span>🏆 Reward Sticker Collection</span>
            <span>·</span>
            <span>🧩 Modular Game Folders</span>
          </div>
        </div>
      </div>
    </div>
  );
};
