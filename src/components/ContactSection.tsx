import { useState } from 'react';
import { Check, FileText, Github, Linkedin, Mail, Send, Terminal } from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import { PROFILE_INFO } from '../data/portfolio';
import type { HatId } from '../types/portfolio';

interface ContactSectionProps {
  activeHat: HatId;
  onOpenResume: () => void;
}

export function ContactSection({ activeHat, onOpenResume }: ContactSectionProps) {
  const hat = HAT_PROFILES[activeHat];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('ERR: All fields (name, email, message) are required.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nActive Lens: ${hat.name}\n\n${message.trim()}`
    );

    setStatus('sent');
    if (PROFILE_INFO.emailIsPlaceholder) {
      setFeedback(
        'OK: Message draft prepared locally. Replace PROFILE_INFO.email in src/data/portfolio.ts to enable direct mailto dispatch, or reach out via LinkedIn!'
      );
    } else {
      window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
      setFeedback('OK: Opening your email client with the message draft ready.');
    }
  };

  return (
    <section
      id="contact"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 pb-20 sm:px-8 lg:px-12"
    >
      <div className="mb-7 border-b border-white/10 pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hat.accent }}>
          Next Episode · Connect
        </p>
        <h2
          className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
          data-text="CONTACT"
        >
          CONTACT
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct links */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="rounded-card border border-white/10 bg-[#151515] p-6">
            <h3 className="font-display text-2xl tracking-wide text-off-white">
              Direct Channels
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Open to Cyber Security internships, graduate roles, hackathon collaborations, and
              responsible research discussions.
            </p>

            <div className="mt-5 space-y-3">
              {/* Gmail — clean label only, redirects on click */}
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                aria-label="Send an email via Gmail"
                className="flex items-center justify-between gap-3 rounded-card border border-white/15 bg-black/40 p-4 transition hover:border-amber-400/60 hover:bg-amber-400/10"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span className="font-mono text-sm font-semibold uppercase tracking-wider text-off-white">
                    Gmail
                  </span>
                </div>
                <span className="font-mono text-sm text-muted">→</span>
              </a>

              {/* LinkedIn — clean label only, redirects on click */}
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile"
                className="flex items-center justify-between gap-3 rounded-card border border-white/15 bg-black/40 p-4 transition hover:border-[#2F80ED]/60 hover:bg-[#2F80ED]/10"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="h-5 w-5 shrink-0 text-[#2F80ED]" aria-hidden="true" />
                  <span className="font-mono text-sm font-semibold uppercase tracking-wider text-off-white">
                    LinkedIn
                  </span>
                </div>
                <span className="font-mono text-sm text-muted">→</span>
              </a>

              {/* GitHub — clean label only, redirects on click */}
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open GitHub profile"
                className="flex items-center justify-between gap-3 rounded-card border border-white/15 bg-black/40 p-4 transition hover:border-white/40 hover:bg-white/10"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-5 w-5 shrink-0 text-off-white" aria-hidden="true" />
                  <span className="font-mono text-sm font-semibold uppercase tracking-wider text-off-white">
                    GitHub
                  </span>
                </div>
                <span className="font-mono text-sm text-muted">→</span>
              </a>

              {/* Resume — clean label only, opens preview & download */}
              <button
                type="button"
                onClick={onOpenResume}
                aria-label="View or download Resume PDF"
                className="flex w-full items-center justify-between gap-3 rounded-card border border-white/15 bg-black/40 p-4 text-left transition hover:border-white/40 hover:bg-white/10"
              >
                <div className="flex items-center gap-3.5">
                  <FileText className="h-5 w-5 shrink-0" style={{ color: hat.accent }} aria-hidden="true" />
                  <span className="font-mono text-sm font-semibold uppercase tracking-wider text-off-white">
                    Resume
                  </span>
                </div>
                <span className="font-mono text-sm text-muted">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Terminal-style contact form */}
        <div className="overflow-hidden rounded-card border border-white/15 bg-[#111111] shadow-card lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#171717] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E50914]" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                send_message.sh
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
              UTF-8
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-7" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-off-white/85"
                >
                  $ name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Alex Rivera"
                  required
                  className="w-full rounded-card border border-white/15 bg-[#0B0B0B] px-3.5 py-2.5 font-mono text-sm text-off-white placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-off-white/85"
                >
                  $ email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@company.com"
                  required
                  className="w-full rounded-card border border-white/15 bg-[#0B0B0B] px-3.5 py-2.5 font-mono text-sm text-off-white placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-off-white/85"
              >
                $ message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Hi Praveen, I'd love to chat about a security internship..."
                required
                className="w-full resize-none rounded-card border border-white/15 bg-[#0B0B0B] px-3.5 py-2.5 font-mono text-sm text-off-white placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-card px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition hover:opacity-90"
                style={{
                  backgroundColor: hat.accent,
                  color: hat.accentInk,
                }}
              >
                {status === 'sent' ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Ready
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Transmit Message
                  </>
                )}
              </button>

              <span className="font-mono text-[11px] text-muted">
                Static client form · no data stored on servers
              </span>
            </div>

            {feedback && (
              <p
                role="status"
                className={`rounded border px-3 py-2 font-mono text-xs ${
                  status === 'error'
                    ? 'border-red-500/40 bg-red-500/10 text-red-200'
                    : 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200'
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
