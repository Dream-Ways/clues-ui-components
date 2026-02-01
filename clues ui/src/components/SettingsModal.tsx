import { Palette, X, Lock } from 'lucide-react';
import { Theme } from '../App';
import { ThemeConfig, themes } from '../utils/themes';

interface SettingsModalProps {
  onClose: () => void;
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  isVIP: boolean;
  theme: ThemeConfig;
}

const themeOptions: { id: Theme; name: string; vipOnly: boolean }[] = [
  { id: 'classic', name: 'Classic Neon', vipOnly: false },
  { id: 'midnight', name: 'Midnight Purple', vipOnly: false },
  { id: 'ocean', name: 'Ocean Depths', vipOnly: true },
  { id: 'sunset', name: 'Sunset Dreams', vipOnly: true },
  { id: 'forest', name: 'Mystic Forest', vipOnly: true },
  { id: 'neon', name: 'Neon City', vipOnly: true },
];

export function SettingsModal({ 
  onClose, 
  currentTheme, 
  onThemeChange, 
  isVIP,
  theme 
}: SettingsModalProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="max-w-2xl w-full p-8 rounded-2xl border-2 relative"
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

        <h2 className="text-white text-3xl mb-8 text-center">Settings</h2>

        <div className="mb-6">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5" style={{ color: theme.glowColor }} />
            Color Theme
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {themeOptions.map((option) => {
              const optionTheme = themes[option.id];
              const isLocked = option.vipOnly && !isVIP;
              const isActive = currentTheme === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => !isLocked && onThemeChange(option.id)}
                  disabled={isLocked}
                  className={`p-4 rounded-xl border-2 transition-all relative ${
                    isActive ? 'ring-2' : ''
                  } ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                  style={{
                    background: optionTheme.background,
                    borderColor: isActive ? theme.glowColor : 'transparent',
                    ...(isActive && {
                      boxShadow: `0 0 20px ${theme.glowColor}60`,
                    }),
                  }}
                >
                  {isLocked && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/50 flex items-center justify-center">
                      <Lock className="w-4 h-4 text-yellow-400" />
                    </div>
                  )}
                  <div className="text-white text-sm">
                    {option.name}
                  </div>
                  {option.vipOnly && (
                    <div className="mt-1 text-xs text-yellow-400">VIP Only</div>
                  )}
                </button>
              );
            })}
          </div>

          {!isVIP && (
            <div className="mt-4 p-4 rounded-xl border border-yellow-500/30" style={{ background: 'rgba(245, 158, 11, 0.1)' }}>
              <p className="text-sm text-yellow-400">
                🌟 Unlock 4 additional exclusive themes with VIP membership!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
