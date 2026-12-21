import { motion } from 'framer-motion';
import { HAT_ORDER, HAT_PROFILES } from '../data/hats';
import { SKILLS } from '../data/portfolio';
import type { HatId, SkillItem } from '../types/portfolio';

function RadialSkill({ skill }: { skill: SkillItem }) {
  const hat = HAT_PROFILES[skill.hat];
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - skill.level / 100);

  return (
    <div className="group flex items-center gap-4 rounded-card border border-white/10 bg-[#161616] p-4 transition duration-200 hover:border-white/25 hover:bg-[#1D1D1D]">
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 68 68" aria-hidden="true">
          <circle
            cx="34"
            cy="34"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="4.5"
          />
          <motion.circle
            cx="34"
            cy="34"
            r={radius}
            fill="none"
            stroke={hat.accent}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </svg>
        <span className="font-mono text-xs font-semibold text-off-white">{skill.level}%</span>
      </div>

      <div className="min-w-0">
        <span
          className="font-mono text-[10px] uppercase tracking-wider"
          style={{ color: hat.id === 'white' ? '#E5E5E5' : hat.accent }}
        >
          {skill.category}
        </span>
        <h3 className="truncate text-sm font-bold text-off-white sm:text-base">{skill.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted">{skill.note}</p>
      </div>
    </div>
  );
}

interface SkillsSectionProps {
  activeHat: HatId;
}

export function SkillsSection({ activeHat }: SkillsSectionProps) {
  const activeProfile = HAT_PROFILES[activeHat];
  const orderedHats: HatId[] = [activeHat, ...HAT_ORDER.filter((id) => id !== activeHat)];

  return (
    <section
      id="skills"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mb-7 border-b border-white/10 pb-4">
        <p
          className="font-mono text-xs uppercase tracking-[0.22em]"
          style={{ color: activeProfile.accent }}
        >
          Genres · Capabilities by Hat Colour
        </p>
        <h2
          className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
          data-text="SKILLS"
        >
          SKILLS
        </h2>
        <p className="mt-1 text-sm text-muted">
          Core security and engineering domains grouped by hat perspective. Rings reflect relative
          hands-on focus across projects and coursework.
        </p>
      </div>

      <div className="space-y-8">
        {orderedHats.map((hatId) => {
          const profile = HAT_PROFILES[hatId];
          const group = SKILLS.filter((s) => s.hat === hatId);
          if (group.length === 0) return null;

          return (
            <div key={hatId}>
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: profile.accent }}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl tracking-wide text-off-white">
                  {profile.name}
                </h3>
                <span className="font-mono text-xs text-muted">{profile.tagline}</span>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((skill) => (
                  <RadialSkill key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
