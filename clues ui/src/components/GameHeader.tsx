import { Calendar, Infinity, Flame, Trophy, Crown, BarChart3, Shield } from 'lucide-react';
import { GameMode } from '../App';
import { ThemeConfig } from '../utils/themes';

interface GameHeaderProps {
  mode: GameMode;
  streak: number;
  wins: number;
  isVIP: boolean;
  streakBroken: boolean;
  onModeChange: () => void;
  onVIPClick: () => void;
  onLeaderboardClick: () => void;
  onStreakSaverClick: () => void;
  theme: ThemeConfig;
}

export function GameHeader({ 
  mode, 
  streak, 
  wins, 
  isVIP, 
  streakBroken,
  onModeChange, 
  onVIPClick,
  onLeaderboardClick,
  onStreakSaverClick,
  theme 
}: GameHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {/* Left side - Mode, Stats */}
      <div className="flex items-center gap-3">
        {/* Mode Selector */}
        <button
          onClick={onModeChange}
          className="group relative"
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(10px)',
          }}
        >
          <div className="px-5 py-2.5 rounded-lg border border-gray-700 hover:border-gray-600 transition-all">
            <div className="text-xs text-gray-400 mb-0.5">Mode</div>
            <div className="flex items-center gap-2 text-white text-sm">
              {mode === 'daily' ? (
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Daily</span>
                </>
              ) : (
                <>
                  <Infinity className="w-4 h-4" />
                  <span>Infinite</span>
                </>
              )}
            </div>
          </div>
        </button>

        {/* Wins */}
        <div
          className="px-5 py-2.5 rounded-lg border border-gray-700"
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(10px)',
          }}
        >
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <div className="text-white text-sm">{wins}</div>
          </div>
        </div>

        {/* Streak (Daily mode only) */}
        {mode === 'daily' && (
          <div className="relative">
            <div
              className="px-5 py-2.5 rounded-lg border border-gray-700"
              style={{
                background: theme.cardBg,
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                <div className="text-white text-sm">{streak}</div>
              </div>
            </div>
            
            {/* Streak Saver Button (shows when streak is broken) */}
            {streakBroken && (
              <button
                onClick={onStreakSaverClick}
                className="absolute -bottom-8 left-0 right-0 px-3 py-1 rounded text-xs text-white transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                }}
              >
                Restore
              </button>
            )}
          </div>
        )}

        {/* Leaderboard Button */}
        <button
          onClick={onLeaderboardClick}
          className="px-5 py-2.5 rounded-lg border border-gray-700 hover:border-gray-600 transition-all"
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(10px)',
          }}
        >
          <div className="flex items-center gap-2 text-white text-sm">
            <BarChart3 className="w-4 h-4" />
            <span>Leaderboard</span>
          </div>
        </button>
      </div>

      {/* Right side - VIP */}
      {isVIP ? (
        <div
          className="px-5 py-2.5 rounded-lg border-2 relative"
          style={{
            borderColor: '#f97316',
            background: 'rgba(0, 0, 0, 0.3)',
          }}
        >
          <div className="flex items-center gap-2" style={{ color: '#f97316' }}>
            <div className="relative">
              <Crown className="w-5 h-5" />
              {/* Sparkles */}
              <div className="absolute -top-1 -right-1 text-yellow-400">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                  <path d="M4 0L4.5 3.5L8 4L4.5 4.5L4 8L3.5 4.5L0 4L3.5 3.5L4 0Z" />
                </svg>
              </div>
              <div className="absolute -bottom-1 -left-1 text-yellow-400">
                <svg width="6" height="6" viewBox="0 0 8 8" fill="currentColor">
                  <path d="M4 0L4.5 3.5L8 4L4.5 4.5L4 8L3.5 4.5L0 4L3.5 3.5L4 0Z" />
                </svg>
              </div>
            </div>
            <span className="text-sm">VIP</span>
          </div>
        </div>
      ) : (
        <button
          onClick={onVIPClick}
          className="px-5 py-2.5 rounded-lg border-2 transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            borderColor: '#f97316',
          }}
        >
          <div className="flex items-center gap-2 text-white">
            <Crown className="w-5 h-5" />
            <span className="text-sm">Get VIP</span>
          </div>
        </button>
      )}
    </div>
  );
}
