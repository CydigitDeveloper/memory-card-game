import React from 'react';

function DifficultySelector({ difficulty, onDifficultyChange, disabled, config }) {
  const levels = Object.entries(config);

  return (
    <div id="difficulty-selector" className="difficulty-selector">
      <span className="difficulty-selector__label">Zorluk:</span>
      <div className="difficulty-selector__options">
        {levels.map(([key, cfg]) => (
          <button
            key={key}
            id={`difficulty-${key}`}
            className={`difficulty-selector__btn ${
              difficulty === key ? 'difficulty-selector__btn--active' : ''
            }`}
            onClick={() => onDifficultyChange(key)}
            disabled={disabled}
            aria-pressed={difficulty === key}
          >
            <span className="difficulty-selector__btn-label">{cfg.label}</span>
            <span className="difficulty-selector__btn-size">
              {cfg.cols}×{cfg.rows}
            </span>
          </button>
        ))}
      </div>

      <style>{`
        .difficulty-selector {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          flex-wrap: wrap;
          justify-content: center;
        }

        .difficulty-selector__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .difficulty-selector__options {
          display: flex;
          gap: var(--space-sm);
          padding: 4px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
        }

        .difficulty-selector__btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1px;
          padding: 0.5rem 1.2rem;
          font-family: var(--font-family);
          background: transparent;
          border: 1px solid transparent;
          border-radius: var(--radius-full);
          color: var(--color-text-muted);
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .difficulty-selector__btn:hover:not(:disabled) {
          color: var(--color-text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .difficulty-selector__btn--active {
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.12), rgba(168, 85, 247, 0.12)) !important;
          border-color: rgba(0, 240, 255, 0.25) !important;
          color: var(--color-neon-cyan) !important;
          box-shadow: 0 0 12px rgba(0, 240, 255, 0.08);
        }

        .difficulty-selector__btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .difficulty-selector__btn-label {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .difficulty-selector__btn-size {
          font-size: 0.65rem;
          font-weight: 400;
          opacity: 0.7;
        }

        @media (max-width: 400px) {
          .difficulty-selector__btn {
            padding: 0.4rem 0.9rem;
          }
          .difficulty-selector__btn-label {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </div>
  );
}

export default React.memo(DifficultySelector);
