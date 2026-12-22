import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { getHatList } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface ProfileSelectorProps {
  activeHat: HatId;
  onSelect: (hat: HatId, origin?: { x: number; y: number }) => void;
  onSkip: (origin?: { x: number; y: number }) => void;
}

export function ProfileSelector({ activeHat, onSelect, onSkip }: ProfileSelectorProps) {
  const hats = getHatList();
  const [hoveredHat, setHoveredHat] = useState<HatId | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="fixed inset-0 z-40 flex min-h-screen flex-col items-center justify-center overflow-y-auto bg-[#0B0B0B]/98 px-5 py-12 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whos-watching-title"
    >
      {/* Top branding strip */}
      <div className="mb-10 flex w-full max-w-4xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-2xl tracking-wider text-[#E50914] sm:text-3xl">
            PRAVEEN<span className="text-off-white">.SEC</span>
          </span>
          <span className="hidden rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted sm:inline-block">
            Portfolio Stream
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => onSkip({ x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2 })}
          className="inline-flex items-center gap-1.5 rounded-card border border-white/20 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-off-white transition hover:border-white/50 hover:bg-white/10"
        >
          Skip
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="w-full max-w-3xl text-center"
      >
        <div className="mb-4 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141414] py-1 pl-1.5 pr-4">
            <img
              src={PROFILE_INFO.avatarPath}
              alt="Praveen S"
              className="h-8 w-8 rounded-full object-cover object-top ring-1 ring-white/25"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-off-white/85">
              Starring {PROFILE_INFO.name}
            </span>
          </div>
        </div>
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.26em] text-muted">
          Choose your security perspective
        </p>
        <h1
          id="whos-watching-title"
          className="font-display text-5xl tracking-wide text-off-white sm:text-6xl md:text-7xl"
        >
          Who&apos;s watching?
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
          Choose between Red Hat (Ethical Hacker) and Blue Hat (SOC Analyst) to re-theme the
          interface and prioritize matching projects, awards, and certifications.
        </p>

        {/* Two Hat profile cards (Red Hat & Blue Hat) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {hats.map((profile, idx) => {
            const isSelected = activeHat === profile.id;
            const isHovered = hoveredHat === profile.id;
            const emblem =
              profile.id === 'red' ? PROFILE_INFO.heroEmblems.red : PROFILE_INFO.heroEmblems.blue;

            return (
              <motion.button
                key={profile.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setHoveredHat(profile.id)}
                onMouseLeave={() => setHoveredHat(null)}
                onFocus={() => setHoveredHat(profile.id)}
                onBlur={() => setHoveredHat(null)}
                onClick={(e) =>
                  onSelect(profile.id, {
                    x: e.clientX || window.innerWidth / 2,
                    y: e.clientY || window.innerHeight / 2,
                  })
                }
                className="group perspective-1000 relative flex flex-col items-center rounded-card border bg-[#141414] p-6 text-center transition-all duration-300 sm:p-8"
                style={{
                  borderColor:
                    isHovered || isSelected ? profile.accent : 'rgba(255,255,255,0.1)',
                  boxShadow: isHovered
                    ? `0 22px 46px -14px ${profile.accentGlow}, 0 0 0 1px ${profile.accentSoft}`
                    : '0 10px 26px -14px rgba(0,0,0,0.85)',
                }}
              >
                {/* Avatar emblem */}
                <div
                  className="preserve-3d relative mb-5 flex h-36 w-full items-center justify-center rounded-card p-3 transition-transform duration-300 group-hover:[transform:rotateX(6deg)_rotateY(-6deg)]"
                  style={{
                    background: `radial-gradient(circle at 50% 42%, ${profile.accentSoft}, rgba(11,11,11,0.92) 78%)`,
                    border: `1px solid ${isHovered || isSelected ? profile.accent : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  <img
                    src={emblem}
                    alt={`${profile.name} — ${profile.badgeText}`}
                    className="h-full max-h-28 w-auto object-contain transition duration-300 group-hover:scale-105"
                    style={{ filter: `drop-shadow(0 8px 18px ${profile.accentGlow})` }}
                  />
                </div>

                <span
                  className="mb-1.5 rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest"
                  style={{
                    backgroundColor: profile.accentSoft,
                    color: profile.accent,
                  }}
                >
                  {profile.badgeText}
                </span>

                <h2 className="font-display text-3xl tracking-wide text-off-white sm:text-4xl">
                  {profile.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] leading-snug text-muted">
                  {profile.tagline}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-off-white/75 sm:text-sm">
                  {profile.description}
                </p>

                {isSelected && (
                  <span
                    className="mt-4 inline-block font-mono text-[10px] uppercase tracking-widest"
                    style={{ color: profile.accent }}
                  >
                    ● Active Lens
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-6">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            100% Ethical &amp; Educational Scope
          </span>
          <button
            type="button"
            onClick={(e) => onSkip({ x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2 })}
            className="font-mono text-xs uppercase tracking-wider text-off-white/80 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
          >
            Continue directly to portfolio (Recruiter fast-track)
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
