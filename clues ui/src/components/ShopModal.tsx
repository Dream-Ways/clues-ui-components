import { Crown, Lightbulb, Flame, TrendingUp, X } from 'lucide-react';
import { PlayerData } from '../App';
import { ThemeConfig } from '../utils/themes';

interface ShopModalProps {
  onClose: () => void;
  playerData: PlayerData;
  onPurchase: (item: string) => void;
  theme: ThemeConfig;
}

export function ShopModal({ onClose, playerData, onPurchase, theme }: ShopModalProps) {
  const shopItems = [
    {
      id: 'vip',
      name: 'VIP Gamepass',
      description: 'Unlock exclusive themes and VIP badge',
      price: 299,
      icon: Crown,
      owned: playerData.isVIP,
      color: '#f97316',
    },
    {
      id: 'hint',
      name: 'Premium Hint',
      description: 'Reveal a word when hints are on cooldown',
      price: 25,
      icon: Lightbulb,
      owned: false,
      color: '#eab308',
    },
    {
      id: 'streak-saver',
      name: 'Streak Saver',
      description: 'Restore your broken streak once',
      price: 50,
      icon: Flame,
      owned: false,
      color: '#f97316',
    },
    {
      id: '2x-win',
      name: '2x Win Multiplier',
      description: 'Double your win count permanently',
      price: 499,
      icon: TrendingUp,
      owned: playerData.has2xWin,
      color: '#22c55e',
    },
    {
      id: '2x-streak',
      name: '2x Streak Multiplier',
      description: 'Double your streak gains permanently',
      price: 499,
      icon: TrendingUp,
      owned: playerData.has2xStreak,
      color: '#3b82f6',
    },
  ];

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

        <h2 className="text-white text-3xl mb-8 text-center">Shop</h2>

        <div className="grid gap-4">
          {shopItems.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-xl border-2 border-gray-700"
              style={{
                background: 'rgba(31, 41, 55, 0.5)',
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${item.color}20`,
                      border: `2px solid ${item.color}`,
                    }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white mb-1">{item.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                    {item.owned ? (
                      <div className="inline-block px-4 py-2 rounded-lg bg-green-500/20 border border-green-500 text-green-400 text-sm">
                        Owned
                      </div>
                    ) : (
                      <button
                        onClick={() => onPurchase(item.id)}
                        className="px-6 py-2 rounded-lg text-white transition-all hover:scale-105"
                        style={{
                          background: item.color,
                        }}
                      >
                        Buy - {item.price} Robux
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
