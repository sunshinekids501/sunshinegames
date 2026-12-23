import React, { useState } from 'react';
import { GAME_CATEGORIES, GAMES, pickRandomAvailableGame } from '../games/catalog';
import { getGameCardProgress } from '../utils/gameProgress';
import { ArrowDown, ArrowRight, ChevronDown, Dices, Sparkles, Star, Trophy } from 'lucide-react';

interface GameHubProps {
  onSelectGame: (gameId: string) => void;
  onOpenStickers: () => void;
  wordsCompleted: number;
  score: number;
  stickerCount?: number;
}

export const GameHub: React.FC<GameHubProps> = ({
  onSelectGame,
  onOpenStickers,
  wordsCompleted,
  score,
  stickerCount = 1
}) => {
  const [isParentsExpanded, setIsParentsExpanded] = useState<boolean>(false);
  const availableGames = GAMES.filter(g => g.isAvailable);
  const stickerLabel = stickerCount === 1 ? 'Sticker' : 'Stickers';

  const handleLaunchGame = (gameId: string) => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    onSelectGame(gameId);
  };

  const handleQuickPlay = () => {
    const randomGame = pickRandomAvailableGame();
    handleLaunchGame(randomGame.id);
  };

  const scrollToGames = () => {
    document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 pb-8">
      {/* Compact Hero Banner — keeps first game row visible on mobile */}
      <section className="rounded-3xl bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 p-5 sm:p-8 text-white shadow-md mb-3 sm:mb-5 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-2 -bottom-6 text-8xl sm:text-9xl opacity-15 select-none pointer-events-none hidden sm:block"
        >
          🧸
        </div>

        <div className="max-w-2xl relative z-10">
          <p className="text-xs font-bold text-amber-50/95 tracking-wide mb-1.5">
            Ages 4–7 · 100% ad-free · Offline safe
          </p>

          <h1 className="text-2xl sm:text-4xl font-heading font-bold leading-tight [text-wrap:balance] drop-shadow-sm">
            Play, learn &amp; grow.
          </h1>

          <p className="text-amber-50 text-sm sm:text-base mt-1.5 mb-4 sm:mb-5 font-medium">
            {availableGames.length} colorful learning games and read-along stories.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={handleQuickPlay}
              className="min-h-[44px] px-5 bg-white text-amber-950 hover:bg-amber-50 rounded-2xl font-heading font-bold text-sm sm:text-base shadow-sm transition-transform active:scale-[0.98] border-b-2 border-amber-300 cursor-pointer flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-orange-400"
            >
              <Dices className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0" />
              <span>Pick a Random Game</span>
            </button>

            <button
              type="button"
              onClick={scrollToGames}
              className="min-h-[44px] px-2 text-white/95 hover:text-white font-heading font-bold text-sm underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
            >
              <span>Browse games</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* Compact Single-Line Summary Strip */}
      <div
        aria-label="Progress summary"
        className="bg-white rounded-2xl border border-amber-200 px-3 sm:px-6 py-2.5 sm:py-3 mb-5 sm:mb-8 flex items-center justify-between gap-2 text-xs sm:text-sm"
      >
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <Trophy className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
          <span className="font-heading font-bold text-slate-800 tabular-nums whitespace-nowrap">
            {score}
          </span>
          <span className="text-slate-500 font-medium truncate">
            {score === 1 ? 'pt' : 'pts'}
          </span>
        </div>

        <span aria-hidden="true" className="text-amber-200 font-bold select-none">·</span>

        <button
          type="button"
          onClick={onOpenStickers}
          className="flex items-center gap-1.5 sm:gap-2 min-w-0 hover:text-amber-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg px-1 py-0.5"
        >
          <Sparkles className="w-4 h-4 text-orange-500 shrink-0" aria-hidden="true" />
          <span className="font-heading font-bold text-slate-800 tabular-nums whitespace-nowrap">
            {stickerCount} {stickerLabel}
          </span>
        </button>

        <span aria-hidden="true" className="text-amber-200 font-bold select-none">·</span>

        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <Star className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
          <span className="font-heading font-bold text-slate-800 tabular-nums whitespace-nowrap">
            {wordsCompleted}
          </span>
          <span className="text-slate-500 font-medium truncate">
            done
          </span>
        </div>
      </div>

      {/* Grouped Game Sections */}
      <div id="games" className="scroll-mt-20 space-y-7 sm:space-y-10 mb-10 sm:mb-12">
        {GAME_CATEGORIES.map((category) => {
          const categoryGames = GAMES.filter(g => g.category === category.id && g.isAvailable);

          return (
            <section key={category.id} aria-labelledby={`cat-${category.id}`}>
              <div className="mb-3 sm:mb-4 px-0.5">
                <h2
                  id={`cat-${category.id}`}
                  className="text-lg sm:text-2xl font-heading font-bold text-slate-800 leading-tight"
                >
                  {category.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                {categoryGames.map((game) => {
                  const progress = getGameCardProgress(game.id);

                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => handleLaunchGame(game.id)}
                      className={`group text-left bg-white rounded-2xl sm:rounded-3xl overflow-hidden border ${game.borderClass} shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2`}
                    >
                      {/* Visual Band / Thumbnail Slot (uniform height across all cards) */}
                      <div
                        className={`h-24 sm:h-32 w-full ${game.bandClass} flex items-center justify-center relative overflow-hidden shrink-0`}
                      >
                        {game.thumbnailSrc ? (
                          <>
                            <span
                              aria-hidden="true"
                              className="text-5xl sm:text-6xl select-none"
                            >
                              {game.icon}
                            </span>
                            <img
                              src={game.thumbnailSrc}
                              alt={`${game.title} cover illustration`}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </>
                        ) : (
                          <>
                            <div
                              aria-hidden="true"
                              className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/25 pointer-events-none"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute -left-5 -bottom-5 w-16 h-16 rounded-full bg-white/20 pointer-events-none"
                            />
                            <span
                              aria-hidden="true"
                              className="text-5xl sm:text-6xl drop-shadow-sm select-none transition-transform duration-150 group-hover:scale-110"
                            >
                              {game.icon}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Card Details */}
                      <div className="p-3 sm:p-4 flex-1 flex flex-col">
                        <p className={`text-[11px] font-bold ${game.accentTextClass} leading-tight`}>
                          <span>{game.age}</span>
                          <span className="hidden sm:inline" aria-hidden="true"> · </span>
                          <span className="hidden sm:inline">{game.badge}</span>
                        </p>

                        <h3 className="font-heading font-bold text-slate-800 text-sm sm:text-lg leading-snug mt-0.5">
                          {game.title}
                        </h3>

                        <p className="hidden sm:block text-xs text-slate-600 leading-relaxed mt-1.5">
                          {game.description}
                        </p>

                        {/* Compact Progress Bar & Stars */}
                        <div className="mt-auto pt-2.5 sm:pt-3">
                          <div className="flex items-center justify-between gap-1.5 mb-1">
                            <div
                              className="flex items-center gap-0.5"
                              aria-label={`${progress.stars} of 3 stars`}
                            >
                              {[1, 2, 3].map((starIndex) => (
                                <Star
                                  key={starIndex}
                                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                                    starIndex <= progress.stars
                                      ? 'fill-amber-400 text-amber-500'
                                      : 'fill-slate-100 text-slate-300'
                                  }`}
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                            <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 tabular-nums truncate">
                              {progress.label}
                            </span>
                          </div>

                          <div
                            className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
                            role="progressbar"
                            aria-valuenow={progress.percent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${game.title} progress`}
                          >
                            <div
                              className="h-full bg-amber-400 rounded-full transition-all duration-300"
                              style={{ width: `${progress.percent}%` }}
                            />
                          </div>

                          <div
                            className={`mt-2 flex items-center gap-1 text-xs font-heading font-bold ${game.accentTextClass}`}
                          >
                            <span>{progress.completed > 0 ? 'Continue' : 'Play'}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Collapsible Parents & Educators Guide */}
      <section
        id="parents"
        aria-labelledby="parents-heading"
        className="scroll-mt-20 bg-white rounded-3xl p-5 sm:p-8 border border-amber-200 shadow-sm"
      >
        <h2
          id="parents-heading"
          className="text-xl sm:text-2xl font-heading font-bold text-slate-800"
        >
          For Parents &amp; Educators
        </h2>

        <p className="text-slate-600 text-sm leading-relaxed mt-1.5 max-w-2xl">
          Designed for children ages 4–7 around positive encouragement, spoken audio cues, and zero failure pressure.
        </p>

        <p className="text-xs font-bold text-emerald-800 mt-3">
          100% ad-free · Offline-ready · Natural speech · No penalties
        </p>

        <button
          type="button"
          onClick={() => setIsParentsExpanded(prev => !prev)}
          aria-expanded={isParentsExpanded}
          className="mt-4 min-h-[44px] px-4 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-2xl border border-amber-200 font-heading font-bold text-sm transition-colors cursor-pointer inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <span>{isParentsExpanded ? 'Hide skill guide' : 'See skill guide by game'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isParentsExpanded ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {isParentsExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 mt-5 border-t border-amber-100">
            {GAME_CATEGORIES.map((category) => {
              const categoryGames = GAMES.filter(g => g.category === category.id);

              return (
                <div key={category.id}>
                  <h3 className="font-heading font-bold text-slate-800 text-sm mb-3">
                    {category.title}
                  </h3>
                  <ul className="space-y-3">
                    {categoryGames.map((game) => (
                      <li key={game.id} className="text-xs leading-relaxed text-slate-600">
                        <span className="font-bold text-slate-800">{game.title}</span>
                        <span className="text-slate-400"> · {game.age}</span>
                        <p className="mt-0.5">{game.parentSummary}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
