import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { getHatList } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';
import { HatIcon } from './HatIcon';

interface ProfileSelectorProps {
  activeHat: HatId;
  onSelect: (hat: HatId) => void;
  onSkip: () => void;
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
      <div className="mb-10 flex w-full max-w-5xl items-center justify-between">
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
          onClick={onSkip}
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
        className="w-full max-w-5xl text-center"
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
          Pick a Hat profile to re-theme the interface and prioritize the projects, hackathons, and
          certifications relevant to your lens.
        </p>

        {/* Four Hat profile cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {hats.map((profile, idx) => {
            const isSelected = activeHat === profile.id;
            const isHovered = hoveredHat === profile.id;
            return (
              <motion.button
                key={profile.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setHoveredHat(profile.id)}
                onMouseLeave={() => setHoveredHat(null)}
                onFocus={() => setHoveredHat(profile.id)}
                onBlur={() => setHoveredHat(null)}
                onClick={() => onSelect(profile.id)}
                className="group perspective-1000 relative flex flex-col items-center rounded-card border bg-[#141414] p-5 text-center transition-all duration-300 sm:p-6"
                style={{
                  borderColor:
                    isHovered || isSelected ? profile.accent : 'rgba(255,255,255,0.1)',
                  boxShadow: isHovered
                    ? `0 22px 46px -14px ${profile.accentGlow}, 0 0 0 1px ${profile.accentSoft}`
                    : '0 10px 26px -14px rgba(0,0,0,0.85)',
                }}
              >
                {/* Avatar square */}
                <div
                  className="preserve-3d relative mb-4 flex h-28 w-28 items-center justify-center rounded-card transition-transform duration-300 group-hover:[transform:rotateX(8deg)_rotateY(-8deg)] sm:h-32 sm:w-32"
                  style={{
                    background: `radial-gradient(circle at 50% 38%, ${profile.accentSoft}, rgba(11,11,11,0.92) 76%)`,
                    border: `1px solid ${isHovered || isSelected ? profile.accent : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  <motion.div
                    animate={
                      isHovered
                        ? { rotateY: [0, 14, -14, 0], y: -4 }
                        : { rotateY: 0, y: 0 }
                    }
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                  >
                    <HatIcon hat={profile.id} size={90} />
                  </motion.div>
                </div>

                <span
                  className="mb-1.5 rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest"
                  style={{
                    backgroundColor: profile.accentSoft,
                    color: profile.id === 'white' ? '#F5F5F5' : profile.accent,
                  }}
                >
                  {profile.badgeText}
                </span>

                <h2 className="font-display text-2xl tracking-wide text-off-white sm:text-3xl">
                  {profile.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] leading-snug text-muted">
                  {profile.tagline}
                </p>
                <p className="mt-2.5 hidden text-xs leading-relaxed text-off-white/75 sm:block">
                  {profile.description}
                </p>

                {isSelected && (
                  <span
                    className="mt-3 inline-block font-mono text-[10px] uppercase tracking-widest"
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
            onClick={onSkip}
            className="font-mono text-xs uppercase tracking-wider text-off-white/80 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
          >
            Continue directly to portfolio (Recruiter fast-track)
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
