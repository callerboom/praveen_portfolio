import { motion } from 'framer-motion';
import { HAT_ORDER, HAT_PROFILES } from '../data/hats';
import type { HatId } from '../types/portfolio';

const FEATURED_PROJECTS = [
  {
    name: 'MailGuard',
    category: 'Email Security · Blue Team',
    description: 'A local-first email security platform with phishing scoring, encrypted OAuth token storage and audit logging.',
    role: 'Built the application workflow and security-focused features across the API and user interface.',
    stack: ['Python', 'FastAPI', 'React', 'SQLite', 'AES-256-GCM'],
    url: 'https://github.com/callerboom/mail_guard',
    hat: 'blue' as HatId,
  },
  {
    name: 'PatchShield',
    category: 'AI-assisted WAF · AppSec',
    description: 'An AI-assisted Web Application Firewall and virtual-patching gateway designed to help identify and block suspicious web requests.',
    role: 'Worked on the WAF gateway, request inspection flow and the project’s web interface.',
    stack: ['Python', 'FastAPI', 'React', 'Web Security'],
    url: 'https://github.com/callerboom/firewall',
    hat: 'blue' as HatId,
  },
  {
    name: 'QUANT — Post-Quantum Communication',
    category: 'Post-Quantum Cryptography · Security Research',
    description: 'A secure communication project exploring NIST post-quantum cryptography for protecting messages and exchanged data.',
    role: 'Worked on the secure communication workflow and integration of post-quantum cryptographic components.',
    stack: ['ML-KEM-768', 'AES-256-GCM', 'ML-DSA-65', 'Python'],
    url: 'https://github.com/callerboom/POST-QUANT-COMMUNICATION',
    hat: 'red' as HatId,
  },
];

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
        <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: activeProfile.accent }}>
          Practical Work · Featured Builds
        </p>
        <h2 className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl" data-text="SKILLS IN ACTION">
          SKILLS IN ACTION
        </h2>
        <p className="mt-1 text-sm text-muted">
          Selected projects demonstrating hands-on security engineering and development. No self-rated skill percentages.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {FEATURED_PROJECTS.map((project) => {
          const profile = HAT_PROFILES[project.hat];
          return (
            <motion.article
              key={project.name}
              whileHover={{ y: -4 }}
              className="flex h-full flex-col rounded-card border border-white/10 bg-[#161616] p-5 transition-colors hover:border-white/25"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: profile.accent }}>
                  {project.category}
                </span>
                <span className="rounded border border-white/10 px-2 py-1 font-mono text-[10px] text-muted">
                  {profile.shortName}
                </span>
              </div>
              <h3 className="font-display text-2xl tracking-wide text-off-white">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-off-white/75">{project.description}</p>
              <div className="mt-4 rounded border border-white/10 bg-black/20 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">My contribution</p>
                <p className="mt-1 text-xs leading-relaxed text-off-white/80">{project.role}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span key={item} className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-off-white/75">
                    {item}
                  </span>
                ))}
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-card border border-white/15 px-3 py-2 font-mono text-xs text-off-white transition hover:bg-white/10"
              >
                View source on GitHub ↗
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
