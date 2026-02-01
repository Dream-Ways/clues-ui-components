import { Flame, X, AlertTriangle } from 'lucide-react';
import { ThemeConfig } from '../utils/themes';

interface StreakSaverModalProps {
  streakValue: number;
  onClose: () => void;
  onRestore: () => void;
  theme: ThemeConfig;
}

export function StreakSaverModal({ streakValue, onClose, onRestore, theme }: StreakSaverModalProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="max-w-md w-full p-8 rounded-2xl border-2 relative"
        style={{
          background: theme.cardBg,
          borderColor: '#ef4444',
          boxShadow: '0 0 40px rgba(239, 68, 68, 0.3)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-red-500/20 border-2 border-red-500">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-white text-2xl mb-2">Streak Lost!</h2>
          <p className="text-gray-400">
            Oh no! You lost your streak of <span className="text-red-400">{streakValue} days</span>
          </p>
        </div>

        <div className="p-6 rounded-xl border border-orange-500/30 mb-6" style={{ background: 'rgba(249, 115, 22, 0.1)' }}>
          <div className="flex items-start gap-3 mb-4">
            <Flame className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white mb-1">Streak Saver</h3>
              <p className="text-sm text-gray-400">
                Restore your {streakValue}-day streak and keep your progress!
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onRestore}
          className="w-full py-4 rounded-xl text-white transition-all hover:scale-105 mb-3"
          style={{
            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
          }}
        >
          Restore Streak - 50 Robux
        </button>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl text-gray-400 hover:text-white transition-all"
          style={{
            background: 'rgba(55, 65, 81, 0.5)',
          }}
        >
          Start Fresh
        </button>
      </div>
    </div>
  );
}
