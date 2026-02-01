import { useState, useEffect } from 'react';
import { GameHeader } from './components/GameHeader';
import { GameModeSelector } from './components/GameModeSelector';
import { GuessInput } from './components/GuessInput';
import { RecentGuess } from './components/RecentGuess';
import { GuessList } from './components/GuessList';
import { GameControls } from './components/GameControls';
import { VIPModal } from './components/VIPModal';
import { ShopModal } from './components/ShopModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { SettingsModal } from './components/SettingsModal';
import { VictoryModal } from './components/VictoryModal';
import { GiveUpModal } from './components/GiveUpModal';
import { StreakSaverModal } from './components/StreakSaverModal';
import { HintModal } from './components/HintModal';
import { themes } from './utils/themes';
import { WORD_DATABASE, TARGET_WORD } from './utils/wordDatabase';

export type GameMode = 'daily' | 'infinite';
export type Theme = 'classic' | 'midnight' | 'ocean' | 'sunset' | 'forest' | 'neon';

export interface Guess {
  word: string;
  similarity: number;
  rank: number;
}

export interface PlayerData {
  isVIP: boolean;
  wins: number;
  streak: number;
  dailyHintsUsed: number;
  hintCooldownEnd: number | null;
  lastHintTier: number;
  streakBroken: boolean;
  brokenStreakValue: number;
  has2xWin: boolean;
  has2xStreak: boolean;
}

