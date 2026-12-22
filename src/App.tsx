import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutSection } from './components/AboutSection';
import { AwardsSection } from './components/AwardsSection';
import { BootSequence } from './components/BootSequence';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CyberCursor } from './components/CyberCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GlassShatter, type ShatterEvent } from './components/GlassShatter';
import { Hero } from './components/Hero';
import { MatrixRain } from './components/MatrixRain';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { applyHatTheme } from './data/hats';
import { CERTIFICATIONS, HACKATHONS_AWARDS } from './data/portfolio';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import { useReducedMotion } from './hooks/useReducedMotion';
import type { HatId } from './types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_HAT_KEY = 'praveen_portfolio_hat_v1';
const VALID_HATS: HatId[] = ['red', 'blue'];

function readStoredHat(): HatId | null {
  try {
    const val = localStorage.getItem(STORAGE_HAT_KEY);
    if (val && VALID_HATS.includes(val as HatId)) return val as HatId;
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [activeHat, setActiveHat] = useState<HatId>(() => readStoredHat() ?? 'red');
  const [showBoot, setShowBoot] = useState<boolean>(() => !reducedMotion);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [shatterEvent, setShatterEvent] = useState<ShatterEvent | null>(null);
  const [screenShaking, setScreenShaking] = useState(false);

  const { repos, loading, source, notice, refresh } = useGitHubRepos();

  // Apply dynamic CSS variables whenever activeHat changes
  useEffect(() => {
    applyHatTheme(activeHat);
  }, [activeHat]);

  // GSAP ScrollTrigger section reveals
  useEffect(() => {
    if (reducedMotion || showBoot) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, showBoot]);

  // Toggle Red Hat <-> Blue Hat with full glass-break shatter ONLY on mode change
  const handleToggleHat = useCallback(
    (origin?: { x: number; y: number }) => {
      const nextHat: HatId = activeHat === 'red' ? 'blue' : 'red';
      setActiveHat(nextHat);
      try {
        localStorage.setItem(STORAGE_HAT_KEY, nextHat);
      } catch {
        // Ignore storage errors
      }
      if (!reducedMotion) {
        const x = origin?.x ?? window.innerWidth - 70;
        const y = origin?.y ?? 32;
        setShatterEvent({ id: Date.now() + Math.random(), x, y, intensity: 'full' });
        setScreenShaking(true);
        window.setTimeout(() => setScreenShaking(false), 390);
      }
    },
    [activeHat, reducedMotion]
  );

  const handleBootDone = useCallback(() => {
    setShowBoot(false);
  }, []);

  return (
    <div
      className={`relative min-h-screen bg-transparent text-off-white ${
        screenShaking ? 'screen-shake' : ''
      }`}
    >
      {/* Crisp 0/1 binary rain flowing in the background */}
      <MatrixRain hat={activeHat} />

      {/* Global Hat-colored cursor spotlight, trailing ring & click pulse */}
      <CyberCursor hat={activeHat} />

      {/* Glass break shatter canvas — ONLY triggered when switching Red Hat <-> Blue Hat */}
      <GlassShatter event={shatterEvent} hat={activeHat} />

      {/* Resume PDF modal */}
      <ResumeModal open={resumeOpen} activeHat={activeHat} onClose={() => setResumeOpen(false)} />

      {/* Skip-to-content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-[#E50914] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Short, skippable terminal boot sequence */}
      <AnimatePresence>
        {showBoot && <BootSequence onComplete={handleBootDone} />}
      </AnimatePresence>

      {/* Main Portfolio Experience (lands directly with no blocking modal) */}
      <Navbar
        activeHat={activeHat}
        onToggleHat={handleToggleHat}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="relative z-10">
        <Hero
          activeHat={activeHat}
          repoCount={repos.length}
          certCount={CERTIFICATIONS.length}
          awardCount={HACKATHONS_AWARDS.length}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ProjectsSection
          activeHat={activeHat}
          repos={repos}
          loading={loading}
          source={source}
          notice={notice}
          onRefresh={refresh}
        />

        <AwardsSection activeHat={activeHat} />

        <CertificationsSection activeHat={activeHat} />

        <ExperienceSection activeHat={activeHat} />

        <SkillsSection activeHat={activeHat} />

        <AboutSection activeHat={activeHat} onOpenResume={() => setResumeOpen(true)} />

        <ContactSection activeHat={activeHat} onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer activeHat={activeHat} onToggleHat={handleToggleHat} />
    </div>
  );
}

export default App;
