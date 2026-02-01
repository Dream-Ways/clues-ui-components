import { Calendar, Infinity } from 'lucide-react';
import { GameMode } from '../App';
import { ThemeConfig } from '../utils/themes';

interface GameModeSelectorProps {
  onSelect: (mode: GameMode) => void;
  theme: ThemeConfig;
}

export function GameModeSelector({ onSelect, theme }: GameModeSelectorProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{
        background: theme.background,
      }}
    >
      <div 
        className="max-w-md w-full p-8 rounded-2xl border-2 border-gray-700 backdrop-blur-xl"
        style={{
          background: theme.cardBg,
        }}
      >
        <h2 className="text-center text-white text-3xl mb-8">Select Game Mode</h2>
        
        <div className="space-y-4">
          <button
            onClick={() => onSelect('daily')}
            className="w-full p-6 rounded-xl border-2 transition-all hover:scale-105 mode-button"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
              borderColor: '#8b5cf6',
            }}
          >
            <div className="flex items-center gap-4 mb-2">
              <Calendar className="w-6 h-6 text-white" />
              <h3 className="text-white text-xl">Daily Mode</h3>
            </div>
            <p className="text-white/80 text-sm text-left">
              One puzzle per day. Track your streak! 3 hints per day.
            </p>
          </button>

          <button
            onClick={() => onSelect('infinite')}
            className="w-full p-6 rounded-xl border-2 transition-all hover:scale-105 mode-button"
            style={{
              background: 'linear-gradient(135deg, #ec4899 0%, #d946ef 100%)',
              borderColor: '#ec4899',
            }}
          >
            <div className="flex items-center gap-4 mb-2">
              <Infinity className="w-6 h-6 text-white" />
              <h3 className="text-white text-xl">Infinite Mode</h3>
            </div>
            <p className="text-white/80 text-sm text-left">
              Endless puzzles. Unlimited hints. Play at your own pace!
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