export default function App() {
  const [gameMode, setGameMode] = useState<GameMode>('daily');
  const [currentTheme, setCurrentTheme] = useState<Theme>('classic');
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [recentGuess, setRecentGuess] = useState<Guess | null>(null);
  const [message, setMessage] = useState('');
  const [isVictory, setIsVictory] = useState(false);
  const [isGaveUp, setIsGaveUp] = useState(false);
  const [isGameplayDisabled, setIsGameplayDisabled] = useState(false);
  const [hintsUsedCount, setHintsUsedCount] = useState(0);
  
  // Player data
  const [playerData, setPlayerData] = useState<PlayerData>({
    isVIP: false,
    wins: 0,
    streak: 7,
    dailyHintsUsed: 0,
    hintCooldownEnd: null,
    lastHintTier: 0,
    streakBroken: false,
    brokenStreakValue: 0,
    has2xWin: false,
    has2xStreak: false,
  });

  // Modal states
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [showVIPModal, setShowVIPModal] = useState(false);
  const [showShopModal, setShowShopModal] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showStreakSaver, setShowStreakSaver] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);

  const theme = themes[currentTheme];

  const handleGuess = (word: string) => {
    if (isGameplayDisabled) return;

    const lowerWord = word.toLowerCase().trim();

    if (guesses.some(g => g.word === lowerWord)) {
      setMessage('You already guessed that word!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    if (!(lowerWord in WORD_DATABASE)) {
      setMessage('Word not found in dictionary!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const similarity = WORD_DATABASE[lowerWord];
    const rank = Object.values(WORD_DATABASE).filter(s => s > similarity).length + 1;

    const newGuess: Guess = { word: lowerWord, similarity, rank };
    
    setRecentGuess(newGuess);
    const updatedGuesses = [...guesses, newGuess].sort((a, b) => a.rank - b.rank);
    setGuesses(updatedGuesses);

    if (lowerWord === TARGET_WORD) {
      setIsVictory(true);
      
      // Update wins and streak
      const winMultiplier = playerData.has2xWin ? 2 : 1;
      const streakMultiplier = playerData.has2xStreak ? 2 : 1;
      
      setPlayerData(prev => ({
        ...prev,
        wins: prev.wins + winMultiplier,
        streak: gameMode === 'daily' ? prev.streak + streakMultiplier : prev.streak,
      }));
    } else {
      setMessage('');
    }
  };

  const handleHint = () => {
    if (isGameplayDisabled) return;

    if (gameMode === 'infinite') {
      revealHint();
      return;
    }

    // Daily mode hint logic
    if (playerData.dailyHintsUsed >= 3) {
      setShowHintModal(true);
      return;
    }

    const now = Date.now();
    if (playerData.hintCooldownEnd && now < playerData.hintCooldownEnd) {
      setShowHintModal(true);
      return;
    }

    revealHint();
  };

  const revealHint = () => {
    const closestGuess = guesses.length > 0 ? guesses[0] : null;
    const targetRank = closestGuess ? Math.ceil(closestGuess.rank / 2) : 50;
    
    const hintWord = Object.entries(WORD_DATABASE)
      .filter(([word]) => !guesses.some(g => g.word === word))
      .sort((a, b) => {
        const rankA = Object.values(WORD_DATABASE).filter(s => s > a[1]).length + 1;
        const rankB = Object.values(WORD_DATABASE).filter(s => s > b[1]).length + 1;
        return Math.abs(rankA - targetRank) - Math.abs(rankB - targetRank);
      })[0];

    if (hintWord) {
      handleGuess(hintWord[0]);
      setHintsUsedCount(prev => prev + 1);
      
      if (gameMode === 'daily') {
        const newTier = playerData.dailyHintsUsed + 1;
        const cooldown = newTier === 1 ? 5 * 60 * 1000 : 15 * 60 * 1000;
        
        setPlayerData(prev => ({
          ...prev,
          dailyHintsUsed: newTier,
          hintCooldownEnd: Date.now() + cooldown,
          lastHintTier: newTier,
        }));
      }
    }
  };

  const handleBuyHint = () => {
    // Mock purchase - in real game would use Roblox API
    revealHint();
    setShowHintModal(false);
  };

  const handleGiveUp = () => {
    if (isGameplayDisabled) return;

    if (confirm(`Give up? The answer is: ${TARGET_WORD}`)) {
      setIsGaveUp(true);
      
      if (gameMode === 'daily') {
        setPlayerData(prev => ({
          ...prev,
          streakBroken: true,
          brokenStreakValue: prev.streak,
          streak: 0,
        }));
      }
    }
  };

  const handleRestoreStreak = () => {
    // Mock purchase - in real game would use Roblox API
    setPlayerData(prev => ({
      ...prev,
      streak: prev.brokenStreakValue,
      streakBroken: false,
      brokenStreakValue: 0,
    }));
    setShowStreakSaver(false);
    setIsGameplayDisabled(false);
  };

  const resetGame = () => {
    setGuesses([]);
    setRecentGuess(null);
    setIsVictory(false);
    setIsGaveUp(false);
    setMessage('');
    setHintsUsedCount(0);
    setIsGameplayDisabled(false);
    if (gameMode === 'daily') {
      setPlayerData(prev => ({
        ...prev,
        dailyHintsUsed: 0,
        hintCooldownEnd: null,
        lastHintTier: 0,
      }));
    }
  };

  const handleModeSelect = (mode: GameMode) => {
    if (mode === 'infinite') {
      alert('Infinite mode is not available yet. Please try Daily mode!');
      return;
    }
    setGameMode(mode);
    setShowModeSelector(false);
  };

  const handlePlayAgain = () => {
    resetGame();
  };

  const handlePlayInfinite = () => {
    alert('Infinite mode is not available yet!');
  };

  const handleCloseVictoryModal = () => {
    setIsVictory(false);
    if (gameMode === 'daily') {
      setIsGameplayDisabled(true);
    } else {
      resetGame();
    }
  };

  const handleCloseGiveUpModal = () => {
    setIsGaveUp(false);
    if (gameMode === 'daily') {
      // Show streak saver if streak was broken
      if (playerData.streakBroken) {
        setShowStreakSaver(true);
      }
      setIsGameplayDisabled(true);
    }
  };

  // Check for broken streak on mount
  useEffect(() => {
    if (playerData.streakBroken && !isGaveUp) {
      setShowStreakSaver(true);
      setIsGameplayDisabled(true);
    }
  }, []);

  return (
    <div 
      className="min-h-screen p-6 transition-all duration-500 relative"
      style={{
        background: theme.background,
      }}
    >
      {/* Background pattern overlay */}
      {theme.backgroundPattern && (
        <div 
          className="fixed inset-0 pointer-events-none"
          style={{
            background: theme.backgroundPattern,
          }}
        />
      )}

      <div className="mx-auto max-w-6xl relative z-10">
        <GameHeader
          mode={gameMode}
          streak={playerData.streak}
          wins={playerData.wins}
          isVIP={playerData.isVIP}
          streakBroken={playerData.streakBroken}
          onModeChange={() => setShowModeSelector(true)}
          onVIPClick={() => setShowVIPModal(true)}
          onLeaderboardClick={() => setShowLeaderboard(true)}
          onStreakSaverClick={() => setShowStreakSaver(true)}
          theme={theme}
        />

        <div className="mt-6">
          <h1 className="text-center text-white mb-6">Clues!</h1>
          
          <GuessInput 
            onGuess={handleGuess} 
            disabled={isVictory || isGameplayDisabled}
            theme={theme}
          />

          <GameControls
            onHowToPlay={() => setShowHowToPlay(true)}
            onHint={handleHint}
            onGiveUp={handleGiveUp}
            onSettings={() => setShowSettings(true)}
            onShop={() => setShowShopModal(true)}
            hintsRemaining={gameMode === 'infinite' ? 999 : Math.max(0, 3 - playerData.dailyHintsUsed)}
            hintCooldownEnd={playerData.hintCooldownEnd}
            isInfinite={gameMode === 'infinite'}
            disabled={isGameplayDisabled}
            theme={theme}
          />

          {message && (
            <div className="mt-4 text-center">
              <span className="inline-block px-6 py-3 bg-red-500/20 border-2 border-red-500 rounded-lg text-white backdrop-blur-sm">
                {message}
              </span>
            </div>
          )}

          {recentGuess && (
            <RecentGuess guess={recentGuess} theme={theme} />
          )}

          <GuessList 
            guesses={guesses} 
            recentGuess={recentGuess}
            theme={theme}
          />
        </div>
      </div>

      {showModeSelector && (
        <GameModeSelector onSelect={handleModeSelect} theme={theme} />
      )}

      {showVIPModal && (
        <VIPModal 
          onClose={() => setShowVIPModal(false)}
          onPurchase={() => {
            setPlayerData(prev => ({ ...prev, isVIP: true }));
            setShowVIPModal(false);
          }}
          theme={theme}
        />
      )}

      {showShopModal && (
        <ShopModal
          onClose={() => setShowShopModal(false)}
          playerData={playerData}
          onPurchase={(item) => {
            if (item === 'vip') {
              setPlayerData(prev => ({ ...prev, isVIP: true }));
            } else if (item === '2x-win') {
              setPlayerData(prev => ({ ...prev, has2xWin: true }));
            } else if (item === '2x-streak') {
              setPlayerData(prev => ({ ...prev, has2xStreak: true }));
            }
          }}
          theme={theme}
        />
      )}

      {showLeaderboard && (
        <LeaderboardModal
          onClose={() => setShowLeaderboard(false)}
          currentPlayer={playerData}
          theme={theme}
        />
      )}

      {showHowToPlay && (
        <HowToPlayModal
          onClose={() => setShowHowToPlay(false)}
          theme={theme}
        />
      )}

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          currentTheme={currentTheme}
          onThemeChange={setCurrentTheme}
          isVIP={playerData.isVIP}
          theme={theme}
        />
      )}

      {showStreakSaver && (
        <StreakSaverModal
          streakValue={playerData.brokenStreakValue}
          onClose={() => {
            setShowStreakSaver(false);
            setIsGameplayDisabled(true);
          }}
          onRestore={handleRestoreStreak}
          theme={theme}
        />
      )}

      {showHintModal && (
        <HintModal
          onClose={() => setShowHintModal(false)}
          onPurchase={handleBuyHint}
          theme={theme}
        />
      )}

      {isVictory && (
        <VictoryModal
          guessCount={guesses.length}
          targetWord={TARGET_WORD}
          guesses={guesses}
          hintCount={hintsUsedCount}
          onPlayAgain={handleCloseVictoryModal}
          onPlayInfinite={handlePlayInfinite}
          mode={gameMode}
          theme={theme}
        />
      )}

      {isGaveUp && (
        <GiveUpModal
          guessCount={guesses.length}
          targetWord={TARGET_WORD}
          guesses={guesses}
          hintCount={hintsUsedCount}
          onClose={handleCloseGiveUpModal}
          onPlayInfinite={handlePlayInfinite}
          mode={gameMode}
          theme={theme}
        />
      )}
    </div>
  );
}