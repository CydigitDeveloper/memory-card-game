import React from 'react';
import './ScoreBoard.css';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function ScoreBoard({ moves, timer, matchedPairs, totalPairs, bestScore, gameState }) {
  if (gameState === 'idle') return null;

  const progressPercent = totalPairs > 0 ? (matchedPairs / totalPairs) * 100 : 0;

  return (
    <div id="score-board" className="scoreboard">
      <div className="scoreboard__stats">
        <div className="scoreboard__stat">
          <span className="scoreboard__stat-icon">🎯</span>
          <div className="scoreboard__stat-info">
            <span className="scoreboard__stat-label">Hamleler</span>
            <span className="scoreboard__stat-value">{moves}</span>
          </div>
        </div>

        <div className="scoreboard__divider" />

        <div className="scoreboard__stat">
          <span className="scoreboard__stat-icon">⏱️</span>
          <div className="scoreboard__stat-info">
            <span className="scoreboard__stat-label">Süre</span>
            <span className="scoreboard__stat-value scoreboard__stat-value--time">
              {formatTime(timer)}
            </span>
          </div>
        </div>

        <div className="scoreboard__divider" />

        <div className="scoreboard__stat">
          <span className="scoreboard__stat-icon">✨</span>
          <div className="scoreboard__stat-info">
            <span className="scoreboard__stat-label">Eşleşme</span>
            <span className="scoreboard__stat-value">
              {matchedPairs}
              <span className="scoreboard__stat-total">/{totalPairs}</span>
            </span>
          </div>
        </div>

        {bestScore && (
          <>
            <div className="scoreboard__divider" />
            <div className="scoreboard__stat scoreboard__stat--best">
              <span className="scoreboard__stat-icon">🏆</span>
              <div className="scoreboard__stat-info">
                <span className="scoreboard__stat-label">En İyi</span>
                <span className="scoreboard__stat-value scoreboard__stat-value--best">
                  {bestScore.moves} hamle
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Progress Bar */}
      <div className="scoreboard__progress">
        <div className="scoreboard__progress-track">
          <div
            className="scoreboard__progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
          <div
            className="scoreboard__progress-glow"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {gameState === 'paused' && (
        <div className="scoreboard__paused">
          <span className="scoreboard__paused-icon">⏸</span>
          DURAKLATILDI
        </div>
      )}
    </div>
  );
}

export default React.memo(ScoreBoard);
