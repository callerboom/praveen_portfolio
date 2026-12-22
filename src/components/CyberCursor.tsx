import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { HAT_PROFILES } from '../data/hats';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { HatId } from '../types/portfolio';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'bit' | 'spark';
  char: '0' | '1';
  white: boolean;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  lineWidth: number;
}

interface CyberCursorProps {
  hat: HatId;
}

/**
 * Zero-lag global cyber cursor FX:
 * - No expensive ctx.shadowBlur (uses fast layered alpha halos for 60-120fps on all GPUs)
 * - Auto-sleeps requestAnimationFrame when idle (0% CPU when mouse stops)
 * - Automatically disabled on touchscreens, lite devices, and prefers-reduced-motion
 */
export function CyberCursor({ hat }: CyberCursorProps) {
  const reducedMotion = useReducedMotion();
  const { tier } = usePerformanceTier();
  const profile = HAT_PROFILES[hat];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const ringX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.3 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.3 });
  const glowX = useSpring(rawX, { stiffness: 150, damping: 22, mass: 0.55 });
  const glowY = useSpring(rawY, { stiffness: 150, damping: 22, mass: 0.55 });

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${glowX}px ${glowY}px, ${profile.accentSoft}, transparent 72%)`;

  useEffect(() => {
    if (reducedMotion || tier === 'lite' || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reducedMotion, tier]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const accent = profile.accent;
    const maxParticles = tier === 'high' ? 105 : 70;
    const maxDpr = tier === 'high' ? 1.5 : 1;
    let rafId = 0;
    let running = false;
    let lastSpawn = 0;
    let lastX = -100;
    let lastY = -100;
    const particles: Particle[] = [];
    const waves: Shockwave[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const pushParticle = (p: Particle) => {
      if (particles.length >= maxParticles) particles.shift();
      particles.push(p);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(render);
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Draw shockwave rings (fast double stroke — zero shadowBlur)
      for (let i = waves.length - 1; i >= 0; i -= 1) {
        const w = waves[i];
        w.life += 1;
        const progress = w.life / w.maxLife;
        if (progress >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const ease = 1 - Math.pow(1 - progress, 3);
        const r = w.radius + (w.maxRadius - w.radius) * ease;
        const baseAlpha = (1 - progress) * 0.85;

        ctx.globalAlpha = baseAlpha * 0.35;
        ctx.strokeStyle = accent;
        ctx.lineWidth = w.lineWidth * 2.8 * (1 - progress * 0.5);
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = baseAlpha;
        ctx.strokeStyle = i % 2 === 0 ? '#FFFFFF' : accent;
        ctx.lineWidth = w.lineWidth * (1 - progress * 0.6);
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw particles (fast layered alpha halo — zero shadowBlur)
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;

        const alpha = (1 - progress) * 0.92;
        const col = p.white ? '#F5F7FF' : accent;

        if (p.kind === 'spark') {
          const r = p.size * (1 - progress * 0.5);
          ctx.globalAlpha = alpha * 0.28;
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = alpha;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = col;
          ctx.font = `700 ${Math.round(p.size)}px "JetBrains Mono", monospace`;
          ctx.fillText(p.char, p.x, p.y);
        }
      }
      ctx.globalAlpha = 1;

      if (particles.length > 0 || waves.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        running = false; // Auto-sleep when idle for 0% CPU
      }
    };

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      setHoveringInteractive(
        Boolean(target?.closest('a, button, input, textarea, select, [role="button"]'))
      );

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const now = performance.now();

      if (dx * dx + dy * dy > 49 && now - lastSpawn > 24) {
        lastSpawn = now;
        lastX = e.clientX;
        lastY = e.clientY;

        pushParticle({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: -dx * 0.035 + (Math.random() - 0.5) * 0.8,
          vy: -dy * 0.035 + (Math.random() - 0.5) * 0.8 - 0.25,
          life: 0,
          maxLife: 24 + Math.random() * 14,
          size: 2.2 + Math.random() * 2,
          kind: 'spark',
          char: Math.random() > 0.5 ? '1' : '0',
          white: Math.random() > 0.62,
        });

        if (Math.random() > 0.42) {
          pushParticle({
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.7,
            vy: -0.6 - Math.random() * 0.7,
            life: 0,
            maxLife: 28 + Math.random() * 14,
            size: 11 + Math.random() * 3,
            kind: 'bit',
            char: Math.random() > 0.5 ? '1' : '0',
            white: Math.random() > 0.6,
          });
        }
        startLoop();
      }
    };

    const onDown = (e: PointerEvent) => {
      setPressed(true);
      const cx = e.clientX;
      const cy = e.clientY;

      waves.push({
        x: cx,
        y: cy,
        radius: 6,
        maxRadius: 68,
        life: 0,
        maxLife: 26,
        lineWidth: 2.2,
      });
      waves.push({
        x: cx,
        y: cy,
        radius: 2,
        maxRadius: 108,
        life: 0,
        maxLife: 36,
        lineWidth: 1.4,
      });

      const burstCount = tier === 'high' ? 14 : 10;
      for (let i = 0; i < burstCount; i += 1) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 3.4;
        pushParticle({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 24 + Math.random() * 14,
          size: 2.3 + Math.random() * 2.2,
          kind: i % 3 === 0 ? 'bit' : 'spark',
          char: Math.random() > 0.5 ? '1' : '0',
          white: i % 2 === 0,
        });
      }
      startLoop();
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, profile.accent, tier, rawX, rawY]);

  if (!enabled || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      <motion.div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: spotlightBg,
          opacity: visible ? 0.56 : 0,
        }}
      />

      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />

      <motion.div
        className="fixed left-0 top-0 -ml-6 -mt-6 h-12 w-12 rounded-full border border-dashed"
        animate={{
          rotate: hoveringInteractive ? 180 : 0,
          scale: pressed ? 0.72 : hoveringInteractive ? 1.38 : 1,
          opacity: visible ? (hoveringInteractive ? 0.9 : 0.45) : 0,
        }}
        transition={{
          rotate: { duration: 0.4, ease: 'easeOut' },
          scale: { duration: 0.14 },
          opacity: { duration: 0.14 },
        }}
        style={{
          x: ringX,
          y: ringY,
          borderColor: profile.accent,
        }}
      />

      <motion.div
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border"
        animate={{
          scale: pressed ? 0.62 : hoveringInteractive ? 1.28 : 1,
          opacity: visible ? 0.82 : 0,
        }}
        transition={{ duration: 0.12 }}
        style={{
          x: ringX,
          y: ringY,
          borderColor: profile.accent,
        }}
      />

      <motion.div
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full"
        animate={{
          scale: pressed ? 1.55 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.1 }}
        style={{
          x: rawX,
          y: rawY,
          backgroundColor: '#FFFFFF',
          boxShadow: `0 0 10px ${profile.accent}`,
        }}
      />
    </div>
  );
}
