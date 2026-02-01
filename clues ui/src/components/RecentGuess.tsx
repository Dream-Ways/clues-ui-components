import { Guess } from '../App';
import { ThemeConfig } from '../utils/themes';

interface RecentGuessProps {
  guess: Guess;
  theme: ThemeConfig;
}

const TOTAL_WORDS = 6000;

export function RecentGuess({ guess, theme }: RecentGuessProps) {
  const getCategory = (rank: number) => {
    if (rank <= 100) return 'hot';
    if (rank <= 500) return 'warm';
    return 'cold';
  };

  const category = getCategory(guess.rank);
  
  const gradient = category === 'hot' 
    ? theme.hotGradient 
    : category === 'warm' 
    ? theme.warmGradient 
    : theme.coldGradient;

  const outlineColor = category === 'hot' 
    ? theme.hotColor 
    : category === 'warm' 
    ? theme.warmColor 
    : theme.coldColor;

  // Calculate fill percentage (closer = more filled)
  // Rank 1 = 100%, Rank 6000 = ~0%
  const fillPercentage = Math.max(0, Math.min(100, ((TOTAL_WORDS - guess.rank) / TOTAL_WORDS) * 100));

  return (
    <div className="mt-6">
      <div className="text-center mb-2">
        <span className="text-xs text-gray-400">Recent Guess:</span>
      </div>
      
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          {/* Background bar - full width */}
          <div 
            className="absolute inset-0 rounded-full recent-guess-bg-outline"
            style={{
              background: 'rgba(30, 30, 40, 0.6)',
              border: '2px solid rgba(60, 60, 70, 0.8)',
              '--outline-color': outlineColor,
            } as React.CSSProperties}
          />
          
          {/* Foreground progress bar */}
          <div 
            className="relative px-5 py-3 rounded-full overflow-hidden"
            style={{
              background: 'transparent',
            }}
          >
            {/* Progress fill */}
            <div 
              className="absolute inset-0 rounded-full transition-all duration-500"
              style={{
                background: gradient,
                width: `${fillPercentage}%`,
              }}
            />
            
            {/* Content */}
            <div className="relative flex items-center justify-between z-10">
              <div className="text-white uppercase tracking-wide">
                {guess.word}
              </div>
              <div className="text-white text-sm">
                #{guess.rank}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
