import { Crown, Shield, Award, X } from 'lucide-react';
import { ThemeConfig } from '../utils/themes';

interface VIPModalProps {
  onClose: () => void;
  onPurchase: () => void;
  theme: ThemeConfig;
}

export function VIPModal({ onClose, onPurchase, theme }: VIPModalProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="max-w-md w-full p-8 rounded-2xl border-2 relative"
        style={{
          background: theme.cardBg,
          borderColor: '#f59e0b',
          boxShadow: '0 0 40px rgba(245, 158, 11, 0.3)',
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
          <div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{
              background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            }}
          >
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-white text-2xl mb-2">Upgrade to VIP</h2>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
            <div>
              <div className="text-white">6 Exclusive color themes</div>
              <div className="text-gray-400 text-sm">Customize your gaming experience</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Crown className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
            <div>
              <div className="text-white">VIP badge & profile customization</div>
              <div className="text-gray-400 text-sm">Stand out in the leaderboards</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
            <div>
              <div className="text-white">Exclusive leaderboard rewards</div>
              <div className="text-gray-400 text-sm">Get special recognition</div>
            </div>
          </div>
        </div>

        <button
          onClick={onPurchase}
          className="w-full py-4 rounded-xl text-white transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
          }}
        >
          Get VIP - 299 Robux
        </button>

        <button
          onClick={onClose}
          className="w-full mt-3 py-3 rounded-xl text-gray-400 hover:text-white transition-all"
          style={{
            background: 'rgba(55, 65, 81, 0.5)',
          }}
        >
          Maybe Later
        </button>
      </div>
    </div>
  );
}
