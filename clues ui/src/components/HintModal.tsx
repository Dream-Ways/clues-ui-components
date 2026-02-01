import { Lightbulb, X } from 'lucide-react';
import { ThemeConfig } from '../utils/themes';

interface HintModalProps {
  onClose: () => void;
  onPurchase: () => void;
  theme: ThemeConfig;
}

export function HintModal({ onClose, onPurchase, theme }: HintModalProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="max-w-md w-full p-8 rounded-2xl border-2 relative"
        style={{
          background: theme.cardBg,
          borderColor: '#eab308',
          boxShadow: '0 0 40px rgba(234, 179, 8, 0.3)',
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-yellow-500/20 border-2 border-yellow-500">
            <Lightbulb className="w-8 h-8 text-yellow-500" />
          </div>
          <h2 className="text-white text-2xl mb-2">Need a Hint?</h2>
          <p className="text-gray-400">
            Your free hints are on cooldown or used up for today
          </p>
        </div>

        <div className="p-6 rounded-xl border border-yellow-500/30 mb-6" style={{ background: 'rgba(234, 179, 8, 0.1)' }}>
          <h3 className="text-white mb-2">Premium Hint</h3>
          <p className="text-sm text-gray-400">
            Get an instant hint that reveals a word close to your best guess!
          </p>
        </div>

        <button
          onClick={onPurchase}
          className="w-full py-4 rounded-xl text-white transition-all hover:scale-105 mb-3"
          style={{
            background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
          }}
        >
          Buy Hint - 25 Robux
        </button>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl text-gray-400 hover:text-white transition-all"
          style={{
            background: 'rgba(55, 65, 81, 0.5)',
          }}
        >
          Wait for Free Hint
        </button>
      </div>
    </div>
  );
}
