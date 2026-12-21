import { HAT_ORDER, HAT_PROFILES } from '../data/hats';
import { EXCLUDED_REPOS, REPO_OVERRIDES } from '../data/portfolio';
import type { GitHubRepoRaw, HatId, PortfolioRepo } from '../types/portfolio';

export function prettifyRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => {
      if (word.length <= 3 && word === word.toUpperCase()) return word;
      if (/^(api|waf|pqc|sql|cli|ml|ai|id|ui|os|ctf)$/i.test(word)) return word.toUpperCase();
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

export function buildNeutralDescription(name: string, language: string | null): string {
  const pretty = prettifyRepoName(name);
  const langLabel = language ? `${language} ` : '';
  return `Public ${langLabel}repository for ${pretty} on GitHub.`;
}

export function isExcludedRepo(name: string): boolean {
  return EXCLUDED_REPOS.some((excluded) => excluded.toLowerCase() === name.toLowerCase());
}

/**
 * Auto-assigns one or more hat tags based on repository topics, name,
 * description, and primary language, honoring REPO_OVERRIDES first.
 */
export function classifyRepoHats(
  repo: Pick<GitHubRepoRaw, 'name' | 'description' | 'language' | 'topics'>
): HatId[] {
  const override = REPO_OVERRIDES[repo.name.toLowerCase()];
  if (override?.hats && override.hats.length > 0) {
    return override.hats;
  }

  const haystack = [
    repo.name,
    repo.description ?? '',
    repo.language ?? '',
    ...(repo.topics ?? []),
  ]
    .join(' ')
    .toLowerCase();

  const matches: HatId[] = [];
  for (const hatId of HAT_ORDER) {
    const profile = HAT_PROFILES[hatId];
    if (profile.keywords.some((kw) => haystack.includes(kw))) {
      matches.push(hatId);
    }
  }

  // Fallback by language if no keywords matched
  if (matches.length === 0) {
    const lang = (repo.language ?? '').toLowerCase();
    if (lang === 'python' || lang === 'go' || lang === 'rust' || lang === 'c') {
      matches.push('grey', 'red');
    } else if (lang === 'javascript' || lang === 'typescript' || lang === 'html' || lang === 'css') {
      matches.push('grey', 'white');
    } else {
      matches.push('white');
    }
  }

  return Array.from(new Set(matches));
}

export function enrichRepo(raw: GitHubRepoRaw): PortfolioRepo {
  const override = REPO_OVERRIDES[raw.name.toLowerCase()];
  const hasRemoteDescription = Boolean(raw.description && raw.description.trim().length > 0);
  const displayName = override?.displayName ?? prettifyRepoName(raw.name);

  let resolvedDescription: string;
  let isAutoDescription = false;

  if (hasRemoteDescription) {
    resolvedDescription = raw.description!.trim();
  } else if (override?.description) {
    resolvedDescription = override.description;
  } else {
    resolvedDescription = buildNeutralDescription(raw.name, raw.language);
    isAutoDescription = true;
  }

  return {
    ...raw,
    displayName,
    resolvedDescription,
    hats: classifyRepoHats(raw),
    highlights: override?.highlights,
    isAutoDescription,
  };
}

/**
 * Sorts items so those matching the active hat appear first while preserving original order as tie-breaker.
 */
export function sortByHat<T extends { hats: HatId[] }>(items: T[], activeHat: HatId): T[] {
  return [...items].sort((a, b) => {
    const aIdx = a.hats.indexOf(activeHat);
    const bIdx = b.hats.indexOf(activeHat);
    const aScore = aIdx === -1 ? 99 : aIdx;
    const bScore = bIdx === -1 ? 99 : bIdx;
    return aScore - bScore;
  });
}

export function formatRelativeDate(isoDate: string): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return 'Recently';
  const diffDays = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 30) return `${diffDays}d ago`;
  const months = Math.floor(diffDays / 30);
  if (months < 12) return `${months}mo ago`;
  return new Date(timestamp).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });
}
