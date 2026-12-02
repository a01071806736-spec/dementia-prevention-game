import { useState, useEffect } from 'react';
import { ScreenState, GameStats } from './types/game';
import { soundEngine } from './utils/sound';
import {
  loadBestScore,
  saveBestScore,
  loadSoundEnabled,
  saveSoundEnabled,
  loadLargeText,
  saveLargeText,
} from './utils/storage';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { CompleteScreen } from './components/CompleteScreen';
import { HowToPlayModal } from './components/HowToPlayModal';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('START');
  const [gameKey, setGameKey] = useState(0);
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);

  const [bestScore, setBestScore] = useState<number>(() => loadBestScore());
  const [isNewRecord, setIsNewRecord] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = loadSoundEnabled();
    soundEngine.setEnabled(saved);
    return saved;
  });

  const [largeText, setLargeText] = useState<boolean>(() => loadLargeText());
  const [videoMode, setVideoMode] = useState<boolean>(false);

  const [finalStats, setFinalStats] = useState<GameStats>({
    score: 0,
    correctCount: 0,
    firstTryCount: 0,
    streak: 0,
    bonusCount: 0,
  });

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    saveSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    saveLargeText(largeText);
  }, [largeText]);

  const handleToggleSound = () => {
    soundEngine.unlock();
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playButtonClick();
    }
  };

  const handleToggleLargeText = () => {
    soundEngine.unlock();
    soundEngine.playButtonClick();
    setLargeText((prev) => !prev);
  };

  const handleToggleVideoMode = () => {
    soundEngine.unlock();
    soundEngine.playButtonClick();
    setVideoMode((prev) => !prev);
  };

  const handleStartGame = () => {
    soundEngine.unlock();
    soundEngine.playButtonClick();
    setIsNewRecord(false);
    setGameKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleRestartGame = () => {
    soundEngine.unlock();
    soundEngine.playButtonClick();
    setIsNewRecord(false);
    setGameKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleCompleteGame = (stats: GameStats) => {
    const previousBest = bestScore;
    const updatedBest = saveBestScore(stats.score);
    setBestScore(updatedBest);
    setIsNewRecord(stats.score > previousBest && stats.score > 0);
    setFinalStats(stats);
    setScreen('COMPLETE');
  };

  const handleGoHome = () => {
    soundEngine.unlock();
    soundEngine.playButtonClick();
    setScreen('START');
  };

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#080E1F]">
      {/* Desktop ambient night sky backdrop */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block opacity-70"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(84, 214, 255, 0.14) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(255, 213, 74, 0.1) 0%, transparent 45%)',
        }}
      />

      {/* 9:16 Smartphone Frame Container (Full screen on mobile, centered 9:16 phone viewport on desktop) */}
      <div
        className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#101A35] sm:h-[min(96dvh,844px)] sm:w-[min(100vw,440px)] sm:rounded-[36px] sm:border-[3px] sm:border-[#2C4278] sm:shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Subtle top starlight ambiance inside the sky */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 18%, rgba(84, 214, 255, 0.10) 0%, transparent 55%), radial-gradient(circle at 50% 85%, rgba(255, 213, 74, 0.06) 0%, transparent 50%)',
          }}
        />

        <div className="relative z-10 flex h-full w-full flex-col overflow-y-auto overscroll-none">
          {screen === 'START' && (
            <StartScreen
              bestScore={bestScore}
              soundEnabled={soundEnabled}
              largeText={largeText}
              videoMode={videoMode}
              onStartGame={handleStartGame}
              onOpenHowToPlay={() => {
                soundEngine.unlock();
                soundEngine.playButtonClick();
                setHowToPlayOpen(true);
              }}
              onToggleSound={handleToggleSound}
              onToggleLargeText={handleToggleLargeText}
              onToggleVideoMode={handleToggleVideoMode}
            />
          )}

          {screen === 'PLAYING' && (
            <GameScreen
              key={gameKey}
              soundEnabled={soundEnabled}
              largeText={largeText}
              videoMode={videoMode}
              onToggleSound={handleToggleSound}
              onToggleLargeText={handleToggleLargeText}
              onToggleVideoMode={handleToggleVideoMode}
              onOpenHowToPlay={() => {
                soundEngine.unlock();
                soundEngine.playButtonClick();
                setHowToPlayOpen(true);
              }}
              onRestartGame={handleRestartGame}
              onCompleteGame={handleCompleteGame}
            />
          )}

          {screen === 'COMPLETE' && (
            <CompleteScreen
              stats={finalStats}
              bestScore={bestScore}
              isNewRecord={isNewRecord}
              largeText={largeText}
              onRestart={handleRestartGame}
              onGoHome={handleGoHome}
            />
          )}
        </div>
      </div>

      {/* How To Play Modal */}
      <HowToPlayModal
        isOpen={howToPlayOpen}
        onClose={() => {
          soundEngine.playButtonClick();
          setHowToPlayOpen(false);
        }}
        onStartGame={handleStartGame}
        largeText={largeText}
        showStartButton={screen === 'START'}
      />
    </div>
  );
}
