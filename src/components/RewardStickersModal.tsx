import React, { useEffect } from 'react';
import { REWARD_STICKERS } from '../games/letties/wordData';
import { X, Trophy } from 'lucide-react';

interface RewardStickersModalProps {
  isOpen: boolean;
  onClose: () => void;
  earnedStickers: string[];
}

export const RewardStickersModal: React.FC<RewardStickersModalProps> = ({
  isOpen,
  onClose,
  earnedStickers
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unlockedCount = earnedStickers.filter(id =>
    REWARD_STICKERS.some(s => s.id === id)
  ).length;
  const totalCount = REWARD_STICKERS.length;
  const progressPercent = totalCount > 0 ? Math.min(100, Math.round((unlockedCount / totalCount) * 100)) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sticker-book-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full max-h-[85dvh] flex flex-col p-5 sm:p-6 shadow-2xl border-2 border-amber-300 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Sticker Book"
          className="absolute top-3.5 right-3.5 min-h-[44px] min-w-[44px] flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Fixed Header & Progress Bar */}
        <div className="text-center pr-10 pl-10 mb-4 shrink-0">
          <div className="inline-flex p-2.5 bg-amber-100 text-amber-600 rounded-2xl mb-2">
            <Trophy className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <h2 id="sticker-book-title" className="text-2xl sm:text-3xl font-heading font-bold text-slate-800">
            My Sticker Book
          </h2>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 tabular-nums">
            Collected {unlockedCount} of {totalCount} stickers ({progressPercent}%)
          </p>

          <div
            className="w-full h-3 bg-amber-100 rounded-full overflow-hidden mt-3 border border-amber-200"
            role="progressbar"
            aria-valuenow={unlockedCount}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-label="Stickers collected progress"
          >
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Scrollable Stickers Grid */}
        <div className="overflow-y-auto flex-1 min-h-0 pr-1 -mr-1 pb-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
            {REWARD_STICKERS.map(sticker => {
              const isUnlocked = earnedStickers.includes(sticker.id);
              return (
                <div
                  key={sticker.id}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-colors ${
                    isUnlocked
                      ? `${sticker.bgColor} shadow-sm`
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <span className="text-3xl sm:text-4xl mb-1.5" aria-hidden="true">
                    {isUnlocked ? sticker.emoji : '🔒'}
                  </span>
                  <span className={`text-xs font-bold text-center leading-tight ${isUnlocked ? 'text-slate-800' : 'text-slate-400'}`}>
                    {sticker.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fixed Footer CTA */}
        <div className="pt-4 mt-2 border-t border-amber-100 text-center shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full sm:w-auto px-8 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold shadow-sm transition-transform active:scale-[0.98] border-b-4 border-amber-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Back to Play
          </button>
        </div>
      </div>
    </div>
  );
};
