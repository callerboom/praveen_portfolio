import { useMemo, useState } from 'react';
import {
  Code2,
  ExternalLink,
  GitFork,
  RefreshCw,
  Search,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import { HAT_PROFILES } from '../data/hats';
import type { RepoSource } from '../hooks/useGitHubRepos';
import type { HatId, PortfolioRepo } from '../types/portfolio';
import { formatRelativeDate, sortByHat } from '../utils/hatClassifier';
import { ContentRow } from './ContentRow';
import { TiltCard } from './TiltCard';

const LANG_COLORS: Record<string, string> = {
  Python: '#3776AB',
  HTML: '#E34F26',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  CSS: '#1572B6',
  Shell: '#4EAA25',
  C: '#A8B9CC',
  Go: '#00ADD8',
  Rust: '#DEA584',
};

interface RepoCardProps {
  repo: PortfolioRepo;
  activeHat: HatId;
  highlight?: boolean;
  onCardClick?: (origin: { x: number; y: number }) => void;
}

function RepoCard({ repo, activeHat, highlight = false, onCardClick }: RepoCardProps) {
  const hat = HAT_PROFILES[activeHat];
  const langColor = (repo.language && LANG_COLORS[repo.language]) || hat.accent;
  const isHatMatch = repo.hats.includes(activeHat);

  return (
    <TiltCard className="w-[285px] shrink-0 snap-start sm:w-[320px]">
      <article
        className={`group flex h-full flex-col justify-between rounded-card border bg-[#161616] p-5 shadow-card transition-all duration-300 hover:z-10 hover:bg-[#1C1C1C] hover:shadow-card-hover ${
          highlight && isHatMatch ? 'border-accent/60' : 'border-white/10'
        }`}
      >
        <div>
          {/* Top accent ribbon & badges */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {repo.language && (
                <span className="inline-flex items-center gap-1.5 rounded bg-black/50 px-2 py-0.5 font-mono text-[11px] text-off-white/90">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: langColor }}
                    aria-hidden="true"
                  />
                  {repo.language}
                </span>
              )}
              {repo.fork && (
                <span className="inline-flex items-center gap-1 rounded border border-amber-400/35 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  <GitFork className="h-3 w-3" aria-hidden="true" />
                  Fork
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] text-muted">
              {formatRelativeDate(repo.updated_at)}
            </span>
          </div>

          {/* Visual mini poster strip */}
          <div
            className="mb-3.5 flex h-16 items-end justify-between rounded border border-white/5 px-3 py-2.5"
            style={{
              background: `linear-gradient(135deg, ${
                isHatMatch ? hat.accentSoft : 'rgba(255,255,255,0.06)'
              } 0%, rgba(11,11,11,0.92) 72%)`,
            }}
          >
            <Terminal className="h-5 w-5 text-off-white/75" aria-hidden="true" />
            <div className="flex items-center gap-2 font-mono text-[11px] text-off-white/80">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                {repo.stargazers_count}
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <h4 className="font-display text-2xl tracking-wide text-off-white transition group-hover:text-white">
            {repo.displayName}
          </h4>
          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-off-white/75 sm:text-[13px]">
            {repo.resolvedDescription}
          </p>

          {/* Topics or highlights */}
          {(repo.topics && repo.topics.length > 0 ? repo.topics : repo.highlights)?.length ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(repo.topics && repo.topics.length > 0 ? repo.topics : repo.highlights!)
                .slice(0, 4)
                .map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-off-white/80"
                  >
                    {tag}
                  </span>
                ))}
            </div>
          ) : null}
        </div>

        {/* Bottom: Hat tags + Actions */}
        <div className="mt-4 border-t border-white/10 pt-3.5">
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            {repo.hats.map((hId) => {
              const p = HAT_PROFILES[hId];
              return (
                <span
                  key={hId}
                  className="rounded px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider"
                  style={{
                    backgroundColor: p.accentSoft,
                    color: p.accent,
                  }}
                >
                  {p.shortName}
                </span>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => onCardClick?.({ x: e.clientX, y: e.clientY })}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-card border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs font-medium text-off-white transition hover:border-white/40 hover:bg-white/15"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Code
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => onCardClick?.({ x: e.clientX, y: e.clientY })}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-card px-3 py-2 font-mono text-xs font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: hat.accent,
                  color: hat.accentInk,
                }}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

interface ProjectsSectionProps {
  activeHat: HatId;
  repos: PortfolioRepo[];
  loading: boolean;
  source: RepoSource;
  notice: string | null;
  onRefresh: () => void;
  onCardClick?: (origin: { x: number; y: number }) => void;
}

