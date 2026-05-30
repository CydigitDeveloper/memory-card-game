import React from 'react';
import Card from './Card';
import './GameBoard.css';

function GameBoard({ cards, cols, rows, onCardClick, gameState }) {
  return (
    <div
      id="game-board"
      className="game-board"
      style={{
        '--grid-cols': cols,
        '--grid-rows': rows,
      }}
    >
      {cards.map((card, index) => (
        <div
          key={card.id}
          className="game-board__cell"
          style={{ animationDelay: `${index * 0.04}s` }}
        >
          <Card card={card} onClick={onCardClick} gameState={gameState} />
        </div>
      ))}
    </div>
  );
}

export default React.memo(GameBoard);
