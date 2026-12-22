import { useEffect, useRef, useState } from 'react';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Kinetic 3D tilt card with hover shake/rattle, rAF-throttled transforms,
 * and automatic touch-device bypass for silky smooth mobile scrolling.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 13,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const reducedMotion = useReducedMotion();
  const { isTouch, tier } = usePerformanceTier();
  const activeFx = !reducedMotion && !isTouch && tier !== 'lite';

  const [transform, setTransform] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0) scale3d(1,1,1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleEnter = () => {
    if (!activeFx) return;
    setShaking(true);
    window.setTimeout(() => setShaking(false), 350);
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!activeFx || !ref.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * (maxTilt * 2);
      const rotX = (0.5 - py) * (maxTilt * 2);
      const shiftX = (px - 0.5) * 10;
      const shiftY = (py - 0.5) * 8;
      setTransform(
        `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${shiftX.toFixed(1)}px, ${(shiftY - 4).toFixed(1)}px, 0) scale3d(1.045, 1.045, 1.045)`
      );
      if (glare) {
        setGlarePos({ x: px * 100, y: py * 100, opacity: 0.22 });
      }
    });
  };

  const handleLeave = () => {
    cancelAnimationFrame(rafRef.current);
    setShaking(false);
    setTransform(
      'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0) scale3d(1,1,1)'
    );
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseEnter={activeFx ? handleEnter : undefined}
      onMouseMove={activeFx ? handleMove : undefined}
      onMouseLeave={activeFx ? handleLeave : undefined}
      style={activeFx ? { transform } : undefined}
      className={`relative transition-transform duration-150 ease-out ${
        activeFx ? 'will-change-transform' : ''
      } ${shaking ? 'card-shake-inner' : ''} ${className}`}
    >
      {children}
      {glare && activeFx && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-card transition-opacity duration-200"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.6), transparent 58%)`,
          }}
        />
      )}
    </div>
  );
}