export function ProjectsSection({
  activeHat,
  repos,
  loading,
  source,
  notice,
  onRefresh,
  onCardClick,
}: ProjectsSectionProps) {
  const hat = HAT_PROFILES[activeHat];
  const [query, setQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState<string>('All');

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ['All', ...Array.from(set).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos.filter((repo) => {
      const langMatch = selectedLang === 'All' || repo.language === selectedLang;
      if (!langMatch) return false;
      if (!q) return true;
      const blob = [
        repo.name,
        repo.displayName,
        repo.resolvedDescription,
        repo.language ?? '',
        ...(repo.topics ?? []),
        ...(repo.highlights ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [repos, query, selectedLang]);

  const hatPicks = useMemo(() => sortByHat(filteredRepos, activeHat), [filteredRepos, activeHat]);
  const latestUploads = useMemo(
    () => [...filteredRepos].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at)),
    [filteredRepos]
  );

  const byLanguage = useMemo(() => {
    const map = new Map<string, PortfolioRepo[]>();
    filteredRepos.forEach((repo) => {
      const key = repo.language || 'Other';
      const arr = map.get(key) ?? [];
      arr.push(repo);
      map.set(key, arr);
    });
    return Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [filteredRepos]);

  return (
    <section
      id="projects"
      className="reveal-section relative z-10 mx-auto max-w-[1440px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      {/* Section Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hat.accent }}>
            Top Picks · Live GitHub Feed
          </p>
          <h2
            className="glitch-hover mt-1 font-display text-4xl tracking-wide text-off-white sm:text-5xl"
            data-text="PROJECTS"
          >
            PROJECTS
          </h2>
          <p className="mt-1 text-sm text-muted">
            Public repositories synced directly from{' '}
            <a
              href="https://github.com/callerboom"
              target="_blank"
              rel="noreferrer"
              className="text-off-white/90 underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              GitHub
            </a>{' '}
            (excluding internal profile repo).
          </p>
        </div>

        {/* Sync Status + Refresh */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#141414] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-off-white/80"
            title={notice ?? undefined}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                source === 'live'
                  ? 'bg-emerald-400'
                  : source === 'cache'
                    ? 'bg-sky-400'
                    : 'bg-amber-400'
              }`}
              aria-hidden="true"
            />
            {loading ? 'Syncing…' : source === 'live' ? 'Live API' : source === 'cache' ? 'Cached' : 'Snapshot'}
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-card border border-white/15 bg-[#141414] px-3 py-1.5 font-mono text-xs text-off-white transition hover:border-white/40 hover:bg-[#1E1E1E] disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className="mb-5 rounded-card border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 font-mono text-xs text-amber-200"
        >
          {notice}
        </div>
      )}

      {/* Search & Language Filter Chips */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repos, topics, stack…"
            aria-label="Search GitHub repositories"
            className="w-full rounded-card border border-white/15 bg-[#141414] py-2 pl-9 pr-9 text-sm text-off-white placeholder:text-muted focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by language">
          {languages.map((lang) => {
            const active = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                aria-pressed={active}
                className="rounded-full border px-3.5 py-1.5 font-mono text-xs transition"
                style={{
                  borderColor: active ? hat.accent : 'rgba(255,255,255,0.14)',
                  backgroundColor: active ? hat.accent : '#141414',
                  color: active ? hat.accentInk : '#E5E5E5',
                }}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty filter state */}
      {filteredRepos.length === 0 ? (
        <div className="rounded-card border border-white/10 bg-[#141414] p-10 text-center">
          <p className="font-mono text-sm text-muted">
            No repositories match your current search or language filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedLang('All');
            }}
            className="mt-4 rounded-card border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-off-white hover:bg-white/10"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Row 1: Hat Picks */}
          <ContentRow
            title={`${hat.name} Picks`}
            subtitle={`Reordered automatically for ${hat.tagline}`}
            badge={`${hatPicks.length} repos`}
          >
            {hatPicks.map((repo) => (
              <RepoCard
                key={`hat-${repo.id}`}
                repo={repo}
                activeHat={activeHat}
                highlight
                onCardClick={onCardClick}
              />
            ))}
          </ContentRow>

          {/* Row 2: Latest Uploads */}
          <ContentRow
            title="Latest Uploads"
            subtitle="Most recently updated public builds"
            badge="Newest first"
          >
            {latestUploads.map((repo) => (
              <RepoCard
                key={`latest-${repo.id}`}
                repo={repo}
                activeHat={activeHat}
                onCardClick={onCardClick}
              />
            ))}
          </ContentRow>

          {/* Row 3+: By Language */}
          {byLanguage.map(([lang, groupRepos]) => (
            <ContentRow
              key={lang}
              title={`By Language · ${lang}`}
              subtitle={`Public ${lang} repositories`}
              badge={`${groupRepos.length}`}
            >
              {groupRepos.map((repo) => (
                <RepoCard
                  key={`lang-${lang}-${repo.id}`}
                  repo={repo}
                  activeHat={activeHat}
                  onCardClick={onCardClick}
                />
              ))}
            </ContentRow>
          ))}
        </div>
      )}
    </section>
  );
}
