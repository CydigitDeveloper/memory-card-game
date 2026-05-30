import React from 'react';
import './Card.css';

function Card({ card, onClick, gameState }) {
  const { id, emoji, isFlipped, isMatched } = card;
  const isRevealed = isFlipped || isMatched;
  const isPaused = gameState === 'paused';

  const handleClick = () => {
    if (!isRevealed && !isPaused) {
      onClick(id);
    }
  };

  return (
    <div
      id={`card-${id}`}
      className={`card ${isRevealed ? 'card--flipped' : ''} ${isMatched ? 'card--matched' : ''} ${isPaused ? 'card--paused' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={isRevealed ? `Kart: ${emoji}` : 'Kapalı kart'}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="card__inner">
        <div className="card__face card__face--front">
          <div className="card__pattern">
            <div className="card__pattern-line" />
            <div className="card__pattern-line" />
            <div className="card__pattern-line" />
            <div className="card__pattern-diamond" />
          </div>
          <span className="card__question">?</span>
        </div>
        <div className="card__face card__face--back">
          <span className="card__emoji">{emoji}</span>
        </div>
      </div>
    </div>
  );
}

export default React.memo(Card);
