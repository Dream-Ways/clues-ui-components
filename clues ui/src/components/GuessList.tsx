import { Guess } from '../App';
import { ThemeConfig } from '../utils/themes';

interface GuessListProps {
  guesses: Guess[];
  recentGuess: Guess | null;
  theme: ThemeConfig;
}

const TOTAL_WORDS = 6000;

export function GuessList({ guesses, recentGuess, theme }: GuessListProps) {
  if (guesses.length === 0) {
    return null;
  }

  const getCategory = (rank: number) => {
    if (rank <= 100) return 'hot';
    if (rank <= 500) return 'warm';
    return 'cold';
  };

  const getGradient = (category: string) => {
    if (category === 'hot') return theme.hotGradient;
    if (category === 'warm') return theme.warmGradient;
    return theme.coldGradient;
  };

  const getOutlineColor = (category: string) => {
    if (category === 'hot') return theme.hotColor;
    if (category === 'warm') return theme.warmColor;
    return theme.coldColor;
  };

  return (
    <div className="mt-6">
      <div 
        className="max-w-2xl mx-auto max-h-80 overflow-y-auto guess-list-scroll px-1"
        style={{
          scrollbarColor: `${theme.glowColor} transparent`,
        }}
      >
        <div className="space-y-2">
          {guesses.map((guess, index) => {
            const category = getCategory(guess.rank);
            const gradient = getGradient(category);
            const outlineColor = getOutlineColor(category);
            const isRecent = recentGuess?.word === guess.word;
            
            // Calculate fill percentage
            const fillPercentage = Math.max(0, Math.min(100, ((TOTAL_WORDS - guess.rank) / TOTAL_WORDS) * 100));

            return (
              <div key={index} className="relative">
                {/* Background bar - full width */}
                <div 
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${isRecent ? 'guess-bg-outline-highlight' : ''}`}
                  style={{
                    background: 'rgba(30, 30, 40, 0.6)',
                    border: '2px solid rgba(60, 60, 70, 0.8)',
                    '--outline-color': outlineColor,
                  } as React.CSSProperties}
                />
                
                {/* Foreground progress bar */}
                <div 
                  className="relative px-5 py-2.5 rounded-full overflow-hidden"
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
                    <div className="flex items-center gap-3">
                      <div className="text-white text-xs opacity-80 min-w-[40px]">
                        #{guess.rank}
                      </div>
                      <div className="text-white uppercase tracking-wide text-sm">
                        {guess.word}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
