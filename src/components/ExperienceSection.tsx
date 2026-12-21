import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { EXPERIENCE } from '../data/portfolio';
import type { ExperienceItem, HatId } from '../types/portfolio';

interface ExperienceSectionProps {
  activeHat: HatId;
}

export function ExperienceSection({ activeHat }: ExperienceSectionProps) {
  const hat = HAT_PROFILES[activeHat];
  const [previewItem, setPreviewItem] = useState<ExperienceItem | null>(null);

  return (
    <section
      id="experience"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mb-6 border-b border-white/10 pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hat.accent }}>
          Featured Role · Leadership &amp; Outreach
        </p>
        <h2
          className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
          data-text="EXPERIENCE"
        >
          EXPERIENCE
        </h2>
      </div>

      <div className="grid gap-5">
        {EXPERIENCE.map((item) => (
          <article
            key={item.id}
            className="relative overflow-hidden rounded-card border border-white/10 bg-[#151515] p-6 shadow-card transition hover:border-white/25 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1"
              style={{ backgroundColor: hat.accent }}
            />
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-off-white">
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    via {item.via}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.date}
                  </span>
                </div>
                <h3 className="font-display text-3xl tracking-wide text-off-white sm:text-4xl">
                  {item.role} — <span style={{ color: hat.accent }}>{item.organization}</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-off-white/80 sm:text-base">
                  {item.description}
                </p>
                {item.credentialId && (
                  <p className="mt-3 font-mono text-xs text-muted">
                    Certificate Number:{' '}
                    <span className="text-off-white/90">{item.credentialId}</span>
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {item.certificateImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="inline-flex items-center gap-1.5 rounded-card border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-off-white transition hover:border-white/45 hover:bg-white/15"
                    >
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      View Certificate
                    </button>
                  )}
                  {item.verifyUrl && (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-card border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-off-white transition hover:border-white/45 hover:bg-white/15"
                    >
                      Verify Selection
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {item.certificateImage && (
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="group relative w-full max-w-[260px] shrink-0 overflow-hidden rounded-card border border-white/15 bg-[#0D0D0D] transition hover:border-white/45"
                  aria-label={`Open ${item.role} certificate`}
                >
                  <img
                    src={item.certificateImage}
                    alt={`${item.role} at ${item.organization} selection certificate`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {previewItem?.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Experience certificate preview"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-card border border-white/15 bg-[#121212] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-display text-2xl text-off-white">
                  {previewItem.role} — {previewItem.organization}
                </h3>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close certificate preview"
                  className="rounded-full border border-white/15 p-2 text-off-white/80 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={previewItem.certificateImage}
                alt={`${previewItem.role} at ${previewItem.organization} certificate`}
                className="w-full rounded border border-white/10 object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
