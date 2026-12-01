import React, { useState } from 'react';
import { X, Upload, FolderGit2, CheckCircle2, Music, Image as ImageIcon, Sparkles } from 'lucide-react';
import { STORYBOOK_SCENES } from './storyData';

interface StoryMediaHelperModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyCustomImages: (imagesMap: Record<number, string>) => void;
  onApplyCustomAudio: (audioBlobUrl: string) => void;
  hasCustomImages: boolean;
  hasCustomAudio: boolean;
  onResetToDefaults: () => void;
}

export const StoryMediaHelperModal: React.FC<StoryMediaHelperModalProps> = ({
  isOpen,
  onClose,
  onApplyCustomImages,
  onApplyCustomAudio,
  hasCustomImages,
  hasCustomAudio,
  onResetToDefaults
}) => {
  const [activeTab, setActiveTab] = useState<'instructions' | 'preview-upload'>('instructions');

  if (!isOpen) return null;

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onApplyCustomAudio(url);
    }
  };

  const handleImagesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newMap: Record<number, string> = {};
      Array.from(files).forEach((file) => {
        // Look for digit in filename or assign sequentially
        const match = file.name.match(/(\d+)/);
        const index = match ? parseInt(match[1], 10) : 0;
        if (index >= 1 && index <= 8) {
          newMap[index] = URL.createObjectURL(file);
        }
      });
      // Fallback: if not named page-1..8, assign in order of files
      if (Object.keys(newMap).length === 0) {
        Array.from(files).slice(0, 8).forEach((file, idx) => {
          newMap[idx + 1] = URL.createObjectURL(file);
        });
      }
      onApplyCustomImages(newMap);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-amber-400 to-orange-400 text-white">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">📖</span>
            <div>
              <h2 className="text-lg font-heading font-bold">Storybook Asset & GitHub Guide</h2>
              <p className="text-xs text-amber-100">Drop in your 8 images and 1 audio file</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/40 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-amber-200 bg-amber-50/60 p-2 gap-2">
          <button
            onClick={() => setActiveTab('instructions')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'instructions'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            <FolderGit2 className="w-4 h-4" />
            <span>GitHub File Structure (Permanent)</span>
          </button>

          <button
            onClick={() => setActiveTab('preview-upload')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'preview-upload'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Live Browser Preview (Instant)</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-slate-700">
          {activeTab === 'instructions' ? (
            <div className="space-y-4">
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs">
                <p className="font-bold text-amber-950 mb-1">How to add your files in GitHub:</p>
                <p className="text-slate-600 leading-relaxed">
                  We built the complete scaffolding in the repository so you can commit your 8 images and 1 audio file directly to the GitHub repo. Vite will serve them immediately!
                </p>
              </div>

              {/* Step 1: Images */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-2 text-sm font-bold text-slate-800">
                  <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-xs font-bold">1</span>
                  <ImageIcon className="w-4 h-4 text-amber-600" />
                  <span>Images Folder: <code className="bg-white px-2 py-0.5 rounded border border-slate-200 text-amber-800 font-mono text-xs">/public/storybook/images/</code></span>
                </div>
                <p className="text-xs text-slate-600 mb-2">
                  Commit your 8 images inside this folder with these exact names (any of <code className="font-mono">.jpg</code>, <code className="font-mono">.png</code>, or <code className="font-mono">.webp</code>):
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  {STORYBOOK_SCENES.map((scene) => (
                    <div key={scene.id} className="bg-white p-2 rounded-lg border border-slate-200 text-slate-700 flex items-center gap-1.5">
                      <span className="text-emerald-500">✓</span>
                      <span>{scene.imageFileName}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Audio */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-2 text-sm font-bold text-slate-800">
                  <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-xs font-bold">2</span>
                  <Music className="w-4 h-4 text-cyan-600" />
                  <span>Audio Track: <code className="bg-white px-2 py-0.5 rounded border border-slate-200 text-amber-800 font-mono text-xs">/public/storybook/audio/</code></span>
                </div>
                <p className="text-xs text-slate-600 mb-2">
                  Place your single continuous audio track here with the filename:
                </p>
                <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-mono text-xs text-slate-800 flex items-center gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>public/storybook/audio/story.mp3</span>
                </div>
              </div>

              {/* Step 3: Text & Timestamps */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-2 text-sm font-bold text-slate-800">
                  <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-xs font-bold">3</span>
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>Text & Timestamps File: <code className="bg-white px-2 py-0.5 rounded border border-slate-200 text-amber-800 font-mono text-xs">src/games/storybook/storyData.ts</code></span>
                </div>
                <p className="text-xs text-slate-600">
                  You can share the exact second markers (e.g. Page 1: 0–12s, Page 2: 12–25s) or your story text with me, and I will instantly calibrate it for you!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-200 text-xs text-indigo-900">
                <p className="font-bold mb-1">Instant Browser Preview:</p>
                <p className="text-indigo-700">
                  Select your local files right here to test them immediately inside this preview window before committing to GitHub!
                </p>
              </div>

              {/* Instant Image Select */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-amber-600" />
                  <span>Upload Local Images (Select 1 to 8 images)</span>
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  Tip: Name them <code className="font-mono">page-1.jpg</code> to <code className="font-mono">page-8.jpg</code> or select them in order.
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImagesUpload}
                  className="block w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-amber-400 file:text-amber-950 hover:file:bg-amber-500 cursor-pointer"
                />
                {hasCustomImages && (
                  <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Custom images currently active in browser preview!</span>
                  </p>
                )}
              </div>

              {/* Instant Audio Select */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-2">
                  <Music className="w-4 h-4 text-cyan-600" />
                  <span>Upload Local Audio Track (.mp3, .m4a, .wav)</span>
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  Select your single continuous narration file to play with the book.
                </p>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleAudioUpload}
                  className="block w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-cyan-400 file:text-cyan-950 hover:file:bg-cyan-500 cursor-pointer"
                />
                {hasCustomAudio && (
                  <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Custom audio currently active in browser preview!</span>
                  </p>
                )}
              </div>

              {(hasCustomImages || hasCustomAudio) && (
                <button
                  onClick={onResetToDefaults}
                  className="w-full py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Reset Back to Built-in Illustrated Scenes & Audio
                </button>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-heading font-bold rounded-2xl text-xs transition-colors cursor-pointer shadow-md"
          >
            Close & Read Story
          </button>
        </div>
      </div>
    </div>
  );
};
