import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import {
  Github,
  Activity,
  GitBranch,
  Star,
  Users,
  Eye,
  Code2,
  Calendar,
  ExternalLink,
  FolderGit2,
  GitFork,
  AlertCircle,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  X,
  Lock,
  Unlock,
  RefreshCw,
  Filter,
  ChevronDown,
  LayoutGrid,
  List,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// GitHub Configuration
const GITHUB_USERNAME = "dharunkumar-sh";
const GITHUB_API_URL = "https://api.github.com";
const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN as string | undefined;

// Auto-refresh interval (5 minutes)
const REFRESH_INTERVAL_MS = 300000;

// Pagination Configuration
const REPOS_PER_PAGE = 6;

// Types
interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  public_repos: number;
  total_private_repos?: number;
  owned_private_repos?: number;
  followers: number;
  following: number;
  created_at: string;
  bio: string;
  html_url: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  updated_at: string;
  fork: boolean;
  size: number;
  private: boolean;
  visibility: string;
  watchers_count: number;
  open_issues_count: number;
}

interface RepoDisplay {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  languageColor: string;
  url: string;
  updatedAt: string;
  isPrivate: boolean;
  watchers: number;
  openIssues: number;
  size: number;
}

interface GitHubStats {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  totalStars: number;
  totalForks: number;
  languages: { name: string; value: number; color: string }[];
  allRepos: RepoDisplay[];
  topReposByStars: { name: string; stars: number }[];
}

// GitHub Language Colors
const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Go: "#00ADD8",
  Rust: "#dea584",
  Swift: "#ffac45",
  Kotlin: "#A97BFF",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  Vue: "#41b883",
  SCSS: "#c6538c",
  Dart: "#00B4AB",
  Jupyter: "#DA5B0B",
};

// Chart Colors
const CHART_COLORS = {
  primary: "#06b6d4",
  secondary: "#8b5cf6",
  tertiary: "#f59e0b",
  quaternary: "#10b981",
};

const PIE_COLORS = [
  "#06b6d4",
  "#8b5cf6",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#ec4899",
  "#3b82f6",
  "#14b8a6",
];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

// Format relative time
const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};

// Custom Tooltip Component
const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800/95 backdrop-blur-sm border border-cyan-500/30 rounded-lg p-3 shadow-xl">
        <p className="text-gray-300 font-medium mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: <span className="font-bold">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Stat Card Component
