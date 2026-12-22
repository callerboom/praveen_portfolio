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
import { ProfileSelector } from './components/ProfileSelector';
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
  const [storedInitial] = useState<HatId | null>(() => readStoredHat());
  const [activeHat, setActiveHat] = useState<HatId>(storedInitial ?? 'red');
  const [showBoot, setShowBoot] = useState<boolean>(() => !reducedMotion);
  const [showProfilePicker, setShowProfilePicker] = useState<boolean>(() => !storedInitial);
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
    if (reducedMotion || showBoot || showProfilePicker) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, showBoot, showProfilePicker]);

  const triggerShatter = useCallback(
    (origin?: { x: number; y: number }, intensity: 'full' | 'mini' = 'full') => {
      if (reducedMotion) return;
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      setShatterEvent({ id: Date.now() + Math.random(), x, y, intensity });
      if (intensity === 'full') {
        setScreenShaking(true);
        window.setTimeout(() => setScreenShaking(false), 400);
      }
    },
    [reducedMotion]
  );

  const handleSelectHat = useCallback(
    (hat: HatId, origin?: { x: number; y: number }) => {
      setActiveHat(hat);
      try {
        localStorage.setItem(STORAGE_HAT_KEY, hat);
      } catch {
        // Ignore storage errors
      }
      triggerShatter(origin, 'full');
      setShowProfilePicker(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [triggerShatter]
  );

  const handleSkipPicker = useCallback(
    (origin?: { x: number; y: number }) => {
      triggerShatter(origin, 'full');
      setShowProfilePicker(false);
    },
    [triggerShatter]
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

      {/* Glass break shatter canvas overlay */}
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

      {/* "Who's watching?" Hat profile selector */}
      <AnimatePresence>
        {!showBoot && showProfilePicker && (
          <ProfileSelector
            activeHat={activeHat}
            onSelect={handleSelectHat}
            onSkip={handleSkipPicker}
          />
        )}
      </AnimatePresence>

      {/* Main Portfolio Experience */}
      <Navbar
        activeHat={activeHat}
        onSwitchProfile={() => setShowProfilePicker(true)}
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
          onCardClick={(origin) => triggerShatter(origin, 'mini')}
        />

        <AwardsSection activeHat={activeHat} />

        <CertificationsSection activeHat={activeHat} />

        <ExperienceSection activeHat={activeHat} />

        <SkillsSection activeHat={activeHat} />

        <AboutSection activeHat={activeHat} onOpenResume={() => setResumeOpen(true)} />

        <ContactSection activeHat={activeHat} onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer activeHat={activeHat} onSwitchProfile={() => setShowProfilePicker(true)} />
    </div>
  );
}

export default App;
