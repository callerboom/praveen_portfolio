import { FileText, Github, GraduationCap, Linkedin, Mail, MapPin, Target } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface AboutSectionProps {
  activeHat: HatId;
  onOpenResume: () => void;
}

export function AboutSection({ activeHat, onOpenResume }: AboutSectionProps) {
  const hat = HAT_PROFILES[activeHat];

  return (
    <section
      id="about"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mb-7 border-b border-white/10 pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hat.accent }}>
          Episode 1 · Origin Story
        </p>
        <h2
          className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
          data-text="ABOUT PRAVEEN"
        >
          ABOUT PRAVEEN
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Cinematic portrait poster */}
        <div
          className="group relative overflow-hidden rounded-card border bg-[#151515] shadow-card lg:col-span-4"
          style={{ borderColor: hat.accentSoft }}
        >
          <img
            src={PROFILE_INFO.avatarPath}
            alt="Portrait of Praveen S, Cyber Security student"
            loading="lazy"
            className="aspect-[3/4] h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/65 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: hat.accent }}>
                Lead · {hat.badgeText}
              </p>
              <p className="font-display text-2xl tracking-wide text-off-white">
                {PROFILE_INFO.name.toUpperCase()}
              </p>
            </div>
            <span className="rounded border border-white/20 bg-black/60 px-2 py-0.5 font-mono text-[10px] text-off-white/90 backdrop-blur-sm">
              @{PROFILE_INFO.handle}
            </span>
          </div>
        </div>

        {/* Main narrative + Education & Goals */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <article className="flex flex-1 flex-col justify-between rounded-card border border-white/10 bg-[#151515] p-6 shadow-card sm:p-8">
            <div>
              <span className="inline-block rounded bg-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-off-white">
                S01 · E01 · Bio
              </span>
              <p className="mt-4 text-base leading-relaxed text-off-white/90 sm:text-lg">
                {PROFILE_INFO.bio}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {hat.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded border px-2.5 py-1 font-mono text-[11px]"
                    style={{
                      borderColor: hat.accentSoft,
                      backgroundColor: 'rgba(11,11,11,0.65)',
                      color: hat.accent,
                    }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-card border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-off-white transition hover:border-amber-400/60 hover:bg-amber-400/15"
              >
                <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
                Gmail
              </a>
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-card border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-off-white transition hover:border-[#2F80ED]/60 hover:bg-[#2F80ED]/15"
              >
                <Linkedin className="h-4 w-4 text-[#2F80ED]" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-card border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-off-white transition hover:border-white/45 hover:bg-white/15"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-card px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition hover:opacity-90"
                style={{ backgroundColor: hat.accent, color: hat.accentInk }}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Resume
              </button>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-card border border-white/10 bg-[#151515] p-6 shadow-card">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <GraduationCap className="h-4 w-4" style={{ color: hat.accent }} aria-hidden="true" />
                Education
              </div>
              <h3 className="font-display text-2xl tracking-wide text-off-white">
                {PROFILE_INFO.degree}
              </h3>
              <p className="mt-1 text-sm text-off-white/85">
                {PROFILE_INFO.college} · CGPA {PROFILE_INFO.cgpa}
              </p>
              <p className="mt-2 border-t border-white/10 pt-2 text-xs text-off-white/75">
                <strong className="text-off-white/90">{PROFILE_INFO.hsc.title}</strong> ({PROFILE_INFO.hsc.date}) — {PROFILE_INFO.hsc.score}
                <span className="block text-muted">{PROFILE_INFO.hsc.school}</span>
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE_INFO.location} · {PROFILE_INFO.activities[0]}
              </p>
            </div>

            <div
              className="rounded-card border bg-[#151515] p-6 shadow-card"
              style={{ borderColor: hat.accentSoft }}
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <Target className="h-4 w-4" style={{ color: hat.accent }} aria-hidden="true" />
                What I&apos;m Looking For
              </div>
              <p className="text-sm leading-relaxed text-off-white/85 sm:text-[15px]">
                {PROFILE_INFO.lookingFor}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
