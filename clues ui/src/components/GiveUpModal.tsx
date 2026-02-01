import { ArrowRight } from 'lucide-react';
import { GameMode, Guess } from '../App';
import { ThemeConfig } from '../utils/themes';

interface GiveUpModalProps {
  guessCount: number;
  targetWord: string;
  guesses: Guess[];
  hintCount: number;
  onClose: () => void;
  onPlayInfinite: () => void;
  mode: GameMode;
  theme: ThemeConfig;
}

export function GiveUpModal({ 
  guessCount, 
  targetWord, 
  guesses,
  hintCount,
  onClose,
  onPlayInfinite,
  mode, 
  theme 
}: GiveUpModalProps) {
  // Calculate category counts
  const hotCount = guesses.filter(g => g.rank <= 100).length;
  const warmCount = guesses.filter(g => g.rank > 100 && g.rank <= 500).length;
  const coldCount = guesses.filter(g => g.rank > 500).length;
  
  const total = guessCount;
  const hotPercentage = total > 0 ? (hotCount / total) * 100 : 0;
  const warmPercentage = total > 0 ? (warmCount / total) * 100 : 0;
  const coldPercentage = total > 0 ? (coldCount / total) * 100 : 0;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/60 backdrop-blur-sm">
      <div 
        className="max-w-md w-full p-8 rounded-2xl border-2"
        style={{
          background: theme.cardBg,
          borderColor: '#ef4444',
          boxShadow: '0 0 40px rgba(239, 68, 68, 0.4)',
        }}
      >
        <div className="text-center mb-6">
          <h2 className="text-white text-3xl mb-4">Game Over</h2>
          
          <p className="text-gray-300 mb-2">
            The word was <span className="text-white uppercase tracking-wide">{targetWord}</span>
          </p>
          {guessCount > 0 && (
            <p className="text-gray-400 text-sm">
              You made {guessCount} {guessCount === 1 ? 'guess' : 'guesses'}
              {hintCount > 0 && ` and used ${hintCount} ${hintCount === 1 ? 'hint' : 'hints'}`}
            </p>
          )}
        </div>
        
        {/* Summary (only if guesses were made) */}
        {guessCount > 0 && (
          <div className="space-y-3 mb-6">
            {/* Hot */}
            {hotCount > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1 text-sm">
                  <span className="text-gray-400">Hot (1-100)</span>
                  <span className="text-white">{hotCount}</span>
                </div>
                <div 
                  className="relative h-8 rounded-full overflow-hidden"
                  style={{
                    background: 'rgba(30, 30, 40, 0.6)',
                  }}
                >
                  <div 
                    className="absolute inset-0 rounded-full transition-all duration-500"
                    style={{
                      background: theme.hotGradient,
                      width: `${hotPercentage}%`,
                    }}
                  />
                </div>
              </div>
            )}
            
            {/* Warm */}
            {warmCount > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1 text-sm">
                  <span className="text-gray-400">Warm (101-500)</span>
                  <span className="text-white">{warmCount}</span>
                </div>
                <div 
                  className="relative h-8 rounded-full overflow-hidden"
                  style={{
                    background: 'rgba(30, 30, 40, 0.6)',
                  }}
                >
                  <div 
                    className="absolute inset-0 rounded-full transition-all duration-500"
                    style={{
                      background: theme.warmGradient,
                      width: `${warmPercentage}%`,
                    }}
                  />
                </div>
              </div>
            )}
            
            {/* Cold */}
            {coldCount > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1 text-sm">
                  <span className="text-gray-400">Cold (500+)</span>
                  <span className="text-white">{coldCount}</span>
                </div>
                <div 
                  className="relative h-8 rounded-full overflow-hidden"
                  style={{
                    background: 'rgba(30, 30, 40, 0.6)',
                  }}
                >
                  <div 
                    className="absolute inset-0 rounded-full transition-all duration-500"
                    style={{
                      background: theme.coldGradient,
                      width: `${coldPercentage}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {mode === 'daily' ? (
          <>
            <p className="text-center text-gray-400 text-sm mb-4">
              Come again tomorrow for a new word
            </p>
            <button
              onClick={onPlayInfinite}
              className="w-full py-3 rounded-lg text-white transition-all hover:scale-105 flex items-center justify-center gap-2 mb-3"
              style={{
                background: theme.glowColor,
              }}
            >
              <ArrowRight className="w-5 h-5" />
              Play in Infinite Mode
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-lg text-gray-400 hover:text-white transition-all"
              style={{
                background: 'rgba(55, 65, 81, 0.5)',
              }}
            >
              Close
            </button>
          </>
        ) : (
          <button
            onClick={onClose}
            className="w-full py-3 rounded-lg text-white transition-all hover:scale-105"
            style={{
              background: theme.glowColor,
            }}
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}
