import { useState } from 'react';
import { Search } from 'lucide-react';
import { ThemeConfig } from '../utils/themes';

interface GuessInputProps {
  onGuess: (word: string) => void;
  disabled?: boolean;
  theme: ThemeConfig;
}

export function GuessInput({ onGuess, disabled, theme }: GuessInputProps) {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onGuess(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-center justify-center">
      <div className="relative flex-1 max-w-xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          placeholder="Type a noun..."
          className="w-full px-5 py-2.5 rounded-lg border-2 bg-gray-800/50 text-white placeholder-gray-400 focus:outline-none backdrop-blur-sm transition-all input-glow-border"
          style={{
            borderColor: isFocused ? theme.glowColor : '#374151',
          }}
        />
      </div>
      <button
        type="submit"
        disabled={!input.trim() || disabled}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative p-2.5 rounded-lg border-2 border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all backdrop-blur-sm group"
      >
        <Search className="w-4 h-4" />
        {isHovered && !disabled && (
          <div className="absolute top-full mt-2 right-0 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap border border-gray-700">
            Search
          </div>
        )}
      </button>
    </form>
  );
}
