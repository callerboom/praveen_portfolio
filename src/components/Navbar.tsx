import { useEffect, useState } from 'react';
import { FileText, Menu, RefreshCw, X } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface NavbarProps {
  activeHat: HatId;
  onSwitchProfile: () => void;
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

export function Navbar({ activeHat, onSwitchProfile, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hat = HAT_PROFILES[activeHat];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-card border border-white/15 bg-[#141414]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-off-white transition hover:border-white/40 hover:bg-[#1E1E1E] sm:inline-flex"
            aria-label="Open Resume PDF"
          >
            <FileText className="h-3.5 w-3.5" style={{ color: hat.accent }} aria-hidden="true" />
            Resume
          </button>

          <button
            type="button"
            onClick={onSwitchProfile}
            className="inline-flex items-center gap-2 rounded-card border border-white/15 bg-[#141414]/90 px-2.5 py-1.5 text-xs font-medium text-off-white transition hover:border-white/35 hover:bg-[#1E1E1E] sm:px-3"
            aria-label={`Active profile: ${hat.name}. Switch profile`}
          >
            <img
              src={PROFILE_INFO.avatarPath}
              alt="Praveen S"
              className="h-6 w-6 rounded-sm object-cover object-top ring-1"
              style={{ '--tw-ring-color': hat.accent } as React.CSSProperties}
            />
            <span className="hidden font-mono text-[11px] uppercase tracking-wider sm:inline">
              {hat.shortName} Hat
            </span>
            <RefreshCw className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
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
              onClick={() => {
                setMobileOpen(false);
                onSwitchProfile();
              }}
              className="flex items-center justify-center gap-2 rounded-card border border-white/15 bg-[#141414] px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-off-white"
            >
              <RefreshCw className="h-3.5 w-3.5 text-muted" />
              Switch Hat
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
