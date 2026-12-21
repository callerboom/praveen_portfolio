import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Image as ImageIcon, Trophy, Users, X } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { HACKATHONS_AWARDS } from '../data/portfolio';
import type { HackathonAward, HatId } from '../types/portfolio';
import { sortByHat } from '../utils/hatClassifier';
import { ContentRow } from './ContentRow';
import { TiltCard } from './TiltCard';

interface GalleryImageProps {
  src: string;
  alt: string;
  caption: string;
}

function GalleryPhoto({ src, alt, caption }: GalleryImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="overflow-hidden rounded-card border border-white/10 bg-[#141414]">
      {failed ? (
        <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#181818] px-4 text-center">
          <ImageIcon className="mb-2 h-8 w-8 text-muted" aria-hidden="true" />
          <p className="font-mono text-xs text-off-white/80">Photo slot ready</p>
          <p className="mt-1 font-mono text-[10px] text-muted">{src.replace('./', '/public/')}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="aspect-[4/3] w-full object-cover"
        />
      )}
      <figcaption className="border-t border-white/10 px-3 py-2 font-mono text-[11px] text-off-white/80">
        {caption}
      </figcaption>
    </figure>
  );
}

interface AwardsSectionProps {
  activeHat: HatId;
}

export function AwardsSection({ activeHat }: AwardsSectionProps) {
  const hat = HAT_PROFILES[activeHat];
  const sorted = sortByHat(HACKATHONS_AWARDS, activeHat);
  const [galleryAward, setGalleryAward] = useState<HackathonAward | null>(null);

  return (
    <section
      id="awards"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mb-6 border-b border-white/10 pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hat.accent }}>
          Trending Now · Competitions &amp; Recognition
        </p>
        <h2
          className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
          data-text="HACKATHONS & AWARDS"
        >
          HACKATHONS &amp; AWARDS
        </h2>
      </div>

      <ContentRow
        title="Season Highlights"
        subtitle="National hackathons, symposium wins, and competitive logic awards"
        badge={`${sorted.length} entries`}
      >
        {sorted.map((item, idx) => {
          const isMatch = item.hats.includes(activeHat);
          const isWinner = item.badge.toLowerCase().includes('prize') || item.badge.toLowerCase().includes('champion');

          return (
            <TiltCard key={item.id} className="w-[300px] shrink-0 snap-start sm:w-[345px]">
              <article
                className={`flex h-full flex-col justify-between rounded-card border bg-[#161616] p-5 shadow-card transition-all duration-300 hover:bg-[#1C1C1C] hover:shadow-card-hover ${
                  isMatch ? 'border-white/20' : 'border-white/10'
                }`}
              >
                <div>
                  {/* Real photo / certificate preview strip */}
                  {item.galleryImages && item.galleryImages[0] && (
                    <button
                      type="button"
                      onClick={() => setGalleryAward(item)}
                      className="group/thumb relative mb-3.5 block h-36 w-full overflow-hidden rounded border border-white/10 bg-[#0D0D0D] text-left"
                      aria-label={`Open photos for ${item.title}`}
                    >
                      <img
                        src={item.galleryImages[0].src}
                        alt={item.galleryImages[0].alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-300 group-hover/thumb:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-off-white backdrop-blur-sm">
                        <ImageIcon className="h-3 w-3" aria-hidden="true" />
                        {item.galleryImages.length > 1
                          ? `${item.galleryImages.length} photos`
                          : 'View cert'}
                      </span>
                    </button>
                  )}

                  <div className="mb-3 flex items-start justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: isWinner ? hat.accent : 'rgba(255,255,255,0.08)',
                        color: isWinner ? hat.accentInk : '#F2F2F2',
                      }}
                    >
                      {isWinner ? (
                        <Trophy className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Award className="h-3 w-3" aria-hidden="true" />
                      )}
                      {item.badge}
                    </span>

                    <span className="font-display text-3xl leading-none text-white/15">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {item.eventType}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight tracking-wide text-off-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-off-white/85">{item.organizer}</p>

                  <p className="mt-3 text-xs leading-relaxed text-off-white/75 sm:text-[13px]">
                    {item.description}
                  </p>

                  {(item.team || item.problemStatement) && (
                    <div className="mt-3 space-y-1 rounded border border-white/10 bg-black/40 p-2.5 font-mono text-[11px]">
                      {item.team && (
                        <div className="flex items-center gap-1.5 text-off-white/90">
                          <Users className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                          <span>Team: {item.team}</span>
                        </div>
                      )}
                      {item.problemStatement && (
                        <div className="text-muted">
                          Problem: <span className="text-off-white/85">{item.problemStatement}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.date}
                  </span>

                  <div className="flex items-center gap-2">
                    {item.galleryImages && item.galleryImages.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setGalleryAward(item)}
                        className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-off-white transition hover:border-white/50 hover:bg-white/15"
                      >
                        <ImageIcon className="h-3 w-3" aria-hidden="true" />
                        Photos
                      </button>
                    )}
                    {item.verifyUrl && (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] underline decoration-white/30 underline-offset-4 hover:text-white"
                        style={{ color: hat.accent === '#F5F5F5' ? '#F5F5F5' : hat.accent }}
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          );
        })}
      </ContentRow>

      {/* Optional Techfinix'26 Photo Gallery Modal */}
      <AnimatePresence>
        {galleryAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGalleryAward(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-card border border-white/15 bg-[#121212] p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span
                    className="font-mono text-[11px] uppercase tracking-widest"
                    style={{ color: hat.accent }}
                  >
                    Event Gallery · {galleryAward.date}
                  </span>
                  <h3 id="gallery-modal-title" className="mt-1 font-display text-3xl text-off-white">
                    {galleryAward.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGalleryAward(null)}
                  aria-label="Close gallery"
                  className="rounded-full border border-white/15 p-2 text-off-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {galleryAward.galleryImages?.map((img) => (
                  <GalleryPhoto key={img.src} src={img.src} alt={img.alt} caption={img.caption} />
                ))}
              </div>
              <p className="mt-4 font-mono text-[11px] text-muted">
                Verified event photos and certificates extracted directly from your uploaded portfolio packet.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
