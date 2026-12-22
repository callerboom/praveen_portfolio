import { useEffect, useRef } from 'react';
import { HAT_PROFILES } from '../data/hats';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { HatId } from '../types/portfolio';

export interface ShatterEvent {
  id: number;
  x: number;
  y: number;
  intensity?: 'full' | 'mini';
}

interface Shard {
  pts: Array<{ x: number; y: number }>;
  cx: number;
  cy: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  alpha: number;
  tinted: boolean;
}

interface Crack {
  segments: Array<{ x1: number; y1: number; x2: number; y2: number }>;
}

interface GlassShatterProps {
  event: ShatterEvent | null;
  hat: HatId;
}

/**
 * Optimized 60fps HTML5 Canvas glass-break / shatter overlay.
 * Avoids ctx.shadowBlur and adapts shard counts per device tier for zero lag everywhere.
 */
export function GlassShatter({ event, hat }: GlassShatterProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { tier } = usePerformanceTier();

  useEffect(() => {
    if (!event || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const accent = HAT_PROFILES[hat].accent;
    const isFull = (event.intensity ?? 'full') === 'full';
    const maxDpr = tier === 'high' ? 1.5 : 1;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = event.x;
    const originY = event.y;

    const cracks: Crack[] = [];
    const spokeCount = isFull ? (tier === 'lite' ? 10 : 14) : 8;
    const maxLen = isFull ? Math.hypot(width, height) * 0.7 : 155;
    for (let i = 0; i < spokeCount; i += 1) {
      const baseAngle = (Math.PI * 2 * i) / spokeCount + (Math.random() - 0.5) * 0.25;
      let px = originX;
      let py = originY;
      const segs: Crack['segments'] = [];
      const steps = isFull ? 5 : 3;
      const stepLen = maxLen / steps;
      for (let s = 0; s < steps; s += 1) {
        const angle = baseAngle + (Math.random() - 0.5) * 0.34;
        const len = stepLen * (0.65 + Math.random() * 0.58);
        const nx = px + Math.cos(angle) * len;
        const ny = py + Math.sin(angle) * len;
        segs.push({ x1: px, y1: py, x2: nx, y2: ny });
        px = nx;
        py = ny;
      }
      cracks.push({ segments: segs });
    }

    const shardCount = isFull
      ? tier === 'lite'
        ? 22
        : tier === 'balanced'
          ? 36
          : 50
      : tier === 'lite'
        ? 8
        : 14;

    const shards: Shard[] = [];
    for (let i = 0; i < shardCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const dist = isFull ? 12 + Math.random() * 220 : 6 + Math.random() * 44;
      const cx = originX + Math.cos(angle) * dist;
      const cy = originY + Math.sin(angle) * dist;
      const size = isFull ? 22 + Math.random() * 68 : 10 + Math.random() * 22;
      const sides = Math.random() > 0.45 ? 3 : 4;
      const pts: Array<{ x: number; y: number }> = [];
      for (let k = 0; k < sides; k += 1) {
        const pa = (Math.PI * 2 * k) / sides + (Math.random() - 0.5) * 0.65;
        const pr = size * (0.45 + Math.random() * 0.6);
        pts.push({ x: Math.cos(pa) * pr, y: Math.sin(pa) * pr });
      }
      const speed = isFull ? 5 + Math.random() * 13 : 3.2 + Math.random() * 6;
      shards.push({
        pts,
        cx,
        cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isFull ? 3 : 1.6),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        alpha: isFull ? 0.9 : 0.78,
        tinted: Math.random() > 0.52,
      });
    }

    let rafId = 0;
    let frame = 0;
    const totalFrames = isFull ? 54 : 30;

    const animate = () => {
      frame += 1;
      const t = frame / totalFrames;
      ctx.clearRect(0, 0, width, height);

      if (isFull && t < 0.26) {
        const flashAlpha = (1 - t / 0.26) * 0.34;
        ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Fast double-stroke cracks (zero shadowBlur)
      if (t < 0.62) {
        const crackAlpha = (1 - t / 0.62) * 0.92;
        cracks.forEach((c, idx) => {
          ctx.beginPath();
          c.segments.forEach((s) => {
            ctx.moveTo(s.x1, s.y1);
            ctx.lineTo(s.x2, s.y2);
          });
          ctx.globalAlpha = crackAlpha * 0.3;
          ctx.strokeStyle = accent;
          ctx.lineWidth = isFull ? 5 : 3.2;
          ctx.stroke();

          ctx.globalAlpha = crackAlpha;
          ctx.strokeStyle = idx % 3 === 0 ? accent : '#FFFFFF';
          ctx.lineWidth = isFull ? 1.5 : 1.1;
          ctx.stroke();
        });
      }

      // Flat translucent beveled glass shards (ultra-fast fill + stroke)
      shards.forEach((s) => {
        s.cx += s.vx;
        s.cy += s.vy;
        s.vy += isFull ? 0.56 : 0.4;
        s.vx *= 0.985;
        s.rot += s.vrot;
        const alpha = Math.max(0, s.alpha * (1 - Math.pow(t, 1.5)));

        ctx.save();
        ctx.translate(s.cx, s.cy);
        ctx.rotate(s.rot);
        ctx.globalAlpha = alpha;

        ctx.beginPath();
        s.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();

        ctx.fillStyle = s.tinted ? accent + '4D' : 'rgba(215, 238, 255, 0.34)';
        ctx.fill();
        ctx.strokeStyle = s.tinted ? accent : 'rgba(255,255,255,0.88)';
        ctx.lineWidth = isFull ? 1.4 : 1;
        ctx.stroke();
        ctx.restore();
      });
      ctx.globalAlpha = 1;

      if (frame < totalFrames) {
        rafId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [event, hat, reducedMotion, tier]);

  if (!event || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
    />
  );
}
