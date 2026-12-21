import { useEffect, useRef } from 'react';
import type { HatId } from '../types/portfolio';
import { HAT_PROFILES } from '../data/hats';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MatrixRainProps {
  hat: HatId;
}

/**
 * Pure 0s and 1s binary rain flowing smoothly behind the entire portfolio.
 * Uses a glowing leading digit and soft trailing fade while staying readable and light on CPU.
 */
export function MatrixRain({ hat }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const fontSize = 15;
    const colSpacing = 22;
    let drops: number[] = [];
    let speeds: number[] = [];
    let lastFrame = 0;
    const frameInterval = 52; // ~19fps — crisp flowing 0s and 1s, super low CPU

    const accent = HAT_PROFILES[hat].accent;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(width / colSpacing);
      drops = Array.from({ length: cols }, () => Math.random() * (height / fontSize));
      speeds = Array.from({ length: cols }, () => 0.45 + Math.random() * 0.75);
      ctx.fillStyle = '#0B0B0B';
      ctx.fillRect(0, 0, width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      if (document.hidden || time - lastFrame < frameInterval) return;
      lastFrame = time;

      // Translucent trail fade keeps binary streams glowing softly
      ctx.fillStyle = 'rgba(11, 11, 11, 0.12)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const x = i * colSpacing;
        const y = drops[i] * fontSize;
        const bit = Math.random() > 0.5 ? '1' : '0';
        const trailBit = Math.random() > 0.5 ? '1' : '0';

        // Slightly dimmer accent digit behind head
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.72;
        ctx.fillText(trailBit, x, y - fontSize);

        // Bright crisp leading digit (white-tinted)
        ctx.fillStyle = hat === 'white' ? '#FFFFFF' : '#F2F6FF';
        ctx.globalAlpha = 0.9;
        ctx.fillText(bit, x, y);

        ctx.globalAlpha = 1;

        if (y > height + fontSize * 2 && Math.random() > 0.96) {
          drops[i] = -Math.random() * 8;
          speeds[i] = 0.45 + Math.random() * 0.75;
        } else {
          drops[i] += speeds[i];
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [hat, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.22] transition-opacity duration-500"
    />
  );
}
