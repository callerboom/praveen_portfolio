import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface ResumeModalProps {
  open: boolean;
  activeHat: HatId;
  onClose: () => void;
}

export function ResumeModal({ open, activeHat, onClose }: ResumeModalProps) {
  const hat = HAT_PROFILES[activeHat];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-card border border-white/15 bg-[#121212] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5" style={{ color: hat.accent }} aria-hidden="true" />
                <div>
                  <h2 id="resume-modal-title" className="font-display text-2xl tracking-wide text-off-white">
                    {PROFILE_INFO.name.toUpperCase()} — RESUME
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_INFO.resumePath}
                  download="Praveen_S_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-card px-3.5 py-2 font-mono text-xs font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: hat.accent, color: hat.accentInk }}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>
                <a
                  href={PROFILE_INFO.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-card border border-white/20 px-3 py-2 font-mono text-xs text-off-white transition hover:bg-white/10"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Open
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-full border border-white/15 p-2 text-off-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#1b1b1b]">
              <iframe
                src={PROFILE_INFO.resumePath}
                title="Praveen S Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
