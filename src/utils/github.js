import { siteConfig } from "../data/config";

const CACHE_KEY = "gh_profile_v2";
const CACHE_TTL = 15 * 60 * 1000;

const readCache = () => {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const { data, ts } = JSON.parse(cached);
    return Date.now() - ts < CACHE_TTL ? data : null;
  } catch {
    return null;
  }
};

const writeCache = (data) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, ts: Date.now() }));
  } catch {
    // Storage can be unavailable in strict privacy modes; fetching still works.
  }
};

export const fetchGitHubData = async () => {
  const cached = readCache();
  if (cached) return cached;

  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${siteConfig.githubUsername}`),
    fetch(`https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&sort=updated`),
  ]);

  if (profileRes.status === 403 || reposRes.status === 403 || profileRes.status === 429 || reposRes.status === 429) {
    throw new Error("GitHub is rate limiting requests right now. Try again in a few minutes.");
  }
  if (!profileRes.ok || !reposRes.ok) {
    throw new Error("GitHub activity could not be loaded.");
  }

  const data = {
    profile: await profileRes.json(),
    repos: await reposRes.json(),
  };
  writeCache(data);
  return data;
};

// Kept for consumers that only need repository data.
export const fetchRepos = async () => (await fetchGitHubData()).repos;
