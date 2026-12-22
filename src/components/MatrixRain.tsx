import { useEffect, useRef } from 'react';
import type { HatId } from '../types/portfolio';
import { HAT_PROFILES } from '../data/hats';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MatrixRainProps {
  hat: HatId;
}

/**
 * Adaptive 0s and 1s binary rain flowing behind the portfolio.
 * Scales column density, DPR, and frame rate automatically for zero lag across all devices.
 */
export function MatrixRain({ hat }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { tier, isMobile } = usePerformanceTier();

  useEffect(() => {
    if (reducedMotion || tier === 'lite') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const isLight = isMobile || tier === 'balanced';
    const fontSize = isLight ? 14 : 15;
    const colSpacing = isMobile ? 38 : isLight ? 28 : 22;
    const frameInterval = isMobile ? 80 : isLight ? 64 : 52; // ~12-19fps smooth ambient motion
    const maxDpr = isLight ? 1 : 1.25;

    let drops: number[] = [];
    let speeds: number[] = [];
    let lastFrame = 0;

    const accent = HAT_PROFILES[hat].accent;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(width / colSpacing);
      drops = Array.from({ length: cols }, () => Math.random() * (height / fontSize));
      speeds = Array.from({ length: cols }, () => 0.45 + Math.random() * 0.7);
      ctx.fillStyle = '#0B0B0B';
      ctx.fillRect(0, 0, width, height);
    };

    resize();
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      if (document.hidden || time - lastFrame < frameInterval) return;
      lastFrame = time;

      ctx.fillStyle = 'rgba(11, 11, 11, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const x = i * colSpacing;
        const y = drops[i] * fontSize;
        const bit = Math.random() > 0.5 ? '1' : '0';
        const trailBit = Math.random() > 0.5 ? '1' : '0';

        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.7;
        ctx.fillText(trailBit, x, y - fontSize);

        ctx.fillStyle = '#F2F6FF';
        ctx.globalAlpha = 0.88;
        ctx.fillText(bit, x, y);

        if (y > height + fontSize * 2 && Math.random() > 0.96) {
          drops[i] = -Math.random() * 8;
          speeds[i] = 0.45 + Math.random() * 0.7;
        } else {
          drops[i] += speeds[i];
        }
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [hat, reducedMotion, tier, isMobile]);

  if (reducedMotion || tier === 'lite') {
    // Ultra-lightweight static cyber backdrop gradient for low-power devices
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 75% 22%, ${HAT_PROFILES[hat].accentSoft}, #0B0B0B 62%)`,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.22] transition-opacity duration-500"
    />
  );
}
