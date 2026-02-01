import { Trophy, Flame, X } from 'lucide-react';
import { useState } from 'react';
import { PlayerData } from '../App';
import { ThemeConfig } from '../utils/themes';

interface LeaderboardModalProps {
  onClose: () => void;
  currentPlayer: PlayerData;
  theme: ThemeConfig;
}

type LeaderboardTab = 'wins' | 'streak';

// Mock leaderboard data
const mockLeaderboard = [
  { username: 'ProPlayer123', wins: 245, streak: 45, isVIP: true },
  { username: 'WordMaster', wins: 198, streak: 89, isVIP: true },
  { username: 'GuessKing', wins: 156, streak: 34, isVIP: false },
  { username: 'PuzzlePro', wins: 134, streak: 67, isVIP: true },
  { username: 'ClueHunter', wins: 122, streak: 23, isVIP: false },
  { username: 'BrainBox', wins: 98, streak: 56, isVIP: false },
  { username: 'SmartCookie', wins: 87, streak: 12, isVIP: false },
  { username: 'QuickThinker', wins: 76, streak: 78, isVIP: true },
];

export function LeaderboardModal({ onClose, currentPlayer, theme }: LeaderboardModalProps) {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('wins');

  const sortedLeaderboard = [...mockLeaderboard].sort((a, b) => {
    if (activeTab === 'wins') return b.wins - a.wins;
    return b.streak - a.streak;
  });

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="max-w-2xl w-full p-8 rounded-2xl border-2 relative max-h-[90vh] overflow-hidden flex flex-col"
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

        <h2 className="text-white text-3xl mb-6 text-center">Leaderboard</h2>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('wins')}
            className={`flex-1 py-3 rounded-xl border-2 transition-all ${
              activeTab === 'wins' ? 'border-yellow-500' : 'border-gray-700'
            }`}
            style={{
              background: activeTab === 'wins' 
                ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                : 'rgba(31, 41, 55, 0.5)',
            }}
          >
            <div className="flex items-center justify-center gap-2 text-white">
              <Trophy className="w-5 h-5" />
              <span>Wins</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('streak')}
            className={`flex-1 py-3 rounded-xl border-2 transition-all ${
              activeTab === 'streak' ? 'border-orange-500' : 'border-gray-700'
            }`}
            style={{
              background: activeTab === 'streak' 
                ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                : 'rgba(31, 41, 55, 0.5)',
            }}
          >
            <div className="flex items-center justify-center gap-2 text-white">
              <Flame className="w-5 h-5" />
              <span>Streak</span>
            </div>
          </button>
        </div>

        {/* Leaderboard List */}
        <div className="flex-1 overflow-y-auto space-y-2">
          {sortedLeaderboard.map((player, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-gray-700 flex items-center justify-between"
              style={{
                background: 'rgba(31, 41, 55, 0.5)',
              }}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                  style={{
                    background: index === 0 
                      ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                      : index === 1
                      ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                      : index === 2
                      ? 'linear-gradient(135deg, #d97706 0%, #92400e 100%)'
                      : 'rgba(55, 65, 81, 0.5)',
                  }}
                >
                  {index + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    {player.isVIP && (
                      <span 
                        className="text-sm px-2 py-0.5 rounded"
                        style={{
                          background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                          color: 'white',
                        }}
                      >
                        VIP
                      </span>
                    )}
                    <span className="text-white">{player.username}</span>
                  </div>
                </div>
              </div>
              <div className="text-white text-xl">
                {activeTab === 'wins' ? player.wins : player.streak}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
