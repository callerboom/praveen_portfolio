import { useCallback, useEffect, useState } from 'react';
import fallbackReposRaw from '../data/repos.json';
import { PROFILE_INFO } from '../data/portfolio';
import type { GitHubRepoRaw, PortfolioRepo } from '../types/portfolio';
import { enrichRepo, isExcludedRepo } from '../utils/hatClassifier';

const CACHE_KEY = 'praveen_portfolio_gh_repos_v1';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

interface CachedPayload {
  fetchedAt: number;
  repos: GitHubRepoRaw[];
}

export type RepoSource = 'live' | 'cache' | 'fallback';

export interface GitHubReposState {
  repos: PortfolioRepo[];
  loading: boolean;
  source: RepoSource;
  notice: string | null;
  lastSyncedAt: Date | null;
  refresh: () => void;
}

function normalizeAndEnrich(rawList: GitHubRepoRaw[]): PortfolioRepo[] {
  return rawList
    .filter((repo) => !isExcludedRepo(repo.name))
    .map(enrichRepo)
    .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
}

async function fetchAllPublicRepos(signal: AbortSignal): Promise<GitHubRepoRaw[]> {
  const collected: GitHubRepoRaw[] = [];
  let page = 1;
  const maxPages = 5; // safety guard (up to 500 repos)

  while (page <= maxPages) {
    const url = `${PROFILE_INFO.githubApiUrl}&page=${page}`;
    const res = await fetch(url, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (res.status === 403 || res.status === 429) {
      throw new Error('GitHub API rate limit reached');
    }
    if (!res.ok) {
      throw new Error(`GitHub API responded with ${res.status}`);
    }

    const batch = (await res.json()) as GitHubRepoRaw[];
    if (!Array.isArray(batch) || batch.length === 0) break;
    collected.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  return collected;
}

function readSessionCache(): CachedPayload | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (!Array.isArray(parsed.repos) || typeof parsed.fetchedAt !== 'number') return null;
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSessionCache(repos: GitHubRepoRaw[]): void {
  try {
    const payload: CachedPayload = { fetchedAt: Date.now(), repos };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function useGitHubRepos(): GitHubReposState {
  const [repos, setRepos] = useState<PortfolioRepo[]>(() =>
    normalizeAndEnrich(fallbackReposRaw as GitHubRepoRaw[])
  );
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<RepoSource>('fallback');
  const [notice, setNotice] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [nonce, setNonce] = useState(0);

  const refresh = useCallback(() => {
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      // Ignore
    }
    setNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setNotice(null);

      if (nonce === 0) {
        const cached = readSessionCache();
        if (cached) {
          setRepos(normalizeAndEnrich(cached.repos));
          setSource('cache');
          setLastSyncedAt(new Date(cached.fetchedAt));
          setLoading(false);
          return;
        }
      }

      try {
        const live = await fetchAllPublicRepos(controller.signal);
        if (controller.signal.aborted) return;
        writeSessionCache(live);
        setRepos(normalizeAndEnrich(live));
        setSource('live');
        setLastSyncedAt(new Date());
      } catch (err) {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Unable to reach GitHub';
        setRepos(normalizeAndEnrich(fallbackReposRaw as GitHubRepoRaw[]));
        setSource('fallback');
        setNotice(`${message} — showing bundled snapshot.`);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [nonce]);

  return { repos, loading, source, notice, lastSyncedAt, refresh };
}
