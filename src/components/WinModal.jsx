import React, { useEffect, useRef, useState } from 'react';
import './WinModal.css';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Simple confetti particle system
function ConfettiCanvas() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      '#00f0ff', '#ff00ff', '#00ff88',
      '#a855f7', '#f472b6', '#fbbf24',
      '#60a5fa', '#34d399',
    ];

    // Create particles
    for (let i = 0; i < 150; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // gravity
        p.rotation += p.rotationSpeed;
        p.vx *= 0.999;

        if (p.y > canvas.height * 0.8) {
          p.opacity -= 0.01;
        }

        if (p.opacity > 0) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });

      // Remove dead particles
      particlesRef.current = particlesRef.current.filter((p) => p.opacity > 0);

      if (particlesRef.current.length > 0) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="win-confetti" />;
}

function WinModal({ moves, timer, difficulty, onPlayAgain, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const getStarRating = () => {
    if (moves <= 10) return 3;
    if (moves <= 18) return 2;
    return 1;
  };

  const stars = getStarRating();

  return (
    <div className={`win-overlay ${visible ? 'win-overlay--visible' : ''}`} onClick={onClose}>
      <ConfettiCanvas />

      <div
        id="win-modal"
        className={`win-modal ${visible ? 'win-modal--visible' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Kazanma ekranı"
      >
        <div className="win-modal__glow" />

        <div className="win-modal__header">
          <span className="win-modal__trophy">🏆</span>
          <h2 className="win-modal__title">Tebrikler!</h2>
          <p className="win-modal__subtitle">Tüm kartları eşleştirdin!</p>
        </div>

        <div className="win-modal__stars">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className={`win-modal__star ${i <= stars ? 'win-modal__star--active' : ''}`}
              style={{ animationDelay: `${0.3 + i * 0.15}s` }}
            >
              ⭐
            </span>
          ))}
        </div>

        <div className="win-modal__stats">
          <div className="win-modal__stat">
            <span className="win-modal__stat-icon">🎯</span>
            <span className="win-modal__stat-value">{moves}</span>
            <span className="win-modal__stat-label">Hamle</span>
          </div>
          <div className="win-modal__stat-divider" />
          <div className="win-modal__stat">
            <span className="win-modal__stat-icon">⏱️</span>
            <span className="win-modal__stat-value">{formatTime(timer)}</span>
            <span className="win-modal__stat-label">Süre</span>
          </div>
          <div className="win-modal__stat-divider" />
          <div className="win-modal__stat">
            <span className="win-modal__stat-icon">📊</span>
            <span className="win-modal__stat-value">{difficulty}</span>
            <span className="win-modal__stat-label">Seviye</span>
          </div>
        </div>

        <div className="win-modal__actions">
          <button
            id="btn-win-play-again"
            className="btn btn--primary btn--glow win-modal__btn"
            onClick={onPlayAgain}
          >
            <span className="btn__icon">🎮</span>
            Tekrar Oyna
          </button>
          <button
            id="btn-win-close"
            className="btn btn--secondary win-modal__btn"
            onClick={onClose}
          >
            <span className="btn__icon">✕</span>
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}

export default WinModal;
