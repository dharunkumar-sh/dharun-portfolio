const GITHUB_USERNAME = "dharunkumar-sh";
const GITHUB_REST_URL = "https://api.github.com";
const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

interface ContributionDay {
  date: string;
  contributionCount: number;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface CachedPayload {
  data: unknown;
  timestamp: number;
}

let serverCache: CachedPayload | null = null;

function buildHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "dharun-portfolio-server",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchContributionCalendar(token: string) {
  const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "dharun-portfolio-server",
    },
    body: JSON.stringify({
      query,
      variables: { username: GITHUB_USERNAME },
    }),
  });

  if (!response.ok) {
    return null;
  }

  const json = await response.json();
  const calendar =
    json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;

  return {
    totalContributions: calendar.totalContributions as number,
    weeks: calendar.weeks as ContributionWeek[],
  };
}

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const now = Date.now();
  if (serverCache && now - serverCache.timestamp < CACHE_TTL_MS) {
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=600, stale-while-revalidate=1200",
    );
    res.status(200).json({ ...(serverCache.data as object), cached: true });
    return;
  }

  // Server-side only token (never exposed to client)
  const token = process.env.GITHUB_TOKEN;
  const headers = buildHeaders(token);

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`${GITHUB_REST_URL}/users/${GITHUB_USERNAME}`, { headers }),
      fetch(
        `${GITHUB_REST_URL}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&type=owner`,
        { headers },
      ),
      fetch(
        `${GITHUB_REST_URL}/users/${GITHUB_USERNAME}/events/public?per_page=15`,
        { headers },
      ),
    ]);

    const rateLimitRemaining = userRes.headers.get("x-ratelimit-remaining");
    const rateLimitReset = userRes.headers.get("x-ratelimit-reset");

    if (userRes.status === 403 || userRes.status === 429) {
      if (serverCache) {
        res.status(200).json({
          ...(serverCache.data as object),
          cached: true,
          rateLimited: true,
        });
        return;
      }
      res.status(429).json({
        error: "GitHub API rate limit exceeded. Please try again later.",
        rateLimitReset: rateLimitReset ? Number(rateLimitReset) * 1000 : null,
      });
      return;
    }

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with status ${userRes.status}`);
    }

    const [userData, reposData, eventsData] = await Promise.all([
      userRes.json(),
      reposRes.json(),
      eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
    ]);

    const publicOwnRepos = (reposData as any[]).filter(
      (repo) => !repo.fork && !repo.private,
    );

    const totalStars = publicOwnRepos.reduce(
      (sum, repo) => sum + (repo.stargazers_count || 0),
      0,
    );
    const totalForks = publicOwnRepos.reduce(
      (sum, repo) => sum + (repo.forks_count || 0),
      0,
    );

    const selectedRepositories = [...publicOwnRepos]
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
      }));

    const recentActivity = (eventsData as any[]).slice(0, 8).map((event) => ({
      id: event.id,
      type: event.type,
      repoName: event.repo?.name || "",
      repoUrl: event.repo?.name
        ? `https://github.com/${event.repo.name}`
        : "https://github.com",
      createdAt: event.created_at,
      commitCount:
        event.type === "PushEvent"
          ? event.payload?.size || event.payload?.commits?.length || 1
          : undefined,
      refType: event.payload?.ref_type,
      action: event.payload?.action,
    }));

    const contributionCalendar = token
      ? await fetchContributionCalendar(token)
      : null;

    const payload = {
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
        totalStars,
        totalForks,
        followers: userData.followers,
      },
      contributionCalendar,
      recentActivity,
      selectedRepositories,
      rateLimit: {
        remaining: rateLimitRemaining ? Number(rateLimitRemaining) : null,
        resetAt: rateLimitReset ? Number(rateLimitReset) * 1000 : null,
      },
      fetchedAt: new Date().toISOString(),
    };

    serverCache = { data: payload, timestamp: now };

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=600, stale-while-revalidate=1200",
    );
    res.status(200).json({ ...payload, cached: false });
  } catch (err) {
    if (serverCache) {
      res.status(200).json({ ...(serverCache.data as object), cached: true });
      return;
    }
    res.status(502).json({
      error:
        err instanceof Error
          ? err.message
          : "Unable to fetch GitHub activity.",
    });
  }
}
