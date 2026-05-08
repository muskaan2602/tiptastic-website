import React, { useEffect, useRef } from 'react';
import './CursorSparkle.css';

const SPARKLE_COLORS = ['#f9d5e5', '#e8d5f5', '#fde8d5', '#e8a0b4', '#c9a0c8', '#ffffff'];
const SHAPES = ['✦', '✧', '⋆', '✿', '❀', '·'];

export default function CursorSparkle() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    let lastX = 0;
    let lastY = 0;
    let frameId = null;

    const createSparkle = (x, y) => {
      const sparkle = document.createElement('span');
      sparkle.className = 'sparkle-particle';
      sparkle.textContent = SHAPES[Math.floor(Math.random() * SHAPES.length)];

      const size = Math.random() * 14 + 8;
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 40 + 20;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const duration = Math.random() * 600 + 500;
      const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];

      sparkle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        font-size: ${size}px;
        color: ${color};
        --tx: ${tx}px;
        --ty: ${ty}px;
        animation-duration: ${duration}ms;
      `;

      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), duration);
    };

    let sparkleCount = 0;

    const spawnBurst = (x, y, count = 4) => {
      for (let i = 0; i < count; i++) {
        createSparkle(
          x + (Math.random() - 0.5) * 16,
          y + (Math.random() - 0.5) * 16
        );
      }
    };

    const handleMouseMove = (e) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);

      lastX = e.clientX;
      lastY = e.clientY;

      sparkleCount++;
      if (speed > 3 && sparkleCount % 2 === 0) {
        const count = Math.min(Math.floor(speed / 8) + 1, 3);
        spawnBurst(e.clientX, e.clientY, count);
      }
    };

    // Touch: burst on tap
    const handleTouchStart = (e) => {
      Array.from(e.changedTouches).forEach(touch => {
        spawnBurst(touch.clientX, touch.clientY, 6);
      });
    };

    // Touch: trail while dragging
    let touchSparkleCount = 0;
    const handleTouchMove = (e) => {
      touchSparkleCount++;
      if (touchSparkleCount % 2 !== 0) return;
      Array.from(e.changedTouches).forEach(touch => {
        spawnBurst(touch.clientX, touch.clientY, 2);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return <div ref={containerRef} className="sparkle-container" aria-hidden="true" />;
}
