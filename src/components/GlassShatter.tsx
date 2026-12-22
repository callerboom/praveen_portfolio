import { useEffect, useRef } from 'react';
import { HAT_PROFILES } from '../data/hats';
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
  sheen: number;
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
 * High-FPS HTML5 Canvas glass-break / shatter overlay.
 * Triggered on entering a Hat profile ("Who's watching?") or clicking project cards.
 */
export function GlassShatter({ event, hat }: GlassShatterProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!event || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const accent = HAT_PROFILES[hat].accent;
    const isFull = (event.intensity ?? 'full') === 'full';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = event.x;
    const originY = event.y;

    // 1. Build radiating spider-web glass cracks
    const cracks: Crack[] = [];
    const spokeCount = isFull ? 16 : 9;
    const maxLen = isFull ? Math.hypot(width, height) * 0.72 : 165;
    for (let i = 0; i < spokeCount; i += 1) {
      const baseAngle = (Math.PI * 2 * i) / spokeCount + (Math.random() - 0.5) * 0.25;
      let px = originX;
      let py = originY;
      const segs: Crack['segments'] = [];
      const steps = isFull ? 6 : 3;
      const stepLen = maxLen / steps;
      for (let s = 0; s < steps; s += 1) {
        const angle = baseAngle + (Math.random() - 0.5) * 0.34;
        const len = stepLen * (0.65 + Math.random() * 0.6);
        const nx = px + Math.cos(angle) * len;
        const ny = py + Math.sin(angle) * len;
        segs.push({ x1: px, y1: py, x2: nx, y2: ny });
        px = nx;
        py = ny;
      }
      cracks.push({ segments: segs });
    }

    // 2. Build triangular/polygonal glass shards exploding outward
    const shards: Shard[] = [];
    const shardCount = isFull ? 58 : 18;
    for (let i = 0; i < shardCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const dist = isFull ? 12 + Math.random() * 240 : 6 + Math.random() * 48;
      const cx = originX + Math.cos(angle) * dist;
      const cy = originY + Math.sin(angle) * dist;
      const size = isFull ? 22 + Math.random() * 72 : 10 + Math.random() * 24;
      const sides = Math.random() > 0.45 ? 3 : 4;
      const pts: Array<{ x: number; y: number }> = [];
      for (let k = 0; k < sides; k += 1) {
        const pa = (Math.PI * 2 * k) / sides + (Math.random() - 0.5) * 0.7;
        const pr = size * (0.45 + Math.random() * 0.65);
        pts.push({ x: Math.cos(pa) * pr, y: Math.sin(pa) * pr });
      }
      const speed = isFull ? 5 + Math.random() * 14 : 3.2 + Math.random() * 6.5;
      shards.push({
        pts,
        cx,
        cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isFull ? 3.2 : 1.8),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        alpha: isFull ? 0.92 : 0.8,
        sheen: 0.25 + Math.random() * 0.5,
        tinted: Math.random() > 0.55,
      });
    }

    let rafId = 0;
    let frame = 0;
    const totalFrames = isFull ? 64 : 34;

    const animate = () => {
      frame += 1;
      const t = frame / totalFrames;
      ctx.clearRect(0, 0, width, height);

      // Brief impact screen flash + crack vignette
      if (isFull && t < 0.28) {
        const flashAlpha = (1 - t / 0.28) * 0.38;
        ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw glowing radiating crack lines (fade away cleanly after impact)
      if (t < 0.65) {
        const crackAlpha = (1 - t / 0.65) * 0.92;
        ctx.save();
        ctx.globalAlpha = crackAlpha;
        cracks.forEach((c, idx) => {
          ctx.beginPath();
          c.segments.forEach((s) => {
            ctx.moveTo(s.x1, s.y1);
            ctx.lineTo(s.x2, s.y2);
          });
          ctx.strokeStyle = idx % 3 === 0 ? accent : '#FFFFFF';
          ctx.lineWidth = idx % 3 === 0 ? (isFull ? 2.2 : 1.6) : isFull ? 1.5 : 1.1;
          ctx.shadowColor = idx % 3 === 0 ? accent : '#D9F3FF';
          ctx.shadowBlur = isFull ? 14 : 8;
          ctx.stroke();
        });
        ctx.restore();
      }

      // Update and draw flying beveled glass shards
      shards.forEach((s) => {
        s.cx += s.vx;
        s.cy += s.vy;
        s.vy += isFull ? 0.52 : 0.38; // gravity
        s.vx *= 0.985;
        s.rot += s.vrot;
        const alpha = Math.max(0, s.alpha * (1 - Math.pow(t, 1.55)));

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

        // Translucent beveled glass fill
        const grad = ctx.createLinearGradient(-20, -20, 20, 20);
        if (s.tinted) {
          grad.addColorStop(0, 'rgba(255,255,255,0.52)');
          grad.addColorStop(0.5, accent + '66');
          grad.addColorStop(1, 'rgba(255,255,255,0.12)');
        } else {
          grad.addColorStop(0, `rgba(255,255,255,${(s.sheen * 0.85).toFixed(2)})`);
          grad.addColorStop(0.55, 'rgba(195,225,255,0.22)');
          grad.addColorStop(1, 'rgba(255,255,255,0.06)');
        }
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = s.tinted ? accent : 'rgba(255,255,255,0.85)';
        ctx.lineWidth = isFull ? 1.4 : 1;
        ctx.stroke();
        ctx.restore();
      });

      if (frame < totalFrames) {
        rafId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [event, hat, reducedMotion]);

  if (!event || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
    />
  );
}