const StatCard: React.FC<{
  icon: React.ElementType;
  label: string;
  value: string | number;
  gradient?: string;
  change?: string;
  positive?: boolean;
  delay?: number;
}> = ({
  icon: Icon,
  label,
  value,
  gradient = "from-cyan-500 to-blue-600",
  change,
  positive = true,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.94 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.3 }}
    whileHover={{ y: -4 }}
    className="relative group p-4 sm:p-5 rounded-2xl bg-gray-900/75 backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 shadow-lg"
  >
    <div className="flex items-center gap-3.5 sm:gap-4">
      <div
        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-md`}
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1">
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-none">
            {typeof value === "number" ? value.toLocaleString() : value}
          </h3>
          {change && (
            <span
              className={`text-xs font-medium flex items-center gap-0.5 ${
                positive ? "text-green-400" : "text-red-400"
              }`}
            >
              <TrendingUp className={`w-3.5 h-3.5 ${!positive && "rotate-180"}`} />
              {change}
            </span>
          )}
        </div>
        <p className="text-gray-400 text-xs sm:text-sm font-medium mt-1 truncate">
          {label}
        </p>
      </div>
    </div>
  </motion.div>
);

// Chart Card Component
const ChartCard: React.FC<{
  title: string;
  icon?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}> = ({ title, icon: Icon = Activity, children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className={`p-5 sm:p-6 rounded-2xl bg-gray-900/75 backdrop-blur-xl border border-white/10 hover:border-cyan-500/35 transition-all duration-300 shadow-xl ${className}`}
  >
    <h3 className="text-lg sm:text-xl font-bold text-white mb-5 flex items-center gap-2.5">
      <span className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
      </span>
      {title}
    </h3>
    {children}
  </motion.div>
);

// Error Card Component
const ErrorCard: React.FC<{ message: string }> = ({ message }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="p-8 rounded-2xl bg-red-500/10 border border-red-500/30 text-center"
  >
    <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
    <p className="text-red-300 mb-2">{message}</p>
    <p className="text-gray-400 text-sm">
      The page will automatically retry when you return to this tab
    </p>
  </motion.div>
);

// Pagination Component
const Pagination: React.FC<{
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}> = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 4;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let start = Math.max(1, currentPage - 1);
      let end = start + maxVisiblePages - 1;

      if (end > totalPages) {
        end = totalPages;
        start = totalPages - maxVisiblePages + 1;
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-8 flex-wrap">
      {/* Fast Previous (First page) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="p-2 sm:p-2.5 rounded-xl bg-gray-800/60 border border-gray-700/60 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        title="First Page"
        aria-label="First page"
      >
        <ChevronsLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.button>

      {/* Previous Page */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 sm:p-2.5 rounded-xl bg-gray-800/60 border border-gray-700/60 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        title="Previous Page"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.button>

      {/* Page Numbers */}
      {getPageNumbers().map((page, index) => (
        <motion.button
          key={index}
          whileHover={typeof page === "number" ? { scale: 1.05 } : {}}
          whileTap={typeof page === "number" ? { scale: 0.95 } : {}}
          onClick={() => typeof page === "number" && onPageChange(page)}
          disabled={page === "..."}
          className={`min-w-[36px] sm:min-w-[42px] h-9 sm:h-10 px-2 sm:px-3 rounded-xl font-medium text-xs sm:text-sm transition-all ${
            page === currentPage
              ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/25 font-bold cursor-default"
              : page === "..."
                ? "bg-transparent text-gray-500 cursor-default"
                : "bg-gray-800/60 border border-gray-700/60 text-gray-300 hover:border-cyan-500/50 hover:text-cyan-300 hover:bg-gray-800 cursor-pointer"
          }`}
        >
          {page}
        </motion.button>
      ))}

      {/* Next Page */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 sm:p-2.5 rounded-xl bg-gray-800/60 border border-gray-700/60 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        title="Next Page"
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.button>

      {/* Fast Forward (Last page) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="p-2 sm:p-2.5 rounded-xl bg-gray-800/60 border border-gray-700/60 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        title="Last Page"
        aria-label="Last page"
      >
        <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.button>
    </div>
  );
};

const StatsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [githubStats, setGithubStats] = useState<GitHubStats | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "public" | "private">("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"updated" | "stars">("updated");
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const filterDropdownRef = useRef<HTMLDivElement>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInitialLoad = useRef(true);
  const [isMobile, setIsMobile] = useState(false);

  // Close filter dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(event.target as Node)
      ) {
        setIsFilterDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Build request headers with optional auth
  const getHeaders = useCallback((): HeadersInit => {
    const headers: HeadersInit = {
      Accept: "application/vnd.github.v3+json",
    };
    if (GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
    }
    return headers;
  }, []);

  // Fetch all pages of repos (handles GitHub pagination)
  const fetchAllRepos = useCallback(
    async (headers: HeadersInit): Promise<GitHubRepo[]> => {
      const allRepos: GitHubRepo[] = [];
      let page = 1;
      const perPage = 100;

      while (true) {
        // Use authenticated endpoint for private repos if token is available
        const url = GITHUB_TOKEN
          ? `${GITHUB_API_URL}/user/repos?per_page=${perPage}&page=${page}&sort=updated&affiliation=owner`
          : `${GITHUB_API_URL}/users/${GITHUB_USERNAME}/repos?per_page=${perPage}&page=${page}&sort=updated`;

        const response = await fetch(url, { headers });
        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status}`);
        }
        const repos: GitHubRepo[] = await response.json();
        if (repos.length === 0) break;
        allRepos.push(...repos);
        if (repos.length < perPage) break;
        page++;
      }

      return allRepos;
    },
    [],
  );

  // Fetch GitHub data
  const fetchGitHubData = useCallback(
    async (silent = false) => {
      try {
        if (!silent) {
          setIsLoading(true);
        } else {
          setIsRefreshing(true);
        }
        setError(null);

        const headers = getHeaders();

        // Fetch user profile (use /user when authenticated to get private repo counts)
        const userEndpoint = GITHUB_TOKEN
          ? `${GITHUB_API_URL}/user`
          : `${GITHUB_API_URL}/users/${GITHUB_USERNAME}`;
        const userResponse = await fetch(userEndpoint, { headers });
        if (!userResponse.ok) {
          throw new Error(`GitHub API error: ${userResponse.status}`);
        }
        const userData: GitHubUser = await userResponse.json();

        // Fetch all repositories (including private if token provided)
        const reposData = await fetchAllRepos(headers);

        // Filter out forked repos for stats calculation
        const ownRepos = reposData.filter((repo) => !repo.fork);

        // Calculate total stars and forks
        const totalStars = ownRepos.reduce(
          (sum, repo) => sum + repo.stargazers_count,
          0,
        );
        const totalForks = ownRepos.reduce(
          (sum, repo) => sum + repo.forks_count,
          0,
        );

        // Calculate language distribution
        const languageCounts: Record<string, number> = {};
        ownRepos.forEach((repo) => {
          if (repo.language) {
            languageCounts[repo.language] =
              (languageCounts[repo.language] || 0) + 1;
          }
        });

        const totalLangCount = Object.values(languageCounts).reduce(
          (a, b) => a + b,
          0,
        );
        const languages = Object.entries(languageCounts)
          .map(([name, count]) => ({
            name,
            value: Math.round((count / totalLangCount) * 100),
            color: languageColors[name] || "#718096",
          }))
          .sort((a, b) => b.value - a.value)
          .slice(0, 6);

        // Get ALL repos for pagination display
        const allRepos: RepoDisplay[] = ownRepos.map((repo) => ({
          name: repo.name,
          description: repo.description || "No description available",
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language || "Unknown",
          languageColor: languageColors[repo.language || ""] || "#718096",
          url: repo.html_url,
          updatedAt: formatRelativeTime(repo.updated_at),
          isPrivate: repo.private,
          watchers: repo.watchers_count || 0,
          openIssues: repo.open_issues_count || 0,
          size: repo.size || 0,
        }));

        // Get top repos by stars
        const topReposByStars = [...ownRepos]
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 5)
          .map((repo) => ({
            name: repo.name,
            stars: repo.stargazers_count,
          }));

        setGithubStats({
          user: userData,
          repos: ownRepos,
          totalStars,
          totalForks,
          languages,
          allRepos,
          topReposByStars,
        });

        setLastUpdated(new Date());
        if (!silent) setIsLoading(false);
        setIsRefreshing(false);
        isInitialLoad.current = false;
      } catch (err) {
        console.error("Error fetching GitHub data:", err);
        if (!silent || isInitialLoad.current) {
          setError(
            err instanceof Error ? err.message : "Failed to fetch GitHub data",
          );
        }
        if (!silent) setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [getHeaders, fetchAllRepos],
  );

  // Initial fetch + 3.5s polling + visibility-based refresh
  useEffect(() => {
    fetchGitHubData();

    // Start 3.5 second polling
    intervalRef.current = setInterval(() => {
      fetchGitHubData(true);
    }, REFRESH_INTERVAL_MS);

    // Also refresh when page becomes visible
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        fetchGitHubData(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [fetchGitHubData]);

  // Filter repos by search query and visibility filter
  const filteredRepos = useMemo(() => {
    if (!githubStats) return [];
    let repos = githubStats.allRepos;

    if (visibilityFilter === "public") {
      repos = repos.filter((repo) => !repo.isPrivate);
    } else if (visibilityFilter === "private") {
      repos = repos.filter((repo) => repo.isPrivate);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      repos = repos.filter(
        (repo) =>
          repo.name.toLowerCase().includes(query) ||
          repo.description.toLowerCase().includes(query) ||
          repo.language.toLowerCase().includes(query) ||
          (repo.isPrivate ? "private" : "public").includes(query),
      );
    }

    if (sortBy === "stars") {
      return [...repos].sort((a, b) => b.stars - a.stars);
    }
    return repos;
  }, [githubStats, searchQuery, visibilityFilter, sortBy]);

  // Reset to page 1 when search, visibility filter, or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, visibilityFilter, sortBy]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    document.getElementById("repositories-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Memoize current page repos and area chart data
  const currentPageRepos = useMemo(() => {
    const startIndex = (currentPage - 1) * REPOS_PER_PAGE;
    return filteredRepos.slice(startIndex, startIndex + REPOS_PER_PAGE);
  }, [filteredRepos, currentPage]);

  const areaChartData = useMemo(() => {
    if (!githubStats) return [];
    const limit = isMobile ? 5 : 10;
    const nameLimit = isMobile ? 8 : 12;
    return githubStats.allRepos.slice(0, limit).map((repo) => ({
      name:
        repo.name.length > nameLimit
          ? `${repo.name.slice(0, nameLimit)}...`
          : repo.name,
      stars: repo.stars,
      forks: repo.forks,
    }));
  }, [githubStats, isMobile]);

  const totalPages = Math.ceil(filteredRepos.length / REPOS_PER_PAGE);

  // Count private/public repos
  const privateRepoCount = useMemo(() => {
    if (!githubStats) return 0;
    const fetchedPrivateCount = githubStats.allRepos.filter((r) => r.isPrivate).length;
    if (fetchedPrivateCount > 0) return fetchedPrivateCount;
    return (
      githubStats.user?.owned_private_repos ??
      githubStats.user?.total_private_repos ??
      0
    );
  }, [githubStats]);

  const publicRepoCount = useMemo(() => {
    if (!githubStats) return 0;
    const fetchedPublicCount = githubStats.allRepos.filter((r) => !r.isPrivate).length;
    return fetchedPublicCount > 0
      ? fetchedPublicCount
      : githubStats.user?.public_repos || 0;
  }, [githubStats]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-400 text-lg">Fetching data from GitHub...</p>
          <p className="text-gray-500 text-sm mt-2">@{GITHUB_USERNAME}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 lg:pt-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-24 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div variants={itemVariants} className="text-center mb-10 lg:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 mb-5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-300 uppercase">
                Open Source &amp; Analytics
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-5 tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%] animate-gradient">
                GitHub Stats
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
              Real-time insights into my repositories, language distribution,
              and coding activity on{" "}
              <span className="text-white font-semibold">GitHub</span>.
            </p>
            {GITHUB_TOKEN && (
              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300 text-xs sm:text-sm font-medium">
                  Authenticated · Includes private repositories
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Error State */}
      {error && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ErrorCard message={error} />
        </section>
      )}

      {/* GitHub Stats Section */}
      {githubStats && !error && (
        <section className="relative pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* User Profile Card */}
            {githubStats.user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-8 p-6 lg:p-8 rounded-2xl bg-gray-900/75 backdrop-blur-xl border border-white/10 hover:border-cyan-500/35 transition-all duration-300 shadow-xl"
              >
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      src={githubStats.user.avatar_url}
                      alt={githubStats.user.name || githubStats.user.login}
                      loading="lazy"
                      decoding="async"
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-cyan-500/40 shadow-lg shadow-cyan-500/20 object-cover"
                    />
                    <div className="flex-1">
                      <h2 className="text-2xl lg:text-3xl font-bold text-white mb-1">
                        {githubStats.user.name || githubStats.user.login}
                      </h2>
                      <p className="text-cyan-400 font-medium mb-2.5">
                        @{githubStats.user.login}
                      </p>
                      {githubStats.user.bio && (
                        <p className="text-gray-300 text-sm sm:text-base mb-3 max-w-2xl">
                          {githubStats.user.bio}
                        </p>
                      )}
                      <p className="text-gray-400 text-xs sm:text-sm flex items-center justify-center md:justify-start gap-2">
                        <Calendar className="w-4 h-4 text-violet-400" />
                        Member since{" "}
                        {new Date(githubStats.user.created_at).toLocaleDateString(
                          "en-US",
                          { month: "long", year: "numeric" },
                        )}
                      </p>
                    </div>
                  </div>
                  <a
                    href={githubStats.user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity shrink-0"
                  >
                    <Github className="w-4 h-4" />
                    View Profile
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            )}

            {/* Quick Stats */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`grid gap-3 sm:gap-4 lg:gap-5 mb-10 ${
                GITHUB_TOKEN
                  ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
                  : "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
              }`}
            >
              <StatCard
                icon={FolderGit2}
                label="Public Repos"
                value={publicRepoCount}
                gradient="from-cyan-500 to-blue-600"
                delay={0}
              />
              {GITHUB_TOKEN && (
                <StatCard
                  icon={Lock}
                  label="Private Repos"
                  value={privateRepoCount}
                  gradient="from-amber-500 to-orange-600"
                  delay={0.05}
                />
              )}
              <StatCard
                icon={Star}
                label="Total Stars"
                value={githubStats.totalStars}
                gradient="from-yellow-500 to-amber-600"
                delay={0.1}
              />
              <StatCard
                icon={GitFork}
                label="Total Forks"
                value={githubStats.totalForks}
                gradient="from-violet-500 to-purple-600"
                delay={0.15}
              />
              <StatCard
                icon={Users}
                label="Followers"
                value={githubStats.user?.followers || 0}
                gradient="from-emerald-500 to-teal-600"
                delay={0.2}
              />
              <StatCard
                icon={Eye}
                label="Following"
                value={githubStats.user?.following || 0}
                gradient="from-pink-500 to-rose-600"
                delay={0.25}
              />
            </motion.div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-12">
              {/* Language Distribution Pie Chart */}
              <ChartCard title="Language Distribution" icon={Code2}>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={githubStats.languages}
                        cx="50%"
                        cy="50%"
                        innerRadius={isMobile ? 45 : 60}
                        outerRadius={isMobile ? 75 : 100}
                        paddingAngle={2}
                        dataKey="value"
                        label={
                          isMobile
                            ? false
                            : ({ name, percent }) =>
                                `${name} ${((percent || 0) * 100).toFixed(0)}%`
                        }
                        labelLine={false}
                      >
                        {githubStats.languages.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              entry.color ||
                              PIE_COLORS[index % PIE_COLORS.length]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-3 mt-4">
                  {githubStats.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-gray-400 text-sm">{lang.name}</span>
                    </div>
                  ))}
                </div>
              </ChartCard>

              {/* Top Repos by Stars Bar Chart */}
              <ChartCard title="Top Repositories by Stars" icon={Star}>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={githubStats.topReposByStars}
                    layout="vertical"
                    margin={{ left: 0, right: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      stroke="#9ca3af"
                      fontSize={11}
                      width={isMobile ? 70 : 100}
                      tick={{ fill: "#9ca3af" }}
                      tickFormatter={(value) => {
                        const limit = isMobile ? 8 : 15;
                        return value.length > limit ? `${value.slice(0, limit)}...` : value;
                      }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="stars"
                      name="Stars"
                      fill={CHART_COLORS.primary}
                      radius={[0, 4, 4, 0]}
                    >
                      {githubStats.topReposByStars.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[index % PIE_COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Repository Activity Overview */}
            <ChartCard
              title="Repository Activity Overview"
              icon={Activity}
              className="mb-12"
            >
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={areaChartData}>
                  <defs>
                    <linearGradient id="colorStars" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={CHART_COLORS.primary}
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor={CHART_COLORS.primary}
                        stopOpacity={0}
                      />
                    </linearGradient>
                    <linearGradient id="colorForks" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={CHART_COLORS.secondary}
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor={CHART_COLORS.secondary}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="stars"
                    name="Stars"
                    stroke={CHART_COLORS.primary}
                    strokeWidth={2}
                    fill="url(#colorStars)"
                  />
                  <Area
                    type="monotone"
                    dataKey="forks"
                    name="Forks"
                    stroke={CHART_COLORS.secondary}
                    strokeWidth={2}
                    fill="url(#colorForks)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* All Repositories with Search and Pagination */}
            <motion.div
              id="repositories-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                  <GitBranch className="w-6 h-6 text-cyan-400" />
                  All Repositories
                  {isRefreshing && (
                    <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
                  )}
                </h3>
              </div>

              {/* Search Bar & Controls Toolbar */}
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 mb-6 mt-4">
                <div className="relative flex-1 group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-10">
                    <Search className="w-5 h-5 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repositories by name, description, language..."
                    className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-gray-800/70 border border-gray-700/50 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 backdrop-blur-sm text-sm sm:text-base"
                  />
                  <AnimatePresence>
                    {searchQuery && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setSearchQuery("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-700/50 text-gray-400 hover:text-white transition-colors cursor-pointer"
                        aria-label="Clear search"
                      >
                        <X className="w-4 h-4" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                {/* Dropdown Filter */}
                <div className="relative" ref={filterDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
                    className="w-full sm:w-auto px-4 py-3.5 rounded-xl bg-gray-800/70 border border-gray-700/50 hover:border-cyan-500/50 text-white flex items-center justify-between sm:justify-start gap-2.5 transition-all duration-300 backdrop-blur-sm cursor-pointer text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-cyan-400" />
                      <span className="text-gray-400 text-xs uppercase tracking-wider hidden md:inline">
                        Type:
                      </span>
                      <span className="text-white capitalize flex items-center gap-1.5">
                        {visibilityFilter === "all" && "All Repositories"}
                        {visibilityFilter === "public" && (
                          <>
                            <Unlock className="w-3.5 h-3.5 text-green-400" />
                            Public
                          </>
                        )}
                        {visibilityFilter === "private" && (
                          <>
                            <Lock className="w-3.5 h-3.5 text-amber-400" />
                            Private
                          </>
                        )}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                        isFilterDropdownOpen ? "rotate-180 text-cyan-400" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isFilterDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-full sm:w-56 p-1.5 rounded-xl bg-gray-850/95 backdrop-blur-md bg-gray-900 border border-gray-700/80 shadow-2xl z-30"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setVisibilityFilter("all");
                            setIsFilterDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                            visibilityFilter === "all"
                              ? "bg-cyan-500/15 text-cyan-300 font-semibold border border-cyan-500/30"
                              : "text-gray-300 hover:bg-gray-800 hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <FolderGit2 className="w-4 h-4 text-cyan-400" />
                            All Repositories
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400 border border-gray-700">
                            {githubStats?.allRepos.length || 0}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setVisibilityFilter("public");
                            setIsFilterDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-all duration-200 cursor-pointer mt-1 ${
                            visibilityFilter === "public"
                              ? "bg-green-500/15 text-green-300 font-semibold border border-green-500/30"
                              : "text-gray-300 hover:bg-gray-800 hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Unlock className="w-4 h-4 text-green-400" />
                            Public Only
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                            {publicRepoCount}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setVisibilityFilter("private");
                            setIsFilterDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-all duration-200 cursor-pointer mt-1 ${
                            visibilityFilter === "private"
                              ? "bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30"
                              : "text-gray-300 hover:bg-gray-800 hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Lock className="w-4 h-4 text-amber-400" />
                            Private Only
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            {privateRepoCount}
                          </span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sort & View Switcher */}
                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSortBy((prev) => (prev === "updated" ? "stars" : "updated"))
                    }
                    className="px-3.5 py-3 rounded-xl bg-gray-800/70 border border-gray-700/50 hover:border-cyan-500/50 text-xs sm:text-sm font-medium text-gray-300 hover:text-cyan-300 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>{sortBy === "stars" ? "Most Stars" : "Recent"}</span>
                  </button>

                  <div className="flex items-center p-1 rounded-xl bg-gray-900/70 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      aria-label="Grid view"
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${
                        viewMode === "grid"
                          ? "bg-cyan-500/20 text-cyan-300"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <LayoutGrid size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      aria-label="List view"
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${
                        viewMode === "list"
                          ? "bg-cyan-500/20 text-cyan-300"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <List size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-gray-500 mb-6">
                {searchQuery ? (
                  <>
                    Found{" "}
                    <span className="text-cyan-400 font-semibold">
                      {filteredRepos.length}
                    </span>{" "}
                    {filteredRepos.length === 1 ? "repository" : "repositories"}{" "}
                    matching “
                    <span className="text-gray-300">{searchQuery}</span>”
                  </>
                ) : (
                  <>
                    Showing{" "}
                    {filteredRepos.length > 0
                      ? (currentPage - 1) * REPOS_PER_PAGE + 1
                      : 0}{" "}
                    -{" "}
                    {Math.min(
                      currentPage * REPOS_PER_PAGE,
                      filteredRepos.length,
                    )}{" "}
                    of {filteredRepos.length} repositories
                    {GITHUB_TOKEN && (
                      <span className="text-gray-600">
                        {" "}
                        ({publicRepoCount} public, {privateRepoCount} private)
                      </span>
                    )}
                  </>
                )}
              </p>

              {filteredRepos.length === 0 && searchQuery ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16 rounded-2xl bg-gray-800/30 border border-gray-700/30"
                >
                  <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg mb-2">
                    No repositories found
                  </p>
                  <p className="text-gray-500 text-sm">
                    Try searching with different keywords
                  </p>
                </motion.div>
              ) : (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
                      : "flex flex-col gap-3.5"
                  }
                >
                  {currentPageRepos.map((repo, index) => (
                    <motion.a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      whileHover={viewMode === "grid" ? { y: -5 } : { x: 4 }}
                      className={`group rounded-2xl bg-gray-900/80 backdrop-blur-xl border transition-all duration-300 shadow-lg ${
                        repo.isPrivate
                          ? "border-amber-500/25 hover:border-amber-400/60"
                          : "border-white/10 hover:border-cyan-500/50"
                      } ${
                        viewMode === "grid"
                          ? "p-6 flex flex-col justify-between"
                          : "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      }`}
                    >
                      <div className={viewMode === "list" ? "flex-1 min-w-0" : ""}>
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2 min-w-0">
                            <FolderGit2 className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                            <span className="truncate">{repo.name}</span>
                          </h4>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {repo.isPrivate ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-medium">
                                <Lock className="w-3 h-3" />
                                Private
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-[11px] font-medium">
                                <Unlock className="w-3 h-3" />
                                Public
                              </span>
                            )}
                            <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                        <p
                          className={`text-gray-400 text-xs sm:text-sm ${
                            viewMode === "grid" ? "mb-4 line-clamp-2 min-h-[40px]" : "line-clamp-1"
                          }`}
                        >
                          {repo.description}
                        </p>
                      </div>

                      <div
                        className={
                          viewMode === "grid"
                            ? "pt-3 border-t border-white/5"
                            : "flex items-center gap-5 shrink-0"
                        }
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: repo.languageColor }}
                            />
                            <span className="text-gray-300 text-xs sm:text-sm font-medium">
                              {repo.language}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-gray-400 text-xs sm:text-sm">
                            <span className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stars}
                            </span>
                            <span className="flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5 text-cyan-400" /> {repo.forks}
                            </span>
                          </div>
                        </div>
                        {viewMode === "grid" && (
                          <p className="text-gray-500 text-xs mt-2.5 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Updated {repo.updatedAt}
                          </p>
                        )}
                      </div>
                    </motion.a>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Coding Journey Section */}
      {githubStats && (
        <section className="relative py-16 lg:py-24">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-violet-500/5" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  Coding Journey
                </span>
              </h2>
              <p className="text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto">
                A passion for code that grows stronger{" "}
                <span className="text-cyan-400 font-semibold">every day</span>
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  icon: Code2,
                  title: "Languages Used",
                  value: githubStats.languages.length,
                  description: "Different programming languages",
                  color: "from-cyan-500 to-blue-500",
                },
                {
                  icon: Calendar,
                  title: "Active Since",
                  value: githubStats.user
                    ? new Date(githubStats.user.created_at).getFullYear()
                    : "N/A",
                  description: "Consistent coding journey",
                  color: "from-violet-500 to-purple-500",
                },
                {
                  icon: FolderGit2,
                  title: "Repositories",
                  value:
                    privateRepoCount > 0
                      ? publicRepoCount + privateRepoCount
                      : githubStats.user?.public_repos || publicRepoCount,
                  description:
                    privateRepoCount > 0
                      ? `${publicRepoCount} public · ${privateRepoCount} private`
                      : "Public projects on GitHub",
                  color: "from-green-500 to-emerald-500",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="text-center p-8 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${item.color} mb-6`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                    {item.value}
                  </h3>
                  <p className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </p>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default StatsPage;
