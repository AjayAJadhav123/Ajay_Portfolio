import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Calendar,
  ExternalLink,
  FileText,
  FolderGit2,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sun,
  Users,
  X,
} from 'lucide-react';
import type { ColorScheme } from '../data/portfolio';

type DateRangeKey = 'today' | '7d' | '30d' | 'all';
type NavTab = 'overview' | 'projects' | 'contacts' | 'setup';

interface AnalyticsSummary {
  totalVisitors: number;
  uniqueVisitors: number;
  totalPageViews: number;
  resumeClicks: number;
  whatsappClicks: number;
  emailClicks: number;
  phoneClicks: number;
  linkedinClicks: number;
  githubProfileClicks: number;
  leetcodeClicks: number;
  contactFormSubmissions: number;
  sectionEngagements: number;
}

interface TrendPoint {
  x: string;
  y: number;
}

interface ProjectMetric {
  name: string;
  liveDemo: number;
  github: number;
  total: number;
}

interface StatsResponse {
  configured: boolean;
  missingEnvVars?: string[];
  message?: string;
  error?: string;
  range?: DateRangeKey;
  summary?: AnalyticsSummary;
  trends?: {
    pageviews: TrendPoint[];
    visitors: TrendPoint[];
  };
  projects?: ProjectMetric[];
}

