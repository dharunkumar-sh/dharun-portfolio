import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Github,
  GitCommit,
  GitPullRequest,
  GitFork,
  Star,
  FolderGit2,
  Users,
  AlertCircle,
  RefreshCw,
  ArrowUpRight,
  Activity,
  Info,
} from "lucide-react";

const GITHUB_USERNAME = "dharunkumar-sh";
const CLIENT_CACHE_KEY = "github_activity_cache_v1";
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Graphite & Muted Jade heatmap palette
const JADE_LEVELS = [
  "#1e2329", // 0 contributions (Graphite)
  "#1d4037", // Level 1 (Deep Muted Jade)
  "#296354", // Level 2 (Muted Jade)
  "#3a8a74", // Level 3 (Medium Jade)
  "#52b79a", // Level 4 (Bright Muted Jade)
] as const;

interface ContributionDay {
  date: string;
  contributionCount: number;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface ActivityEvent {
  id: string;
  type: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
  commitCount?: number;
  refType?: string;
  action?: string;
}

interface SelectedRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
}

interface GitHubActivityPayload {
  profile: {
    login: string;
    name: string;
    avatarUrl: string;
    profileUrl: string;
    publicRepos: number;
    followers: number;
  };
  stats: {
    publicRepos: number;
    totalStars: number;
    totalForks: number;
    followers: number;
  };
  contributionCalendar: {
    totalContributions: number;
    weeks: ContributionWeek[];
  } | null;
  recentActivity: ActivityEvent[];
  selectedRepositories: SelectedRepo[];
  rateLimit: {
    remaining: number | null;
    resetAt: number | null;
  };
  fetchedAt: string;
}

