import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { HAT_PROFILES } from '../data/hats';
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
 * Full-page interactive cyber cursor FX:
 * - Move: spotlight aura + glowing 0/1 binary & spark trail + rotating cyber reticle ring
 * - Click: double shockwave sonar rings + radial burst of glowing 0/1 bits & sparks
 * Colors follow the active Hat profile (Red / Blue / Grey / White).
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CyberCursor({ hat }: CyberCursorProps) {
  const reducedMotion = useReducedMotion();
  const profile = HAT_PROFILES[hat];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const ringX = useSpring(rawX, { stiffness: 300, damping: 24, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 300, damping: 24, mass: 0.35 });
  const glowX = useSpring(rawX, { stiffness: 140, damping: 22, mass: 0.6 });
  const glowY = useSpring(rawY, { stiffness: 140, damping: 22, mass: 0.6 });

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${glowX}px ${glowY}px, ${profile.accentSoft}, transparent 72%)`;

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reducedMotion]);

  // High-FPS canvas particle trail + click burst engine
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const accent = profile.accent;
    let rafId = 0;
    let lastSpawn = 0;
    let lastX = -100;
    let lastY = -100;
    const particles: Particle[] = [];
    const waves: Shockwave[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const pushParticle = (p: Particle) => {
      if (particles.length >= 160) particles.shift();
      particles.push(p);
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
      const dist = Math.hypot(dx, dy);
      const now = performance.now();

      if (dist > 6 && now - lastSpawn > 18) {
        lastSpawn = now;
        lastX = e.clientX;
        lastY = e.clientY;

        // Glowing trailing spark
        pushParticle({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: -dx * 0.04 + (Math.random() - 0.5) * 0.9,
          vy: -dy * 0.04 + (Math.random() - 0.5) * 0.9 - 0.3,
          life: 0,
          maxLife: 28 + Math.random() * 16,
          size: 2.2 + Math.random() * 2.2,
          kind: 'spark',
          char: Math.random() > 0.5 ? '1' : '0',
          white: Math.random() > 0.65,
        });

        // Floating 0 / 1 binary trail digit
        if (Math.random() > 0.38) {
          pushParticle({
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.8,
            vy: -0.6 - Math.random() * 0.8,
            life: 0,
            maxLife: 34 + Math.random() * 18,
            size: 11 + Math.random() * 4,
            kind: 'bit',
            char: Math.random() > 0.5 ? '1' : '0',
            white: Math.random() > 0.6,
          });
        }
      }
    };

    const onDown = (e: PointerEvent) => {
      setPressed(true);
      const cx = e.clientX;
      const cy = e.clientY;

      // Double expanding shockwave rings
      waves.push({
        x: cx,
        y: cy,
        radius: 6,
        maxRadius: 72,
        life: 0,
        maxLife: 28,
        lineWidth: 2.4,
      });
      waves.push({
        x: cx,
        y: cy,
        radius: 2,
        maxRadius: 115,
        life: 0,
        maxLife: 40,
        lineWidth: 1.4,
      });

      // Radial click burst of glowing sparks and 0/1 bits
      const sparkCount = 16;
      for (let i = 0; i < sparkCount; i += 1) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.3;
        const speed = 2.4 + Math.random() * 3.6;
        pushParticle({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 26 + Math.random() * 18,
          size: 2.4 + Math.random() * 2.5,
          kind: i % 3 === 0 ? 'bit' : 'spark',
          char: Math.random() > 0.5 ? '1' : '0',
          white: i % 2 === 0,
        });
      }
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Draw shockwave rings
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
        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.85;
        ctx.strokeStyle = i % 2 === 0 ? '#ffffff' : accent;
        ctx.lineWidth = w.lineWidth * (1 - progress * 0.6);
        ctx.shadowColor = accent;
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw move trail & click burst particles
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
        if (p.kind === 'spark') {
          p.vx *= 0.94;
          p.vy *= 0.94;
        } else {
          p.vx *= 0.96;
          p.vy *= 0.96;
        }

        const alpha = 1 - progress;
        ctx.save();
        ctx.globalAlpha = alpha * 0.95;
        const col = p.white ? '#F5F7FF' : accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = p.kind === 'spark' ? 12 : 8;

        if (p.kind === 'spark') {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.55), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = col;
          ctx.font = `700 ${Math.round(p.size)}px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.char, p.x, p.y);
        }
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, profile.accent, rawX, rawY]);

  if (!enabled || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      {/* Ambient spotlight glow lighting up the page wherever the cursor moves */}
      <motion.div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: spotlightBg,
          opacity: visible ? 0.6 : 0,
        }}
      />

      {/* High-FPS particle trail + click burst canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />

      {/* Rotating outer dashed cyber reticle */}
      <motion.div
        className="fixed left-0 top-0 -ml-6 -mt-6 h-12 w-12 rounded-full border border-dashed"
        animate={{
          rotate: hoveringInteractive ? 180 : 0,
          scale: pressed ? 0.72 : hoveringInteractive ? 1.4 : 1,
          opacity: visible ? (hoveringInteractive ? 0.9 : 0.48) : 0,
        }}
        transition={{
          rotate: { duration: 0.45, ease: 'easeOut' },
          scale: { duration: 0.16 },
          opacity: { duration: 0.16 },
        }}
        style={{
          x: ringX,
          y: ringY,
          borderColor: profile.accent,
        }}
      />

      {/* Crisp inner solid tracking ring */}
      <motion.div
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border"
        animate={{
          scale: pressed ? 0.6 : hoveringInteractive ? 1.3 : 1,
          opacity: visible ? 0.85 : 0,
        }}
        transition={{ duration: 0.14 }}
        style={{
          x: ringX,
          y: ringY,
          borderColor: profile.accent,
          boxShadow: `0 0 18px ${profile.accentGlow}, inset 0 0 8px ${profile.accentSoft}`,
        }}
      />

      {/* Precision center dot */}
      <motion.div
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full"
        animate={{
          scale: pressed ? 1.6 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.1 }}
        style={{
          x: rawX,
          y: rawY,
          backgroundColor: '#FFFFFF',
          boxShadow: `0 0 12px ${profile.accent}, 0 0 22px ${profile.accent}`,
        }}
      />
    </div>
  );
}
