import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import DifficultySelector from './components/DifficultySelector';
import WinModal from './components/WinModal';

const EMOJIS = ['🦊', '🐼', '🦁', '🐸', '🦋', '🐙', '🦄', '🐺', '🦅', '🐳'];

const DIFFICULTY_CONFIG = {
  easy: { cols: 4, rows: 3, pairs: 6, label: 'Kolay' },
  medium: { cols: 4, rows: 4, pairs: 8, label: 'Orta' },
  hard: { cols: 5, rows: 4, pairs: 10, label: 'Zor' },
};

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateCards(difficulty) {
  const config = DIFFICULTY_CONFIG[difficulty];
  const selectedEmojis = EMOJIS.slice(0, config.pairs);
  const cardPairs = [...selectedEmojis, ...selectedEmojis].map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
  return shuffleArray(cardPairs);
}

function App() {
  const [difficulty, setDifficulty] = useState('medium');
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [gameState, setGameState] = useState('idle'); // idle, playing, paused, won
  const [timer, setTimer] = useState(0);
  const [bestScores, setBestScores] = useState({});
  const [isChecking, setIsChecking] = useState(false);
  const timerRef = useRef(null);

  // Load best scores from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('memoryGameBestScores');
    if (saved) {
      setBestScores(JSON.parse(saved));
    }
  }, []);

  // Timer logic
  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState]);

  // Check for win
  useEffect(() => {
    const config = DIFFICULTY_CONFIG[difficulty];
    if (matchedPairs === config.pairs && matchedPairs > 0) {
      setGameState('won');
      const currentScore = { moves, time: timer };
      const bestKey = difficulty;
      const currentBest = bestScores[bestKey];

      if (!currentBest || moves < currentBest.moves || (moves === currentBest.moves && timer < currentBest.time)) {
        const newBestScores = { ...bestScores, [bestKey]: currentScore };
        setBestScores(newBestScores);
        localStorage.setItem('memoryGameBestScores', JSON.stringify(newBestScores));
      }
    }
  }, [matchedPairs]);

  const startGame = useCallback(() => {
    const newCards = generateCards(difficulty);
    setCards(newCards);
    setFlippedCards([]);
    setMoves(0);
    setMatchedPairs(0);
    setTimer(0);
    setIsChecking(false);
    setGameState('playing');
  }, [difficulty]);

  const togglePause = useCallback(() => {
    setGameState((prev) => (prev === 'playing' ? 'paused' : 'playing'));
  }, []);

  const handleCardClick = useCallback(
    (cardId) => {
      if (gameState !== 'playing' || isChecking) return;

      const clickedCard = cards.find((c) => c.id === cardId);
      if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;
      if (flippedCards.length >= 2) return;

      const newCards = cards.map((card) =>
        card.id === cardId ? { ...card, isFlipped: true } : card
      );
      setCards(newCards);

      const newFlipped = [...flippedCards, cardId];
      setFlippedCards(newFlipped);

      if (newFlipped.length === 2) {
        setMoves((prev) => prev + 1);
        setIsChecking(true);

        const [firstId, secondId] = newFlipped;
        const firstCard = newCards.find((c) => c.id === firstId);
        const secondCard = newCards.find((c) => c.id === secondId);

        if (firstCard.emoji === secondCard.emoji) {
          // Match found
          setTimeout(() => {
            setCards((prev) =>
              prev.map((card) =>
                card.id === firstId || card.id === secondId
                  ? { ...card, isMatched: true }
                  : card
              )
            );
            setMatchedPairs((prev) => prev + 1);
            setFlippedCards([]);
            setIsChecking(false);
          }, 600);
        } else {
          // No match
          setTimeout(() => {
            setCards((prev) =>
              prev.map((card) =>
                card.id === firstId || card.id === secondId
                  ? { ...card, isFlipped: false }
                  : card
              )
            );
            setFlippedCards([]);
            setIsChecking(false);
          }, 1000);
        }
      }
    },
    [cards, flippedCards, gameState, isChecking]
  );

  const handleDifficultyChange = useCallback(
    (newDifficulty) => {
      setDifficulty(newDifficulty);
      if (gameState !== 'idle') {
        setGameState('idle');
        setCards([]);
        setFlippedCards([]);
        setMoves(0);
        setMatchedPairs(0);
        setTimer(0);
        setIsChecking(false);
      }
    },
    [gameState]
  );

  const config = DIFFICULTY_CONFIG[difficulty];

  return (
    <div className="app">
      <div className="app-bg-orb app-bg-orb--1" />
      <div className="app-bg-orb app-bg-orb--2" />
      <div className="app-bg-orb app-bg-orb--3" />

      <header className="app-header">
        <h1 className="app-title">
          <span className="app-title__icon">🧠</span>
          Hafıza Kartı Oyunu
        </h1>
        <p className="app-subtitle">Kartları eşleştir, hafızanı test et!</p>
      </header>

      <main className="app-main">
        <div className="app-controls">
          <DifficultySelector
            difficulty={difficulty}
            onDifficultyChange={handleDifficultyChange}
            disabled={gameState === 'playing' || gameState === 'paused'}
            config={DIFFICULTY_CONFIG}
          />

          <div className="app-buttons">
            {gameState === 'idle' && (
              <button id="btn-start" className="btn btn--primary btn--glow" onClick={startGame}>
                <span className="btn__icon">▶</span>
                Oyunu Başlat
              </button>
            )}
            {(gameState === 'playing' || gameState === 'paused') && (
              <>
                <button id="btn-pause" className="btn btn--secondary" onClick={togglePause}>
                  <span className="btn__icon">{gameState === 'paused' ? '▶' : '⏸'}</span>
                  {gameState === 'paused' ? 'Devam Et' : 'Duraklat'}
                </button>
                <button id="btn-restart" className="btn btn--danger" onClick={startGame}>
                  <span className="btn__icon">🔄</span>
                  Yeniden Başlat
                </button>
              </>
            )}
            {gameState === 'won' && (
              <button id="btn-play-again" className="btn btn--primary btn--glow" onClick={startGame}>
                <span className="btn__icon">🎮</span>
                Tekrar Oyna
              </button>
            )}
          </div>
        </div>

        <ScoreBoard
          moves={moves}
          timer={timer}
          matchedPairs={matchedPairs}
          totalPairs={config.pairs}
          bestScore={bestScores[difficulty]}
          gameState={gameState}
        />

        {cards.length > 0 && (
          <GameBoard
            cards={cards}
            cols={config.cols}
            rows={config.rows}
            onCardClick={handleCardClick}
            gameState={gameState}
          />
        )}

        {gameState === 'idle' && cards.length === 0 && (
          <div className="app-placeholder">
            <div className="app-placeholder__icon">🃏</div>
            <p className="app-placeholder__text">
              Zorluk seviyesini seç ve oyunu başlat!
            </p>
          </div>
        )}
      </main>

      {gameState === 'won' && (
        <WinModal
          moves={moves}
          timer={timer}
          difficulty={config.label}
          onPlayAgain={startGame}
          onClose={() => setGameState('idle')}
        />
      )}
    </div>
  );
}

export default App;
