import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface NavbarProps {
  activeHat: HatId;
  onToggleHat: (origin?: { x: number; y: number }) => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Awards', href: '#awards' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ activeHat, onToggleHat, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hat = HAT_PROFILES[activeHat];
  const isBlue = activeHat === 'blue';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleHat({
      x: e.clientX || rect.left + rect.width / 2,
      y: e.clientY || rect.top + rect.height / 2,
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#0B0B0B]/92 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0B0B0B]/92 via-[#0B0B0B]/45 to-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2 focus:outline-none"
          aria-label="Praveen S portfolio home"
        >
          <span
            className="font-display text-2xl tracking-wider transition-colors duration-200 sm:text-3xl"
            style={{ color: hat.accent }}
          >
            PRAVEEN
            <span className="text-off-white">.SEC</span>
          </span>
          <span className="hidden rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted xl:inline-block">
            {hat.badgeText}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-off-white/80 transition hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls: Resume + Sleek Dark/Light-style Red/Blue Hat Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-card border border-white/15 bg-[#141414]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-off-white transition hover:border-white/40 hover:bg-[#1E1E1E] sm:inline-flex"
            aria-label="Open Resume PDF"
          >
            <FileText className="h-3.5 w-3.5" style={{ color: hat.accent }} aria-hidden="true" />
            Resume
          </button>

          {/* Compact pill toggle switch (Red Hat <-> Blue Hat) */}
          <button
            type="button"
            role="switch"
            aria-checked={isBlue}
            onClick={handleToggle}
            aria-label={`Switch mode (currently ${hat.name}: ${hat.badgeText}). Click to switch to ${
              isBlue ? 'Red Hat' : 'Blue Hat'
            }`}
            title={`Switch to ${isBlue ? 'Red Hat (Ethical Hacker)' : 'Blue Hat (SOC Analyst)'}`}
            className="relative inline-flex h-8 w-[64px] shrink-0 items-center rounded-full border bg-[#141414]/95 p-0.5 transition-colors duration-300 hover:bg-[#1D1D1D]"
            style={{
              borderColor: hat.accentSoft,
              boxShadow: `0 0 14px -4px ${hat.accentGlow}`,
            }}
          >
            {/* Background labels */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-2 font-mono text-[9px] font-bold transition-opacity duration-200 ${
                isBlue ? 'opacity-65 text-[#E50914]' : 'opacity-0'
              }`}
            >
              R
            </span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-2 font-mono text-[9px] font-bold transition-opacity duration-200 ${
                isBlue ? 'opacity-0' : 'opacity-65 text-[#2F80ED]'
              }`}
            >
              B
            </span>

            {/* Sliding glowing knob with crisp mini portrait / colored indicator */}
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 520, damping: 32 }}
              className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full ${
                isBlue ? 'ml-auto' : 'mr-auto'
              }`}
              style={{
                backgroundColor: hat.accent,
                boxShadow: `0 0 10px ${hat.accentGlow}`,
              }}
            >
              <img
                src={PROFILE_INFO.avatarPath}
                alt=""
                className="h-5 w-5 rounded-full object-cover object-top"
              />
            </motion.span>
          </button>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-card border border-white/15 bg-[#141414]/90 text-off-white transition hover:bg-[#1E1E1E] md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0B]/98 px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-card px-3 py-2.5 text-sm font-medium text-off-white/90 transition hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 rounded-card border border-white/15 bg-[#141414] px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-off-white"
            >
              <FileText className="h-3.5 w-3.5" style={{ color: hat.accent }} />
              Resume
            </button>
            <button
              type="button"
              onClick={(e) => {
                setMobileOpen(false);
                handleToggle(e);
              }}
              className="flex items-center justify-center gap-2 rounded-card border px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-off-white"
              style={{
                borderColor: hat.accentSoft,
                backgroundColor: '#141414',
              }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: isBlue ? '#E50914' : '#2F80ED' }}
              />
              {isBlue ? 'Red Hat' : 'Blue Hat'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