const DATE_FILTERS: { key: DateRangeKey; label: string }[] = [
  { key: 'today', label: 'Today' },
  { key: '7d', label: 'Last 7 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: 'all', label: 'All Time' },
];

export default function AnalyticsDashboard() {
  const [colorScheme, setColorScheme] = useState<ColorScheme>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('ajay-color-scheme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordConfigured, setPasswordConfigured] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [range, setRange] = useState<DateRangeKey>('7d');
  const [statsLoading, setStatsLoading] = useState(false);
  const [stats, setStats] = useState<StatsResponse | null>(null);

  useEffect(() => {
    document.documentElement.dataset.colorScheme = colorScheme;
    try {
      window.localStorage.setItem('ajay-color-scheme', colorScheme);
    } catch {
      // ignore
    }
  }, [colorScheme]);

  // Prevent search engines from indexing private /analytics route
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    document.title = 'Private Analytics — Ajay Jadhav Portfolio';
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch('/api/analytics-auth', { credentials: 'include' });
      if (!res.ok) {
        setAuthChecked(true);
        return;
      }
      const data = (await res.json()) as {
        authenticated?: boolean;
        passwordConfigured?: boolean;
      };
      setAuthenticated(Boolean(data.authenticated));
      setPasswordConfigured(data.passwordConfigured !== false);
    } catch {
      // local Vite dev without Vercel functions returns 404/network
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const loadStats = useCallback(async (selectedRange: DateRangeKey) => {
    setStatsLoading(true);
    try {
      const res = await fetch(`/api/analytics-stats?range=${selectedRange}`, {
        credentials: 'include',
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as StatsResponse;
      setStats(data);
    } catch {
      setStats({
        configured: false,
        error: 'Unable to reach /api/analytics-stats. Deploy on Vercel or run with `vercel dev`.',
      });
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadStats(range);
    }
  }, [authenticated, range, loadStats]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/analytics-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPassword('');
      setAuthenticated(true);
    } catch {
      setAuthError('Serverless auth endpoint unavailable locally. Deploy to Vercel or use `vercel dev`.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/analytics-auth', { method: 'DELETE', credentials: 'include' }).catch(() => {});
    setAuthenticated(false);
    setStats(null);
  };

  const summary = stats?.summary;
  const projects = stats?.projects || [];
  const pageviews = stats?.trends?.pageviews || [];
  const visitors = stats?.trends?.visitors || [];

  const contactMethods = useMemo(() => {
    if (!summary) return [];
    return [
      { label: 'WhatsApp', count: summary.whatsappClicks, color: '#25D366' },
      { label: 'Email', count: summary.emailClicks, color: '#E8EE26' },
      { label: 'Contact Form', count: summary.contactFormSubmissions, color: '#38BDF8' },
      { label: 'Phone', count: summary.phoneClicks, color: '#A78BFA' },
      { label: 'LinkedIn', count: summary.linkedinClicks, color: '#0A66C2' },
      { label: 'GitHub', count: summary.githubProfileClicks, color: '#E22B23' },
      { label: 'LeetCode', count: summary.leetcodeClicks, color: '#FFA116' },
    ].sort((a, b) => b.count - a.count);
  }, [summary]);

  const topContact = contactMethods[0] && contactMethods[0].count > 0 ? contactMethods[0] : null;
  const topProject = projects[0] && projects[0].total > 0 ? projects[0] : null;

  if (!authChecked) {
    return (
      <div className="min-h-screen theme-canvas flex items-center justify-center p-6">
        <span className="type-mono text-xs uppercase theme-muted">Checking session...</span>
      </div>
    );
  }

  /* ─── Private Login Gate ─── */
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#102E6A] text-[#ECE8DC] flex flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-[440px] rounded-2xl border-2 border-[#E8EE26] bg-[#111318] p-6 sm:p-8 space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between border-b border-[#ECE8DC]/15 pb-4">
            <div className="flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-[#E8EE26]" />
              <span className="type-mono text-xs uppercase text-[#E8EE26]">
                Private Analytics Access
              </span>
            </div>
            <a
              href="/"
              className="inline-flex items-center gap-1 type-mono text-[0.68rem] uppercase text-[#ECE8DC]/75 hover:text-[#E8EE26]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Portfolio
            </a>
          </div>

          <div>
            <h1 className="type-display text-4xl text-[#ECE8DC] leading-none">
              PORTFOLIO <span className="text-[#E8EE26]">ANALYTICS</span>
            </h1>
            <p className="type-body text-sm text-[#ECE8DC]/75 mt-2">
              Protected owner dashboard backed by Umami Analytics API. Zero visitor PII or IP
              addresses are stored or displayed.
            </p>
          </div>

          {!passwordConfigured && (
            <div className="rounded-lg border border-[#E8EE26]/60 bg-[#E8EE26]/10 p-3.5 text-xs text-[#ECE8DC]/90 space-y-1">
              <p className="type-mono text-[#E8EE26] uppercase">Server Setup Required</p>
              <p>
                Set <code className="text-[#E8EE26]">ANALYTICS_DASHBOARD_PASSWORD</code> in your
                Vercel Project Environment Variables before signing in.
              </p>
            </div>
          )}

          {authError && (
            <div className="rounded-lg border border-[#E22B23] bg-[#E22B23]/15 p-3 text-xs text-[#ECE8DC]">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/70">
                Admin Passcode
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter dashboard passcode"
                className="w-full min-h-[46px] rounded-lg bg-[#181B22] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
              />
            </label>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[#E8EE26] text-[#111111] py-3 rounded-lg type-nav font-bold hover:bg-[#ECE8DC] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {authLoading ? 'VERIFYING...' : 'SIGN IN TO ANALYTICS'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ─── Authenticated Analytics Dashboard ─── */
  return (
    <div className="min-h-screen theme-canvas flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b theme-border theme-surface">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open dashboard navigation"
            className="p-2 border theme-border rounded-lg theme-heading"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="type-display text-2xl theme-heading leading-none">
            ANALYTICS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setColorScheme((c) => (c === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
            className="p-2 border theme-border rounded-lg theme-heading"
          >
            {colorScheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sign out"
            className="p-2 border theme-border rounded-lg text-[#E22B23]"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Responsive Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#102E6A] text-[#ECE8DC] p-6 flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="type-mono text-[0.64rem] uppercase text-[#E8EE26]">
                Ajay Jadhav
              </p>
              <h2 className="type-display text-3xl text-[#ECE8DC] leading-none mt-1">
                ANALYTICS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden p-1.5 text-[#ECE8DC]/80 hover:text-[#E8EE26]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1.5" aria-label="Dashboard Sections">
            {(
              [
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'projects', label: 'Projects', icon: FolderGit2 },
                { id: 'contacts', label: 'Contact Channels', icon: MessageSquare },
                { id: 'setup', label: 'Setup & Privacy', icon: ShieldCheck },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg type-nav text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E8EE26] text-[#111111] font-bold'
                      : 'text-[#ECE8DC]/85 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 pt-6 border-t border-white/15">
          <button
            type="button"
            onClick={() => setColorScheme((c) => (c === 'dark' ? 'light' : 'dark'))}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-white/20 text-xs type-mono uppercase hover:border-[#E8EE26] hover:text-[#E8EE26] cursor-pointer"
          >
            {colorScheme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {colorScheme === 'dark' ? 'Light Theme' : 'Dark Theme'}
          </button>

          <a
            href="/"
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-white/20 text-xs type-mono uppercase hover:border-[#E8EE26] hover:text-[#E8EE26]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </a>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-[#E22B23]/60 text-xs type-mono uppercase text-[#FCA5A5] hover:bg-[#E22B23] hover:text-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10 space-y-6">
        {/* Top Bar with Date Range Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b theme-border pb-5">
          <div>
            <p className="type-mono text-[0.66rem] uppercase text-[#E22B23]">
              Real-Time Telemetry · Cookie-less Umami Proxy
            </p>
            <h1 className="type-display text-3xl sm:text-4xl theme-heading leading-none mt-1">
              RECRUITER &amp; VISITOR INSIGHTS
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 border theme-border rounded-lg p-1 theme-surface">
              <Calendar className="w-3.5 h-3.5 theme-muted ml-2 mr-1" />
              {DATE_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setRange(f.key)}
                  className={`px-2.5 py-1.5 rounded-md type-mono text-[0.66rem] uppercase transition-colors cursor-pointer ${
                    range === f.key
                      ? 'bg-[#102E6A] text-[#E8EE26] font-semibold'
                      : 'theme-muted hover:text-[#E22B23]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => loadStats(range)}
              disabled={statsLoading}
              aria-label="Refresh stats"
              className="p-2.5 border theme-border rounded-lg theme-surface theme-heading hover:border-[#E22B23] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${statsLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Unconfigured Provider Notice (Honest, Zero Fake Data) */}
        {stats && !stats.configured && (
          <div className="rounded-xl border-2 border-[#E22B23] theme-surface p-6 space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#E22B23] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="type-display text-2xl theme-heading leading-[1.15]">
                  ANALYTICS PROVIDER CREDENTIALS REQUIRED
                </h2>
                <p className="type-body text-sm theme-muted">
                  {stats.error ||
                    stats.message ||
                    'Add your Umami credentials in Vercel Environment Variables to populate real metrics.'}
                </p>
              </div>
            </div>
            {stats.missingEnvVars && stats.missingEnvVars.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {stats.missingEnvVars.map((envName) => (
                  <code
                    key={envName}
                    className="type-mono text-xs px-2.5 py-1 rounded border theme-border text-[#E22B23]"
                  >
                    {envName}
                  </code>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Error Banner */}
        {stats?.configured && stats.error && (
          <div className="rounded-xl border border-[#E22B23] bg-[#E22B23]/10 p-4 text-sm theme-heading">
            {stats.error}
          </div>
        )}

        {/* KPI Cards */}
        {(activeTab === 'overview' || activeTab === 'projects' || activeTab === 'contacts') && (
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              {
                label: 'Total Visitors',
                value: summary ? String(summary.totalVisitors) : '—',
                icon: Users,
                accent: '#E8EE26',
              },
              {
                label: 'Unique Visitors',
                value: summary ? String(summary.uniqueVisitors) : '—',
                icon: Activity,
                accent: '#38BDF8',
              },
              {
                label: 'Total Page Views',
                value: summary ? String(summary.totalPageViews) : '—',
                icon: BarChart3,
                accent: '#E22B23',
              },
              {
                label: 'Resume Clicks',
                value: summary ? String(summary.resumeClicks) : '—',
                icon: FileText,
                accent: '#4ADE80',
              },
              {
                label: 'WhatsApp Clicks',
                value: summary ? String(summary.whatsappClicks) : '—',
                icon: MessageSquare,
                accent: '#25D366',
              },
              {
                label: 'Email Clicks',
                value: summary ? String(summary.emailClicks) : '—',
                icon: Mail,
                accent: '#E8EE26',
              },
              {
                label: 'Top Project',
                value: topProject ? `${topProject.name} (${topProject.total})` : '—',
                icon: ExternalLink,
                accent: '#38BDF8',
              },
              {
                label: 'Top Contact Method',
                value: topContact ? `${topContact.label} (${topContact.count})` : '—',
                icon: MessageSquare,
                accent: '#25D366',
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-xl border theme-border theme-surface p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="type-mono text-[0.66rem] uppercase theme-muted">
                      {kpi.label}
                    </span>
                    <Icon className="w-4 h-4 shrink-0" style={{ color: kpi.accent }} />
                  </div>
                  <p className="type-display text-3xl theme-heading leading-tight break-words">
                    {kpi.value}
                  </p>
                </div>
              );
            })}
          </section>
        )}

        {/* Visitor Trends SVG Chart */}
        {activeTab === 'overview' && (
          <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="type-display text-2xl theme-heading">VISITOR TRENDS OVER TIME</h2>
              <span className="type-mono text-[0.66rem] uppercase theme-muted">
                Page Views &amp; Sessions
              </span>
            </div>
            <TrendSvgChart pageviews={pageviews} visitors={visitors} />
          </section>
        )}

        {/* Project Engagement + Contact Channel Charts */}
        {(activeTab === 'overview' || activeTab === 'projects' || activeTab === 'contacts') && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {(activeTab === 'overview' || activeTab === 'projects') && (
              <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="type-display text-2xl theme-heading">PROJECT ENGAGEMENT</h2>
                  <span className="type-mono text-[0.64rem] uppercase theme-muted">
                    Live Demo vs GitHub
                  </span>
                </div>
                {projects.length === 0 ? (
                  <p className="type-body text-sm theme-muted py-6">
                    No project click events recorded in this date window yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {projects.map((p) => {
                      const maxTotal = Math.max(...projects.map((x) => x.total), 1);
                      const pct = Math.round((p.total / maxTotal) * 100);
                      return (
                        <div key={p.name} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold theme-heading">{p.name}</span>
                            <span className="type-mono theme-muted">
                              {p.liveDemo} Demo · {p.github} GitHub
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-black/15 dark:bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#E22B23]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {(activeTab === 'overview' || activeTab === 'contacts') && (
              <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="type-display text-2xl theme-heading">CONTACT INTERACTIONS</h2>
                  <span className="type-mono text-[0.64rem] uppercase theme-muted">
                    Channel Breakdown
                  </span>
                </div>
                {!summary ? (
                  <p className="type-body text-sm theme-muted py-6">
                    Connect Umami credentials to view contact channel clicks.
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    {contactMethods.map((item) => {
                      const maxVal = Math.max(...contactMethods.map((c) => c.count), 1);
                      const pct = Math.round((item.count / maxVal) * 100);
                      return (
                        <div key={item.label} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold theme-heading">{item.label}</span>
                            <span className="type-mono theme-muted">{item.count}</span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-black/15 dark:bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{ width: `${pct}%`, backgroundColor: item.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* Setup & Privacy Guide Tab */}
        {activeTab === 'setup' && (
          <section className="rounded-xl border theme-border theme-surface p-6 space-y-4">
            <h2 className="type-display text-2xl theme-heading">
              UMAMI + VERCEL ENVIRONMENT SETUP
            </h2>
            <ol className="list-decimal list-inside space-y-2 type-body text-sm theme-muted">
              <li>Create a free website in Umami Cloud (or self-hosted Umami) and copy the Website UUID.</li>
              <li>Generate an Umami API Key under Account → API Keys.</li>
              <li>
                Add <code>VITE_UMAMI_WEBSITE_ID</code>, <code>VITE_UMAMI_SCRIPT_URL</code>,{' '}
                <code>UMAMI_API_URL</code>, <code>UMAMI_API_KEY</code>,{' '}
                <code>UMAMI_WEBSITE_ID</code>, <code>ANALYTICS_DASHBOARD_PASSWORD</code>, and{' '}
                <code>ANALYTICS_SESSION_SECRET</code> in Vercel Project Settings → Environment Variables.
              </li>
              <li>Redeploy on Vercel. Tracking starts automatically once a visitor accepts the privacy prompt.</li>
            </ol>
          </section>
        )}
      </main>
    </div>
  );
}

function TrendSvgChart({
  pageviews,
  visitors,
}: {
  pageviews: TrendPoint[];
  visitors: TrendPoint[];
}) {
  if (!pageviews.length && !visitors.length) {
    return (
      <p className="type-body text-sm theme-muted py-10 text-center">
        No time-series visitor points available for this date range yet.
      </p>
    );
  }

  const points = pageviews.length ? pageviews : visitors;
  const maxY = Math.max(...points.map((p) => p.y), ...visitors.map((v) => v.y), 1);
  const w = 720;
  const h = 210;
  const pad = 24;

  const toCoords = (arr: TrendPoint[]) =>
    arr.map((pt, idx) => {
      const x =
        arr.length === 1
          ? w / 2
          : pad + (idx / (arr.length - 1)) * (w - pad * 2);
      const y = h - pad - (pt.y / maxY) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

  const pvLine = toCoords(pageviews).join(' ');
  const visLine = toCoords(visitors).join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-52 min-w-[320px]"
        role="img"
        aria-label="Visitor trends chart"
      >
        <line
          x1={pad}
          y1={h - pad}
          x2={w - pad}
          y2={h - pad}
          stroke="currentColor"
          strokeOpacity="0.2"
        />
        {pvLine && (
          <polyline
            fill="none"
            stroke="#E22B23"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pvLine}
          />
        )}
        {visLine && (
          <polyline
            fill="none"
            stroke="#25D366"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={visLine}
          />
        )}
      </svg>
      <div className="flex items-center gap-6 type-mono text-[0.66rem] uppercase theme-muted pt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-[#E22B23] inline-block" /> Page Views
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-[#25D366] inline-block" /> Visitors
        </span>
      </div>
    </div>
  );
}
