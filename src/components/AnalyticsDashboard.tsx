import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Info,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ColorScheme } from '../data/portfolio';
import { getAnalyticsConsent, isAnalyticsConfigured } from '../utils/analytics';

type NavTab = 'overview' | 'projects' | 'contacts' | 'setup';

const TRACKED_EVENTS = [
  { event: 'whatsapp_click', desc: 'Hero, Contact & Floating FAB WhatsApp clicks' },
  { event: 'email_click', desc: 'Direct mailto link & copy-email interactions' },
  { event: 'phone_click', desc: 'Direct telephone link clicks' },
  { event: 'resume_download', desc: 'Resume modal & download button clicks' },
  { event: 'github_profile_click', desc: 'Hero, Contact, Menu & GitHub section links' },
  { event: 'linkedin_click', desc: 'Hero, Contact & Menu LinkedIn links' },
  { event: 'leetcode_click', desc: 'Hero, Contact & Menu LeetCode links' },
  { event: 'project_live_demo_click', desc: 'Project Live Demo clicks with project_id/name' },
  { event: 'project_github_click', desc: 'Project source code clicks with project_id/name' },
  { event: 'contact_form_submit', desc: 'Inline & modal contact form submissions' },
  { event: 'section_engagement', desc: 'Viewport section reads across all 9 sections' },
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

  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim() || '';
  const scriptUrl =
    import.meta.env.VITE_UMAMI_SCRIPT_URL?.trim() || 'https://cloud.umami.is/script.js';
  const umamiCloudUrl = websiteId
    ? `https://cloud.umami.is/websites/${websiteId}`
    : 'https://cloud.umami.is/';
  const trackerConfigured = isAnalyticsConfigured();
  const visitorConsent = getAnalyticsConsent();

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
  };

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
              Protected owner dashboard powered by Umami Free Cloud tracking. Zero visitor PII or
              IP addresses are stored or displayed.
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

  /* ─── Authenticated Analytics Dashboard (Umami Free Cloud Plan) ─── */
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
          <span className="type-display text-2xl theme-heading leading-none">ANALYTICS</span>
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
                {PROFILE.fullName}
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b theme-border pb-5">
          <div>
            <p className="type-mono text-[0.66rem] uppercase text-[#E22B23]">
              Umami Free Cloud Plan · Cookie-less Telemetry
            </p>
            <h1 className="type-display text-3xl sm:text-4xl theme-heading leading-[1.08] mt-1">
              RECRUITER &amp; VISITOR INSIGHTS
            </h1>
          </div>

          <a
            href={umamiCloudUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#E8EE26] text-[#111111] px-5 py-3 rounded-lg type-nav text-xs font-bold hover:bg-[#102E6A] hover:text-[#ECE8DC] transition-colors shrink-0"
          >
            OPEN UMAMI CLOUD DASHBOARD <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Honest Umami Free Plan Notice (Zero Fake Metrics or Dummy Charts) */}
        <section className="rounded-xl border-2 border-[#E8EE26]/80 bg-[#102E6A] text-[#ECE8DC] p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#E8EE26] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="type-display text-2xl text-[#E8EE26] leading-[1.15]">
                VIEW LIVE VISITOR &amp; EVENT METRICS IN UMAMI CLOUD
              </h2>
              <p className="type-body text-sm text-[#ECE8DC]/90 leading-relaxed max-w-[78ch]">
                Embedded API statistics and time-series queries require Umami API access (Umami
                Pro or self-hosted). On the <strong>Umami Free Cloud plan</strong>, your portfolio
                sends real page views and custom events directly via{' '}
                <code className="text-[#E8EE26]">{scriptUrl}</code>, and all live visitor counts,
                trends, and event breakdowns are displayed inside your Umami Cloud dashboard.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="rounded-lg border border-white/15 bg-[#0B1938]/70 p-3.5">
              <p className="type-mono text-[0.62rem] uppercase text-[#E8EE26]">Tracker Config</p>
              <p className="type-body text-sm font-semibold mt-1">
                {trackerConfigured ? 'VITE_UMAMI_WEBSITE_ID Set' : 'Awaiting VITE_UMAMI_WEBSITE_ID'}
              </p>
            </div>
            <div className="rounded-lg border border-white/15 bg-[#0B1938]/70 p-3.5">
              <p className="type-mono text-[0.62rem] uppercase text-[#E8EE26]">This Browser Consent</p>
              <p className="type-body text-sm font-semibold mt-1 capitalize">
                {visitorConsent ?? 'Not Yet Chosen'}
              </p>
            </div>
            <div className="rounded-lg border border-white/15 bg-[#0B1938]/70 p-3.5">
              <p className="type-mono text-[0.62rem] uppercase text-[#E8EE26]">Events Wired</p>
              <p className="type-body text-sm font-semibold mt-1">
                {TRACKED_EVENTS.length} Custom Events Active
              </p>
            </div>
          </div>
        </section>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="type-display text-2xl theme-heading leading-[1.12]">
                ACTIVE EVENT INSTRUMENTATION
              </h2>
              <span className="type-mono text-[0.64rem] uppercase theme-muted">
                Sent to Umami Cloud on Visitor Consent
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {TRACKED_EVENTS.map((item) => (
                <div
                  key={item.event}
                  className="rounded-lg border theme-border p-3.5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <code className="type-mono text-xs text-[#E22B23] break-all">{item.event}</code>
                    <p className="type-body text-xs theme-muted mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="type-display text-2xl theme-heading leading-[1.12]">
                TRACKED PROJECT IDENTIFIERS
              </h2>
              <span className="type-mono text-[0.64rem] uppercase theme-muted">
                Filter by project_id in Umami Cloud
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="rounded-lg border theme-border p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="type-display text-xl theme-heading">{proj.fullTitle}</h3>
                    <code className="type-mono text-[0.66rem] px-2 py-0.5 rounded border theme-border text-[#E22B23]">
                      {proj.id}
                    </code>
                  </div>
                  <p className="type-body text-xs theme-muted">
                    Tracks <code>project_live_demo_click</code> &amp;{' '}
                    <code>project_github_click</code> with <code>project_name</code>.
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact Channels Tab */}
        {activeTab === 'contacts' && (
          <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="type-display text-2xl theme-heading leading-[1.12]">
                TRACKED CONTACT &amp; RECRUITER CHANNELS
              </h2>
              <span className="type-mono text-[0.64rem] uppercase theme-muted">
                Filter by source in Umami Cloud
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: 'WhatsApp', event: 'whatsapp_click', sources: 'hero, contact, floating_fab' },
                { name: 'Email', event: 'email_click', sources: 'contact, contact_copy' },
                { name: 'Phone', event: 'phone_click', sources: 'contact' },
                { name: 'Contact Form', event: 'contact_form_submit', sources: 'inline_contact, contact_modal' },
                { name: 'Resume', event: 'resume_download', sources: 'portfolio' },
                { name: 'LinkedIn / GitHub / LeetCode', event: 'linkedin_click / github_profile_click / leetcode_click', sources: 'hero, contact, menu, github_section' },
              ].map((ch) => (
                <div key={ch.name} className="rounded-lg border theme-border p-4 space-y-1">
                  <p className="font-semibold text-sm theme-heading">{ch.name}</p>
                  <code className="block type-mono text-[0.66rem] text-[#E22B23] break-all">
                    {ch.event}
                  </code>
                  <p className="type-mono text-[0.62rem] theme-muted uppercase">
                    Sources: {ch.sources}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Setup & Privacy Tab */}
        {activeTab === 'setup' && (
          <section className="rounded-xl border theme-border theme-surface p-5 sm:p-6 space-y-4">
            <h2 className="type-display text-2xl theme-heading leading-[1.12]">
              UMAMI FREE PLAN SETUP ON VERCEL
            </h2>
            <ol className="list-decimal list-inside space-y-2 type-body text-sm theme-muted">
              <li>Sign in to Umami Cloud (Free Plan), add your portfolio domain, and copy the Website UUID.</li>
              <li>
                In Vercel Project Settings → Environment Variables, set only:
                <ul className="list-disc list-inside pl-5 pt-1 space-y-1 type-mono text-xs">
                  <li>VITE_UMAMI_SCRIPT_URL=https://cloud.umami.is/script.js</li>
                  <li>VITE_UMAMI_WEBSITE_ID=&lt;your-website-uuid&gt;</li>
                  <li>ANALYTICS_DASHBOARD_PASSWORD=&lt;your-private-dashboard-passcode&gt;</li>
                  <li>ANALYTICS_SESSION_SECRET=&lt;random-32+-char-secret&gt;</li>
                </ul>
              </li>
              <li>Redeploy on Vercel. No API key or paid plan is required.</li>
            </ol>
          </section>
        )}
      </main>
    </div>
  );
}
