import { Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface FooterProps {
  activeHat: HatId;
  onToggleHat: (origin?: { x: number; y: number }) => void;
}

export function Footer({ activeHat, onToggleHat }: FooterProps) {
  const hat = HAT_PROFILES[activeHat];
  const isBlue = activeHat === 'blue';
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080808]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-3">
            {/* Streaming-style "Rated: Ethical" badge */}
            <div className="inline-flex items-center overflow-hidden rounded border border-white/25 bg-[#141414] font-mono text-[11px] font-semibold uppercase tracking-wider">
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1"
                style={{ backgroundColor: hat.accent, color: hat.accentInk }}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Rated: Ethical
              </span>
              <span className="px-2.5 py-1 text-off-white/85">Authorized Scope Only</span>
            </div>
            <span className="font-mono text-xs text-muted">
              © {year} {PROFILE_INFO.name}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            All security projects, attack simulations, and research showcased on this portfolio are
            strictly ethical, educational, and intended for defensive learning and authorized
            testing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onToggleHat({
                x: e.clientX || rect.left + rect.width / 2,
                y: e.clientY || rect.top + rect.height / 2,
              });
            }}
            className="inline-flex items-center gap-2 rounded-card border border-white/15 bg-[#141414] px-3 py-2 font-mono text-xs text-off-white/90 transition hover:border-white/40 hover:bg-[#1E1E1E]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: isBlue ? '#E50914' : '#2F80ED' }}
              aria-hidden="true"
            />
            Switch to {isBlue ? 'Red Hat' : 'Blue Hat'}
          </button>
          <a
            href={`mailto:${PROFILE_INFO.email}`}
            aria-label="Email Praveen S via Gmail"
            className="flex h-9 w-9 items-center justify-center rounded-card border border-white/15 bg-[#141414] text-off-white/80 transition hover:border-amber-400/60 hover:text-amber-400"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Praveen S on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-card border border-white/15 bg-[#141414] text-off-white/80 transition hover:border-white/40 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Praveen S on LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-card border border-white/15 bg-[#141414] text-off-white/80 transition hover:border-[#2F80ED]/60 hover:text-[#2F80ED]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
