import React from 'react';
import { GameDefinition } from '../types/game';
import { Play, Sparkles, Star, Lock, Dices, ArrowDown, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

interface GameHubProps {
  onSelectGame: (gameId: string) => void;
  onOpenStickers: () => void;
  wordsCompleted: number;
  score: number;
  stickerCount?: number;
}

const GAMES: GameDefinition[] = [
  {
    id: 'letties',
    title: 'Letties',
    description: 'Combine colorful tile parts to build simple 3-5 letter words with natural phonics audio and sticker rewards!',
    age: 'Ages 4-6',
    icon: '🧩',
    color: 'bg-amber-400 hover:bg-amber-500 border-amber-600',
    badge: 'Phonics & Reading',
    isAvailable: true
  },
  {
    id: 'bubble-pop',
    title: 'Bubble Pop',
    description: 'Tap and pop floating colourful bubbles! Enjoy delightful pops, shiny rainbow surprises, and 5 exciting stages.',
    age: 'Ages 4-5',
    icon: '🫧',
    color: 'bg-cyan-400 hover:bg-cyan-500 border-cyan-600',
    badge: 'Coordination & Fun',
    isAvailable: true
  },
  {
    id: 'hungry-monster',
    title: 'Feed the Hungry Monster',
    description: 'Tap or drag colorful fruits to feed the hungry monster while learning to count, add, and take away!',
    age: 'Ages 4-5',
    icon: '👾',
    color: 'bg-teal-400 hover:bg-teal-500 border-teal-600',
    badge: 'Counting & Math',
    isAvailable: true
  },
  {
    id: 'animal-memory',
    title: 'Animal Friends Memory',
    description: 'Flip cards to match cute animal friends across Safari, Farm, Ocean, and Jungle with voice & fun facts!',
    age: 'Ages 4-6',
    icon: '🦁',
    color: 'bg-purple-400 hover:bg-purple-500 border-purple-600',
    badge: 'Memory & Science',
    isAvailable: true
  },
  {
    id: 'animal-word-hunt',
    title: 'Animal Word Hunt',
    description: 'Touch and drag across letter grids to discover hidden animal names, reveal cute illustrations, and win stickers!',
    age: 'Ages 5-7',
    icon: '🔍',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    badge: 'Word Search',
    isAvailable: true
  }
];

export const GameHub: React.FC<GameHubProps> = ({
  onSelectGame,
  onOpenStickers,
  wordsCompleted,
  score,
  stickerCount = 1
}) => {
  const availableGames = GAMES.filter(g => g.isAvailable);

  const handleQuickPlay = () => {
    const randomGame = availableGames[Math.floor(Math.random() * availableGames.length)] || availableGames[0];
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    onSelectGame(randomGame.id);
  };

  const scrollToGames = () => {
    document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Opening Hero Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-3xl p-6 md:p-10 text-white shadow-xl mb-8 relative overflow-hidden border-4 border-amber-200">
        <div className="absolute right-4 -bottom-6 text-9xl opacity-20 select-none pointer-events-none hidden sm:block">
          🧸✨🎨
        </div>

        <div className="max-w-3xl relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-white/30 text-amber-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm inline-block">
              🌟 5-in-1 Learning Arcade for Kids Ages 4–7
            </span>
            <span className="bg-amber-600/30 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm inline-block border border-white/30">
              🛡️ 100% Ad-Free & Offline Safe
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-heading font-bold mb-3 leading-tight drop-shadow-sm">
            Play, Learn & Grow in TinyTots Arcade!
          </h1>

          <p className="text-amber-50 text-base md:text-lg mb-6 font-medium leading-relaxed max-w-2xl">
            Five colorful learning games made for curious little minds — build phonics words, count yummy fruits, pop rainbow bubbles, find hidden animals, and match memory pairs!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <button
              onClick={handleQuickPlay}
              className="px-6 py-3.5 bg-white text-amber-950 hover:bg-amber-50 rounded-2xl font-heading font-bold text-base shadow-lg transition-transform hover:scale-105 active:scale-95 border-b-4 border-amber-300 cursor-pointer flex items-center gap-2.5"
            >
              <Dices className="w-5 h-5 text-amber-700" />
              <span>Quick Play Random Game</span>
            </button>

            <button
              onClick={scrollToGames}
              className="px-5 py-3.5 bg-amber-600/40 hover:bg-amber-600/60 text-white rounded-2xl font-heading font-bold text-base backdrop-blur-md transition-all border-2 border-white/40 cursor-pointer flex items-center gap-2"
            >
              <ArrowDown className="w-5 h-5 text-white" />
              <span>Browse 5 Games</span>
            </button>

            <button
              onClick={onOpenStickers}
              className="px-5 py-3.5 bg-yellow-400 hover:bg-yellow-300 text-amber-950 rounded-2xl font-heading font-bold text-base shadow-md transition-transform hover:scale-105 active:scale-95 border-b-4 border-yellow-600 cursor-pointer flex items-center gap-2"
            >
              <Star className="w-5 h-5 fill-amber-900 text-amber-900" />
              <span>Sticker Book ({stickerCount})</span>
            </button>
          </div>

          {/* 5-Game 1-Tap Quick Launcher Strip */}
          <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-amber-100 uppercase tracking-wider mr-1">
              Quick Launch:
            </span>
            {availableGames.map(game => (
              <button
                key={game.id}
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                  onSelectGame(game.id);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/35 text-white rounded-xl text-xs font-heading font-bold backdrop-blur-sm transition-all hover:scale-105 cursor-pointer border border-white/30"
              >
                <span>{game.icon}</span>
                <span>{game.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Upgraded Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-white p-5 rounded-3xl shadow-md border-2 border-amber-200 flex items-center gap-4">
          <div className="p-4 bg-cyan-100 text-cyan-600 rounded-2xl text-3xl">🎮</div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Arcade Games</p>
            <h3 className="text-2xl font-heading font-bold text-slate-800">5 Ready to Play</h3>
            <p className="text-xs text-slate-500">Phonics, Math, Bubbles & Memory</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-md border-2 border-amber-200 flex items-center gap-4">
          <div className="p-4 bg-yellow-100 text-yellow-600 rounded-2xl text-3xl">🏆</div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Score</p>
            <h3 className="text-2xl font-heading font-bold text-slate-800">{score} Points</h3>
            <p className="text-xs text-slate-500">Earned across all arcade games</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-md border-2 border-amber-200 flex items-center gap-4">
          <div className="p-4 bg-amber-100 text-amber-600 rounded-2xl text-3xl">⭐</div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rewards</p>
            <h3 className="text-2xl font-heading font-bold text-slate-800">{stickerCount} Stickers</h3>
            <p className="text-xs text-slate-500">{wordsCompleted} Words & milestones met</p>
          </div>
        </div>
      </div>

      {/* Game Grid Section */}
      <div className="mb-12" id="games">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-800 flex items-center gap-2">
              <span>🎮</span>
              <span>Arcade Games Collection</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose any game below to play immediately. No login or installation required.
            </p>
          </div>
          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1.5 rounded-full border border-amber-300">
            5 Interactive Games
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {GAMES.map(game => (
            <div
              key={game.id}
              className={`bg-white rounded-3xl p-5 shadow-md border-2 border-amber-200 flex flex-col justify-between transition-all relative overflow-hidden ${
                game.isAvailable ? 'hover:shadow-xl hover:-translate-y-1' : 'opacity-80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-4xl">{game.icon}</span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    game.isAvailable ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    {game.badge}
                  </span>
                </div>

                <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">{game.age}</span>
                <h3 className="text-lg font-heading font-bold text-slate-800 mt-1 mb-1.5">{game.title}</h3>
                <p className="text-slate-600 text-xs mb-4 leading-relaxed">{game.description}</p>
              </div>

              <div>
                {game.isAvailable ? (
                  <button
                    onClick={() => {
                      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                      onSelectGame(game.id);
                    }}
                    className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border-b-4 border-amber-700 active:scale-95 text-sm"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Play Game</span>
                  </button>
                ) : (
                  <div className="w-full py-2.5 bg-slate-100 text-slate-400 rounded-2xl font-heading font-bold flex items-center justify-center gap-2 border-2 border-slate-200 cursor-not-allowed text-sm">
                    <Lock className="w-4 h-4" />
                    <span>Coming Soon</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upgraded 5-Pillar Modern Parents & Educators Guide */}
      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-md border-2 border-amber-200" id="parents">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">👨‍👩‍👧</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-800">
              For Parents & Educators
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base mb-6 leading-relaxed">
            TinyTots Arcade is a distraction-free, ad-free learning suite designed specifically for children aged 4–7. Every game is built around positive reinforcement, natural speech narration, and zero failure pressure.
          </p>

          {/* 5-Pillar Educational Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {/* Pillar 1: Letties */}
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">🧩</span>
                  <h3 className="font-heading font-bold text-slate-800 text-sm">01. Phonics & Early Reading</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  <strong>Letties</strong> breaks 3–5 letter words into phonetic chunks with natural teacher speech, helping children associate letters with phonemes.
                </p>
              </div>
              <span className="text-[10px] font-bold text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-lg w-fit">
                Word Mastery & Syllables
              </span>
            </div>

            {/* Pillar 2: Bubble Pop */}
            <div className="bg-cyan-50 p-4 rounded-2xl border border-cyan-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">🫧</span>
                  <h3 className="font-heading font-bold text-slate-800 text-sm">02. Motor Skills & Reflexes</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  <strong>Bubble Pop</strong> trains visual tracking, finger dexterity, and rapid tap coordination across 5 progressive stages with sensory audio pops and rewards.
                </p>
              </div>
              <span className="text-[10px] font-bold text-cyan-800 bg-cyan-200/80 px-2 py-0.5 rounded-lg w-fit">
                Hand-Eye Coordination
              </span>
            </div>

            {/* Pillar 3: Hungry Monster */}
            <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">👾</span>
                  <h3 className="font-heading font-bold text-slate-800 text-sm">03. Number Sense & Math</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  <strong>Feed the Hungry Monster</strong> makes counting, addition, and takeaway subtraction concrete through colorful interactive fruits and animated reactions.
                </p>
              </div>
              <span className="text-[10px] font-bold text-teal-800 bg-teal-200/80 px-2 py-0.5 rounded-lg w-fit">
                Early Counting & Math
              </span>
            </div>

            {/* Pillar 4: Animal Memory */}
            <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">🦁</span>
                  <h3 className="font-heading font-bold text-slate-800 text-sm">04. Visual Memory & Focus</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  <strong>Animal Friends Memory</strong> strengthens spatial recall and concentration while introducing fascinating wildlife facts across Safari, Farm, Ocean, and Jungle.
                </p>
              </div>
              <span className="text-[10px] font-bold text-purple-800 bg-purple-200/80 px-2 py-0.5 rounded-lg w-fit">
                Working Memory & Science
              </span>
            </div>

            {/* Pillar 5: Word Hunt */}
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">🔍</span>
                  <h3 className="font-heading font-bold text-slate-800 text-sm">05. Vocabulary & Grid Scanning</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  <strong>Animal Word Hunt</strong> introduces gentle grid-scanning mechanics, helping emerging readers recognize left-to-right letter sequences and animal vocabulary.
                </p>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-200/80 px-2 py-0.5 rounded-lg w-fit">
                Pattern Recognition
              </span>
            </div>

            {/* Pillar 6: Kid-Safe & Private */}
            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">🛡️</span>
                  <h3 className="font-heading font-bold text-slate-800 text-sm">06. Safe & Private Sandbox</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Zero third-party ads, zero tracking, and zero in-app purchases. All game progress stays safely stored on your device in browser local storage.
                </p>
              </div>
              <span className="text-[10px] font-bold text-rose-800 bg-rose-200/80 px-2 py-0.5 rounded-lg w-fit">
                Safe Sandbox Promise
              </span>
            </div>
          </div>

          {/* Child-Safe Trust Badges */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-amber-900 bg-amber-100/70 p-4 rounded-2xl border border-amber-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>100% Ad-Free Learning</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Offline-Ready (No Cloud Account)</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Natural Phonics Speech</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Positive Reinforcement (No Penalties)</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
