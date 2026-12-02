import { profile } from "@/content/profile";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type GitHubActivity = {
  user: string;
  days: Day[];
  total: number;
  currentStreak: number;
  longestStreak: number;
  repos: number | null;
};

const user = profile.links.github.replace(/\/+$/, "").split("/").pop() ?? "";

/**
 * Pulls the public contribution calendar at build time (the site is static, so the numbers are
 * as fresh as the last deploy; the workflow rebuilds daily). Returns null on any failure so the
 * section simply disappears instead of breaking the build.
 */
export async function getGitHubActivity(): Promise<GitHubActivity | null> {
  if (!user) return null;
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
    if (!res.ok) return null;
    const data = (await res.json()) as { total?: Record<string, number>; contributions?: Day[] };
    const days = data.contributions ?? [];
    if (days.length === 0) return null;

    let longest = 0;
    let run = 0;
    for (const d of days) {
      run = d.count > 0 ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
    // Current streak: walk back from today; today still being empty doesn't break it.
    let current = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) current++;
      else if (i === days.length - 1) continue;
      else break;
    }

    let repos: number | null = null;
    try {
      const token = process.env.GITHUB_TOKEN;
      const r = await fetch(`https://api.github.com/users/${user}`, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
      if (r.ok) repos = ((await r.json()) as { public_repos?: number }).public_repos ?? null;
    } catch {}

    return {
      user,
      days,
      total: Object.values(data.total ?? {}).reduce((a, b) => a + b, 0) || days.reduce((a, d) => a + d.count, 0),
      currentStreak: current,
      longestStreak: longest,
      repos,
    };
  } catch {
    return null;
  }
}
