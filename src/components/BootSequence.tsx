import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { prefix: '[ OK ]', text: 'Initializing portfolio runtime · node/vite static bundle', delay: 80 },
  { prefix: '[ OK ]', text: 'Verifying ethical scope :: WHITE-HAT MODE ENABLED', delay: 420 },
  { prefix: '[SYNC]', text: 'Mounting callerboom GitHub stream & credential vault', delay: 820 },
  { prefix: '[ OK ]', text: 'Loading 4 Hat profiles (Red · Blue · Grey · White)', delay: 1220 },
  { prefix: '[LIVE]', text: 'Stream ready — welcome to PRAVEEN S', delay: 1620 },
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers: number[] = [];

    BOOT_LINES.forEach((line, idx) => {
      if (idx === 0) return;
      timers.push(window.setTimeout(() => setVisibleCount(idx + 1), line.delay));
    });

    // Complete automatically under 2.4s (well under the 3s max)
    timers.push(window.setTimeout(onComplete, 2250));

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  const progress = Math.round((visibleCount / BOOT_LINES.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0B] px-6"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="w-full max-w-xl rounded-card border border-white/10 bg-[#111111] p-6 shadow-2xl sm:p-8">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E50914]" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-xs text-muted">
              callerboom@sec-node:~$ ./launch_portfolio
            </span>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className="rounded border border-white/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-off-white transition hover:border-white/40 hover:bg-white/10"
          >
            Skip
          </button>
        </div>

        <div className="space-y-2.5 font-mono text-xs sm:text-sm">
          {BOOT_LINES.slice(0, visibleCount).map((line, i) => (
            <motion.div
              key={line.text}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-2.5"
            >
              <span
                className={
                  line.prefix === '[LIVE]'
                    ? 'shrink-0 font-semibold text-[#E50914]'
                    : line.prefix === '[SYNC]'
                      ? 'shrink-0 text-[#2F80ED]'
                      : 'shrink-0 text-emerald-400'
                }
              >
                {line.prefix}
              </span>
              <span className="text-off-white/90">
                {line.text}
                {i === visibleCount - 1 && (
                  <span className="animate-cursor ml-1 inline-block h-3.5 w-2 bg-off-white align-middle" />
                )}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-muted">
            <span>BOOT SEQUENCE</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-[#E50914]"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
