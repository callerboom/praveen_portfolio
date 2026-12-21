import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { CERTIFICATIONS } from '../data/portfolio';
import type { CertificateItem, HatId } from '../types/portfolio';
import { sortByHat } from '../utils/hatClassifier';
import { ContentRow } from './ContentRow';
import { TiltCard } from './TiltCard';

interface CertificationsSectionProps {
  activeHat: HatId;
}

export function CertificationsSection({ activeHat }: CertificationsSectionProps) {
  const hat = HAT_PROFILES[activeHat];
  const sorted = sortByHat(CERTIFICATIONS, activeHat);
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="certifications"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mb-6 border-b border-white/10 pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hat.accent }}>
          Continue Watching · Verified Learning
        </p>
        <h2
          className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
          data-text="CERTIFICATIONS"
        >
          CERTIFICATIONS
        </h2>
        <p className="mt-1 text-sm text-muted">
          Click any card to inspect the credential image, ID, and verification link.
        </p>
      </div>

      <ContentRow
        title="Credentials & Badges"
        subtitle={`Sorted for the ${hat.name} perspective`}
        badge={`${sorted.length} total`}
      >
        {sorted.map((cert) => {
          const isMatch = cert.hats.includes(activeHat);
          return (
            <TiltCard key={cert.id} className="w-[275px] shrink-0 snap-start sm:w-[310px]">
              <button
                type="button"
                onClick={() => setSelected(cert)}
                className={`group flex h-full w-full flex-col justify-between rounded-card border bg-[#161616] p-4 text-left shadow-card transition-all duration-300 hover:bg-[#1D1D1D] hover:shadow-card-hover ${
                  isMatch ? 'border-white/20' : 'border-white/10'
                }`}
              >
                <div>
                  {/* Card thumbnail header with real certificate/badge image */}
                  <div
                    className="relative mb-3.5 h-36 overflow-hidden rounded border border-white/10 bg-[#0D0D0D]"
                    style={{
                      background: `linear-gradient(135deg, ${cert.accentTone}28 0%, rgba(11,11,11,0.96) 80%)`,
                    }}
                  >
                    <img
                      src={cert.imagePath}
                      alt={`${cert.title} — ${cert.issuer}`}
                      loading="lazy"
                      className={`h-full w-full transition duration-300 group-hover:scale-105 ${
                        cert.kind === 'badge' ? 'object-contain p-2' : 'object-cover object-top'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    />
                    <div className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 backdrop-blur-sm">
                      {cert.kind === 'badge' ? (
                        <BadgeCheck className="h-4 w-4 text-off-white" aria-hidden="true" />
                      ) : (
                        <Award className="h-4 w-4 text-off-white" aria-hidden="true" />
                      )}
                    </div>
                    <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-off-white backdrop-blur-sm">
                      {cert.issuer}
                    </span>
                  </div>

                  {/* Netflix progress bar aesthetic */}
                  <div className="mb-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: isMatch ? '100%' : '68%',
                        backgroundColor: isMatch ? hat.accent : 'rgba(255,255,255,0.45)',
                      }}
                    />
                  </div>

                  <h3 className="line-clamp-2 font-display text-xl leading-snug tracking-wide text-off-white transition group-hover:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-off-white/80">
                      <Calendar className="h-3 w-3 text-muted" aria-hidden="true" />
                      {cert.date}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted transition group-hover:text-off-white">
                      Inspect →
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {cert.hats.map((hId) => {
                      const p = HAT_PROFILES[hId];
                      return (
                        <span
                          key={hId}
                          className="rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                          style={{
                            backgroundColor: p.accentSoft,
                            color: hId === 'white' ? '#F5F5F5' : p.accent,
                          }}
                        >
                          {p.shortName}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </button>
            </TiltCard>
          );
        })}
      </ContentRow>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-card border border-white/15 bg-[#121212] p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span
                    className="font-mono text-[11px] uppercase tracking-widest"
                    style={{ color: hat.accent }}
                  >
                    {selected.issuer} · {selected.kind === 'badge' ? 'Digital Badge' : 'Certificate'}
                  </span>
                  <h3 id="cert-modal-title" className="mt-1 font-display text-3xl text-off-white">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                  className="rounded-full border border-white/15 p-2 text-off-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image preview with styled fallback */}
              <div className="overflow-hidden rounded-card border border-white/10 bg-[#0B0B0B]">
                {!imgFailed ? (
                  <img
                    src={selected.imagePath}
                    alt={`${selected.title} issued by ${selected.issuer}`}
                    onError={() => setImgFailed(true)}
                    className="max-h-[420px] w-full object-contain"
                  />
                ) : (
                  <div
                    className="flex min-h-[260px] flex-col items-center justify-center p-8 text-center"
                    style={{
                      background: `radial-gradient(circle at 50% 25%, ${selected.accentTone}28, #0B0B0B 75%)`,
                    }}
                  >
                    <ShieldCheck className="mb-3 h-12 w-12 text-off-white/90" aria-hidden="true" />
                    <p className="font-mono text-xs uppercase tracking-widest text-muted">
                      {selected.issuer}
                    </p>
                    <p className="mt-2 max-w-md font-display text-2xl tracking-wide text-off-white">
                      {selected.title}
                    </p>
                    <p className="mt-2 font-mono text-xs text-off-white/75">
                      Awarded to <span className="text-white">Praveen S</span> · {selected.date}
                    </p>
                    {selected.credentialId && (
                      <p className="mt-3 rounded border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-off-white/90">
                        Credential ID: {selected.credentialId}
                      </p>
                    )}
                    <p className="mt-4 font-mono text-[10px] text-muted">
                      To display the scanned image, place it at{' '}
                      <code className="text-off-white/80">
                        {selected.imagePath.replace('./', 'public/')}
                      </code>
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded border border-white/10 bg-[#181818] p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Issued
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-off-white">{selected.date}</div>
                </div>
                <div className="rounded border border-white/10 bg-[#181818] p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Credential ID
                  </div>
                  <div className="mt-0.5 truncate font-mono text-xs text-off-white">
                    {selected.credentialId ?? 'Badge / Issued record'}
                  </div>
                </div>
                <div className="rounded border border-white/10 bg-[#181818] p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Validity
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-off-white">
                    {selected.expires ? `Exp: ${selected.expires}` : 'No expiry listed'}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-off-white/80">{selected.summary}</p>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                {selected.verifyUrl && (
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-card px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: hat.accent,
                      color: hat.accentInk,
                    }}
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-card border border-white/20 px-4 py-2 text-xs font-medium text-off-white hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
