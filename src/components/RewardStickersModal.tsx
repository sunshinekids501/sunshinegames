import React from 'react';
import { REWARD_STICKERS } from '../games/word-quartiles/wordData';
import { X, Trophy, Sparkles } from 'lucide-react';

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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border-4 border-amber-300 relative animate-bounce-gentle">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex p-3 bg-amber-100 text-amber-600 rounded-2xl mb-2">
            <Trophy className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-slate-800">My Sticker Book</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">
            Collected {earnedStickers.length} of {REWARD_STICKERS.length} stickers! Keep playing to unlock them all!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {REWARD_STICKERS.map(sticker => {
            const isUnlocked = earnedStickers.includes(sticker.id);
            return (
              <div
                key={sticker.id}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                  isUnlocked
                    ? `${sticker.bgColor} shadow-md scale-105`
                    : 'bg-slate-100 border-slate-200 opacity-50'
                }`}
              >
                <span className="text-4xl mb-2">{isUnlocked ? sticker.emoji : '🔒'}</span>
                <span className={`text-xs font-bold text-center ${isUnlocked ? 'text-slate-800' : 'text-slate-400'}`}>
                  {sticker.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-heading font-bold shadow-lg transition-transform hover:scale-105 border-b-4 border-amber-700 cursor-pointer"
          >
            Back to Play! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};
