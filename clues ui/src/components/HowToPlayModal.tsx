import { Target, TrendingUp, Flame, X } from 'lucide-react';
import { ThemeConfig } from '../utils/themes';

interface HowToPlayModalProps {
  onClose: () => void;
  theme: ThemeConfig;
}

export function HowToPlayModal({ onClose, theme }: HowToPlayModalProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="max-w-2xl w-full p-8 rounded-2xl border-2 relative max-h-[90vh] overflow-y-auto"
        style={{
          background: theme.cardBg,
          borderColor: theme.glowColor,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-white text-3xl mb-6 text-center">How To Play</h2>

        <div className="space-y-6 text-gray-300">
          <div>
            <h3 className="text-white mb-2 flex items-center gap-2">
              <Target className="w-5 h-5" style={{ color: theme.glowColor }} />
              Objective
            </h3>
            <p>
              Guess the secret word! Each guess will show you how semantically close you are to the target word.
              Words are ranked by similarity - the lower the rank number, the closer you are!
            </p>
          </div>

          <div>
            <h3 className="text-white mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" style={{ color: theme.glowColor }} />
              Closeness Categories
            </h3>
            <div className="space-y-2 ml-7">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ background: theme.hotGradient }}></div>
                <span><strong className="text-white">Hot (Rank 1-100):</strong> Very close to the answer!</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ background: theme.warmGradient }}></div>
                <span><strong className="text-white">Warm (Rank 101-500):</strong> Getting closer!</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ background: theme.coldGradient }}></div>
                <span><strong className="text-white">Cold (Rank 500+):</strong> Far from the target</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white mb-2 flex items-center gap-2">
              <Flame className="w-5 h-5" style={{ color: theme.glowColor }} />
              Game Modes
            </h3>
            <div className="space-y-3 ml-7">
              <div>
                <strong className="text-white">Daily Mode:</strong> One puzzle per day. Track your win streak! 
                You get 3 free hints with cooldowns (5 min, then 15 min).
              </div>
              <div>
                <strong className="text-white">Infinite Mode:</strong> Endless puzzles with unlimited hints. 
                Perfect for practice!
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-gray-700" style={{ background: 'rgba(31, 41, 55, 0.5)' }}>
            <p className="text-sm">
              <strong className="text-white">Tip:</strong> Think about word associations and meanings. 
              Words that are conceptually related will have lower rank numbers!
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 py-3 rounded-xl text-white transition-all hover:scale-105"
          style={{
            background: theme.glowColor,
          }}
        >
          Got it!
        </button>
      </div>
    </div>
  );
}
