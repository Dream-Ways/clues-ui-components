import { HelpCircle, Lightbulb, Flag, Settings, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ThemeConfig } from '../utils/themes';

interface GameControlsProps {
  onHowToPlay: () => void;
  onHint: () => void;
  onGiveUp: () => void;
  onSettings: () => void;
  onShop: () => void;
  hintsRemaining: number;
  hintCooldownEnd: number | null;
  isInfinite: boolean;
  disabled: boolean;
  theme: ThemeConfig;
}

export function GameControls({
  onHowToPlay,
  onHint,
  onGiveUp,
  onSettings,
  onShop,
  hintsRemaining,
  hintCooldownEnd,
  isInfinite,
  disabled,
  theme,
}: GameControlsProps) {
  const [cooldownText, setCooldownText] = useState('');

  useEffect(() => {
    if (!hintCooldownEnd) {
      setCooldownText('');
      return;
    }

    const interval = setInterval(() => {
      const remaining = hintCooldownEnd - Date.now();
      if (remaining <= 0) {
        setCooldownText('');
        clearInterval(interval);
      } else {
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        setCooldownText(`${minutes}:${seconds.toString().padStart(2, '0')}`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [hintCooldownEnd]);

  return (
    <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
      <button
        onClick={onHowToPlay}
        className="px-5 py-2.5 rounded-lg border-2 border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700/50 transition-all backdrop-blur-sm flex items-center gap-2"
      >
        <HelpCircle className="w-4 h-4" />
        <span className="text-sm">How To Play</span>
      </button>

      <button
        onClick={onHint}
        disabled={disabled}
        className="px-5 py-2.5 rounded-lg border-2 border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700/50 transition-all backdrop-blur-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Lightbulb className="w-4 h-4" />
        <span className="text-sm">
          Hint {!isInfinite && `(${cooldownText || hintsRemaining})`}
        </span>
      </button>

      <button
        onClick={onGiveUp}
        disabled={disabled}
        className="px-5 py-2.5 rounded-lg border-2 border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700/50 transition-all backdrop-blur-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Flag className="w-4 h-4" />
        <span className="text-sm">Give Up</span>
      </button>

      <button
        onClick={onSettings}
        className="px-5 py-2.5 rounded-lg border-2 border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700/50 transition-all backdrop-blur-sm flex items-center gap-2"
      >
        <Settings className="w-4 h-4" />
        <span className="text-sm">Settings</span>
      </button>

      <button
        onClick={onShop}
        className="px-5 py-2.5 rounded-lg border-2 transition-all backdrop-blur-sm flex items-center gap-2 text-white"
        style={{
          borderColor: '#10b981',
          background: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
        }}
      >
        <ShoppingBag className="w-4 h-4" />
        <span className="text-sm">Shop</span>
      </button>
    </div>
  );
}
