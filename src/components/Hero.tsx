import { lazy, Suspense, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Info, Play, ShieldCheck } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { HatId } from '../types/portfolio';
import { HatIcon } from './HatIcon';

const HeroScene = lazy(() => import('./HeroScene'));

interface HeroProps {
  activeHat: HatId;
  repoCount: number;
  certCount: number;
  awardCount: number;
}

export function Hero({ activeHat, repoCount, certCount, awardCount }: HeroProps) {
  const hat = HAT_PROFILES[activeHat];
  const reducedMotion = useReducedMotion();
  const { ref: sectionRef, isInView } = useInView<HTMLElement>('100px');

  const [isMobile, setIsMobile] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [typedText, setTypedText] = useState(PROFILE_INFO.taglines[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth global cursor-tracking springs (-0.5 .. +0.5 normalized viewport coords)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 110, damping: 18, mass: 0.5 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  // 3D parallax glide + holographic tilt following the cursor everywhere on screen
  const emblemX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const emblemY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const emblemRotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const emblemRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], ['22%', '78%']);
  const glowY = useTransform(smoothY, [-0.5, 0.5], ['25%', '72%']);
  const dynamicGlowBg = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, ${hat.accentGlow}, transparent 62%)`;

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rawX.set(nx);
      rawY.set(ny);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, isMobile, rawX, rawY]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      const p = Math.min(Math.max(window.scrollY / 700, 0), 1);
      setScrollProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setTypedText(PROFILE_INFO.taglines[0]);
      return;
    }

    const full = PROFILE_INFO.taglines[taglineIndex];
    let timeout: number;

    if (!isDeleting && typedText === full) {
      timeout = window.setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setTaglineIndex((i) => (i + 1) % PROFILE_INFO.taglines.length);
      return;
    } else {
      const speed = isDeleting ? 32 : 58;
      timeout = window.setTimeout(() => {
        setTypedText(full.slice(0, typedText.length + (isDeleting ? -1 : 1)));
      }, speed);
    }

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, taglineIndex, reducedMotion]);

  const emblemSrc =
    activeHat === 'red'
      ? PROFILE_INFO.heroEmblems.red
      : activeHat === 'blue'
        ? PROFILE_INFO.heroEmblems.blue
        : null;

  const emblemAlt =
    activeHat === 'red'
      ? 'Ethical Hacker emblem for Red Hat mode'
      : activeHat === 'blue'
        ? 'SOC Analyst — Monitor, Detect, Respond emblem for Blue Hat mode'
        : `${hat.name} emblem`;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[88vh] w-full items-end overflow-hidden pb-16 pt-24 sm:min-h-[92vh] sm:items-center sm:pb-20 sm:pt-28"
    >
      {/* Background 3D Scene (lazy-loaded & paused off-screen) */}
      {!reducedMotion ? (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-90 sm:opacity-100"
          aria-hidden="true"
        >
          <Suspense
            fallback={
              <div
                className="h-full w-full"
                style={{
                  background: `radial-gradient(circle at 72% 45%, ${hat.accentSoft}, transparent 52%)`,
                }}
              />
            }
          >
            <HeroScene
              hat={activeHat}
              active={isInView}
              scrollProgress={scrollProgress}
              isMobile={isMobile}
            />
          </Suspense>
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background: `radial-gradient(circle at 72% 42%, ${hat.accentSoft}, transparent 56%)`,
          }}
        />
      )}

      {/* Atmospheric Vignette */}
      <div className="hero-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl lg:col-span-6"
        >
          {/* Streaming Series Tag */}
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: hat.accent,
                color: hat.accentInk,
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {hat.name} Lens
            </span>
            <span className="rounded border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-off-white/80 backdrop-blur-sm">
              Original Series · 2026
            </span>
          </div>

          {/* Display Title with subtle hover glitch */}
          <h1
            className="glitch-hover font-display text-6xl leading-[0.95] tracking-wide text-off-white sm:text-7xl md:text-8xl lg:text-[6.2rem]"
            data-text={PROFILE_INFO.name.toUpperCase()}
          >
            {PROFILE_INFO.name.toUpperCase()}
          </h1>

          {/* Typing Tagline */}
          <p className="mt-3 flex min-h-[2rem] items-center font-mono text-base font-medium text-off-white sm:text-xl">
            <span style={{ color: hat.accent }} className="mr-2">
              &gt;_
            </span>
            <span>{typedText}</span>
            {!reducedMotion && (
              <span
                className="animate-cursor ml-1 inline-block h-5 w-2.5"
                style={{ backgroundColor: hat.accent }}
                aria-hidden="true"
              />
            )}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-off-white/80 sm:text-base">
            Final-year Cyber Security student at {PROFILE_INFO.college}, Namakkal. Exploring
            offensive testing, defensive engineering, post-quantum cryptography, and API security —
            curated through the <strong className="text-off-white">{hat.name}</strong> perspective.
          </p>

          {/* Netflix-style CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-card px-6 py-3 text-sm font-bold tracking-wide transition duration-200 hover:scale-[1.03] active:scale-[0.98] sm:px-7 sm:text-base"
              style={{
                backgroundColor: hat.accent,
                color: hat.accentInk,
                boxShadow: `0 12px 30px -10px ${hat.accentGlow}`,
              }}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-card border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-off-white backdrop-blur-sm transition duration-200 hover:bg-white/20 sm:px-7 sm:text-base"
            >
              <Info className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
          </div>

          {/* Real, verifiable metadata strip */}
          <dl className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-5 font-mono text-xs text-muted">
            <div>
              <dt className="sr-only">Public GitHub Repositories</dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="text-lg font-semibold text-off-white">{repoCount}</span>
                <span>Public Repos</span>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Hackathons and Awards</dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="text-lg font-semibold text-off-white">{awardCount}</span>
                <span>Hackathons &amp; Awards</span>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Certifications and Badges</dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="text-lg font-semibold text-off-white">{certCount}</span>
                <span>Certifications</span>
              </dd>
            </div>
            <div className="hidden sm:block">
              <dt className="sr-only">GitHub Handle</dt>
              <dd>
                <a
                  href={PROFILE_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-off-white/80 underline decoration-white/25 underline-offset-4 transition hover:text-white"
                >
                  @{PROFILE_INFO.handle}
                </a>
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Dynamic Hat Emblem (Ethical Hacker on Red Hat, SOC Analyst on Blue Hat, stylized Hat on Grey/White) */}
        <div className="perspective-1000 pointer-events-none relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[460px] lg:col-span-6 lg:max-w-[540px]">
          {/* Cursor-following Hat-colored aura */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-4 rounded-full blur-3xl transition-colors duration-500"
            style={{
              background: dynamicGlowBg,
              opacity: 0.42,
            }}
          />

          <motion.div
            className="relative z-10 flex w-full items-center justify-center will-change-transform"
            style={
              reducedMotion
                ? undefined
                : {
                    x: emblemX,
                    y: emblemY,
                    rotateX: emblemRotateX,
                    rotateY: emblemRotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
          >
            <AnimatePresence mode="wait">
              {emblemSrc ? (
                <motion.img
                  key={activeHat}
                  src={emblemSrc}
                  alt={emblemAlt}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.88, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92, y: -12 }}
                  transition={{ duration: 0.38, ease: 'easeOut' }}
                  className="w-full select-none object-contain"
                  style={{
                    maxHeight: '460px',
                    filter: `drop-shadow(0 18px 36px rgba(0,0,0,0.9)) drop-shadow(0 0 28px ${hat.accentGlow})`,
                  }}
                />
              ) : (
                <motion.div
                  key={activeHat}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.88, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92, y: -12 }}
                  transition={{ duration: 0.38, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center py-8 text-center"
                >
                  <HatIcon
                    hat={activeHat}
                    size={260}
                    className="drop-shadow-[0_18px_40px_rgba(0,0,0,0.9)]"
                  />
                  <span
                    className="mt-2 font-display text-4xl tracking-widest sm:text-5xl"
                    style={{
                      color: hat.accent,
                      textShadow: `0 0 26px ${hat.accentGlow}`,
                    }}
                  >
                    {hat.name.toUpperCase()}
                  </span>
                  <span className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-off-white/75">
                    {hat.badgeText}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