const formatRelativeTime = (isoDate: string): string => {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)}mo ago`;
};

const formatEventDescription = (event: ActivityEvent): string => {
  switch (event.type) {
    case "PushEvent":
      return `Pushed ${event.commitCount || 1} commit${(event.commitCount || 1) > 1 ? "s" : ""}`;
    case "CreateEvent":
      return `Created ${event.refType || "repository"}`;
    case "PullRequestEvent":
      return `${event.action ? event.action.charAt(0).toUpperCase() + event.action.slice(1) : "Updated"} pull request`;
    case "IssuesEvent":
      return `${event.action ? event.action.charAt(0).toUpperCase() + event.action.slice(1) : "Updated"} issue`;
    case "ForkEvent":
      return "Forked repository";
    case "WatchEvent":
      return "Starred repository";
    default:
      return event.type.replace("Event", "");
  }
};

const getJadeColor = (count: number, maxCount: number): string => {
  if (count <= 0) return JADE_LEVELS[0];
  if (maxCount <= 1) return JADE_LEVELS[4];
  const ratio = count / maxCount;
  if (ratio <= 0.25) return JADE_LEVELS[1];
  if (ratio <= 0.5) return JADE_LEVELS[2];
  if (ratio <= 0.75) return JADE_LEVELS[3];
  return JADE_LEVELS[4];
};

const GitHubActivitySkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-24 rounded-2xl bg-obsidian-surface border border-obsidian-border"
        />
      ))}
    </div>
    <div className="h-44 rounded-2xl bg-obsidian-surface border border-obsidian-border" />
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 h-72 rounded-2xl bg-obsidian-surface border border-obsidian-border" />
      <div className="lg:col-span-7 h-72 rounded-2xl bg-obsidian-surface border border-obsidian-border" />
    </div>
  </div>
);

const GitHubActivity: React.FC = () => {
  const [data, setData] = useState<GitHubActivityPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const fetchPublicFallback = useCallback(async (): Promise<GitHubActivityPayload> => {
    const headers: HeadersInit = { Accept: "application/vnd.github.v3+json" };
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&type=owner`,
        { headers },
      ),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=15`,
        { headers },
      ),
    ]);

    const remaining = userRes.headers.get("x-ratelimit-remaining");
    const reset = userRes.headers.get("x-ratelimit-reset");

    if (userRes.status === 403 || userRes.status === 429) {
      throw new Error(
        "GitHub public API rate limit reached. Please try again later.",
      );
    }

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API error (${userRes.status})`);
    }

    const [userData, reposData, eventsData] = await Promise.all([
      userRes.json(),
      reposRes.json(),
      eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
    ]);

    const publicOwnRepos = (reposData as any[]).filter(
      (repo) => !repo.fork && !repo.private,
    );

    return {
      profile: {
        login: userData.login,
        name: userData.name || userData.login,
        avatarUrl: userData.avatar_url,
        profileUrl: userData.html_url,
        publicRepos: userData.public_repos,
        followers: userData.followers,
      },
      stats: {
        publicRepos: userData.public_repos,
        totalStars: publicOwnRepos.reduce(
          (sum, r) => sum + (r.stargazers_count || 0),
          0,
        ),
        totalForks: publicOwnRepos.reduce(
          (sum, r) => sum + (r.forks_count || 0),
          0,
        ),
        followers: userData.followers,
      },
      contributionCalendar: null,
      recentActivity: (eventsData as any[]).slice(0, 8).map((ev) => ({
        id: ev.id,
        type: ev.type,
        repoName: ev.repo?.name || "",
        repoUrl: ev.repo?.name
          ? `https://github.com/${ev.repo.name}`
          : "https://github.com",
        createdAt: ev.created_at,
        commitCount:
          ev.type === "PushEvent"
            ? ev.payload?.size || ev.payload?.commits?.length || 1
            : undefined,
        refType: ev.payload?.ref_type,
        action: ev.payload?.action,
      })),
      selectedRepositories: [...publicOwnRepos]
        .sort(
          (a, b) =>
            b.stargazers_count - a.stargazers_count ||
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
        )
        .slice(0, 6)
        .map((repo) => ({
          name: repo.name,
          description: repo.description || "No description provided.",
          language: repo.language || "Other",
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          url: repo.html_url,
          updatedAt: repo.updated_at,
        })),
      rateLimit: {
        remaining: remaining ? Number(remaining) : null,
        resetAt: reset ? Number(reset) * 1000 : null,
      },
      fetchedAt: new Date().toISOString(),
    };
  }, []);

  const loadActivity = useCallback(
    async (bypassCache = false) => {
      setIsLoading(true);
      setError(null);

      try {
        if (!bypassCache) {
          const cachedRaw = sessionStorage.getItem(CLIENT_CACHE_KEY);
          if (cachedRaw) {
            const parsed = JSON.parse(cachedRaw) as {
              timestamp: number;
              payload: GitHubActivityPayload;
            };
            if (Date.now() - parsed.timestamp < CLIENT_CACHE_TTL_MS) {
              setData(parsed.payload);
              setIsLoading(false);
              return;
            }
          }
        }

        let payload: GitHubActivityPayload;
        try {
          const res = await fetch("/api/github-activity");
          const contentType = res.headers.get("content-type") || "";
          if (!res.ok || !contentType.includes("application/json")) {
            throw new Error("Server endpoint unavailable");
          }
          const json = await res.json();
          if (json.error) throw new Error(json.error);
          payload = json;
        } catch {
          // Fallback to unauthenticated public REST API in local Vite dev
          payload = await fetchPublicFallback();
        }

        sessionStorage.setItem(
          CLIENT_CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), payload }),
        );
        setData(payload);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load GitHub activity.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [fetchPublicFallback],
  );

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  const maxContribution = useMemo(() => {
    if (!data?.contributionCalendar) return 1;
    let max = 1;
    for (const week of data.contributionCalendar.weeks) {
      for (const day of week.contributionDays) {
        if (day.contributionCount > max) max = day.contributionCount;
      }
    }
    return max;
  }, [data]);

  return (
    <section className="py-14 lg:py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
              <Activity className="w-3.5 h-3.5" />
              Open Source Telemetry
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-obsidian-text tracking-tight">
              GitHub <span className="text-accent">Activity</span>
            </h2>
            <p className="text-sm sm:text-base text-obsidian-secondary mt-1.5">
              Real contribution data, public repository metrics, and recent
              commits.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            {data?.rateLimit.remaining !== null &&
              data?.rateLimit.remaining !== undefined && (
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-obsidian-surface border border-obsidian-border text-obsidian-secondary">
                  API Quota: {data.rateLimit.remaining} left
                </span>
              )}
            <button
              type="button"
              onClick={() => loadActivity(true)}
              disabled={isLoading}
              aria-label="Refresh GitHub activity"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-obsidian-surface border border-obsidian-border hover:border-accent text-xs font-medium text-obsidian-secondary hover:text-accent transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        </motion.div>

        {isLoading && <GitHubActivitySkeleton />}

        {!isLoading && error && (
          <div className="p-8 rounded-2xl bg-obsidian-surface border border-red-500/30 text-center">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <p className="text-red-300 font-medium mb-2">{error}</p>
            <button
              type="button"
              onClick={() => loadActivity(true)}
              className="mt-2 px-4 py-2 rounded-xl bg-obsidian-elevated border border-obsidian-border text-xs font-semibold text-obsidian-text hover:border-accent transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !error && data && (
          <div className="space-y-6">
            {/* Public Repository Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  label: "Public Repositories",
                  value: data.stats.publicRepos,
                  icon: FolderGit2,
                },
                {
                  label: "Total Stars",
                  value: data.stats.totalStars,
                  icon: Star,
                },
                {
                  label: "Total Forks",
                  value: data.stats.totalForks,
                  icon: GitFork,
                },
                {
                  label: "Followers",
                  value: data.stats.followers,
                  icon: Users,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-accent/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 flex items-center justify-center shrink-0">
                    <stat.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl sm:text-2xl font-bold text-obsidian-text leading-none">
                      {stat.value.toLocaleString()}
                    </div>
                    <div className="text-xs text-obsidian-secondary mt-1 truncate">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Graphite & Muted Jade Contribution Heatmap */}
            <div className="p-5 sm:p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#52b79a]" />
                  <h3 className="text-sm sm:text-base font-semibold text-obsidian-text">
                    {data.contributionCalendar
                      ? `${data.contributionCalendar.totalContributions.toLocaleString()} contributions in the last year`
                      : "Contribution Calendar"}
                  </h3>
                </div>
                {hoveredDay ? (
                  <span className="text-xs font-medium text-[#52b79a]">
                    {hoveredDay.contributionCount} contribution
                    {hoveredDay.contributionCount === 1 ? "" : "s"} on{" "}
                    {hoveredDay.date}
                  </span>
                ) : (
                  <div className="flex items-center gap-1.5 text-[11px] text-obsidian-secondary">
                    <span>Less</span>
                    {JADE_LEVELS.map((color) => (
                      <span
                        key={color}
                        className="w-3 h-3 rounded-[3px] border border-obsidian-border/50"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <span>More</span>
                  </div>
                )}
              </div>

              {data.contributionCalendar ? (
                <div className="overflow-x-auto pb-2">
                  <div className="inline-flex gap-1 min-w-max">
                    {data.contributionCalendar.weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1">
                        {week.contributionDays.map((day) => (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className="w-3 h-3 rounded-[3px] border border-obsidian-border/40 transition-transform duration-150 hover:scale-125 cursor-pointer"
                            style={{
                              backgroundColor: getJadeColor(
                                day.contributionCount,
                                maxContribution,
                              ),
                            }}
                            title={`${day.contributionCount} contributions on ${day.date}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-obsidian-elevated border border-obsidian-border text-xs sm:text-sm text-obsidian-secondary">
                  <Info className="w-4 h-4 text-[#52b79a] shrink-0 mt-0.5" />
                  <p>
                    Real contribution heatmap data requires a server-side{" "}
                    <code className="text-[#52b79a]">GITHUB_TOKEN</code>{" "}
                    configured for <code className="text-obsidian-text">/api/github-activity</code>.
                    No synthetic metrics are displayed.
                  </p>
                </div>
              )}
            </div>

            {/* Recent Development Activity + Selected Repositories */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Recent Activity Feed */}
              <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border flex flex-col">
                <h3 className="text-base font-bold text-obsidian-text mb-4 flex items-center gap-2">
                  <GitCommit className="w-4 h-4 text-accent" />
                  Recent Development Activity
                </h3>
                {data.recentActivity.length === 0 ? (
                  <p className="text-sm text-obsidian-secondary">
                    No recent public events found.
                  </p>
                ) : (
                  <div className="space-y-3 flex-1">
                    {data.recentActivity.map((event) => (
                      <a
                        key={event.id}
                        href={event.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 p-3 rounded-xl bg-obsidian-elevated border border-obsidian-border hover:border-accent/50 transition-colors"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <GitPullRequest className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-obsidian-text group-hover:text-accent transition-colors truncate">
                              {formatEventDescription(event)}
                            </p>
                            <p className="text-[11px] text-obsidian-secondary truncate mt-0.5">
                              {event.repoName}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] text-obsidian-muted shrink-0">
                          {formatRelativeTime(event.createdAt)}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Selected Repositories */}
              <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-obsidian-text flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-accent" />
                    Selected Public Repositories
                  </h3>
                  <a
                    href={data.profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-accent hover:text-accent-hover hover:underline flex items-center gap-1"
                  >
                    @{data.profile.login}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5 flex-1">
                  {data.selectedRepositories.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between p-4 rounded-xl bg-obsidian-elevated border border-obsidian-border hover:border-accent/50 transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <h4 className="text-sm font-bold text-obsidian-text group-hover:text-accent transition-colors truncate">
                            {repo.name}
                          </h4>
                          <ArrowUpRight className="w-4 h-4 text-obsidian-muted group-hover:text-accent shrink-0" />
                        </div>
                        <p className="text-xs text-obsidian-secondary line-clamp-2 mb-3">
                          {repo.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-obsidian-secondary pt-2 border-t border-obsidian-border">
                        <span className="font-medium text-obsidian-text">
                          {repo.language}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-accent" />
                            {repo.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3 h-3 text-obsidian-muted" />
                            {repo.forks}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GitHubActivity;
