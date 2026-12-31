import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, GitBranch } from 'lucide-react';
import { GITHUB_VERIFIED } from '../data/portfolio';
import { BracketButton } from './EditorialPrimitives';

interface LiveProfileStats {
  public_repos: number;
  followers: number;
  following: number;
}

/** GitHub Activity & Verified Public Repositories Section (Zero fake heatmaps or fabricated stats) */
export function GitHubSection() {
  const [liveStats, setLiveStats] = useState<LiveProfileStats | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_VERIFIED.username}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setLiveStats({
            public_repos: data.public_repos,
            followers: data.followers ?? 0,
            following: data.following ?? 0,
          });
        }
      })
      .catch(() => {
        // Fallback silently to verified static repository count and direct profile link
      });
    return () => controller.abort();
  }, []);

  const repoCount = liveStats?.public_repos ?? GITHUB_VERIFIED.publicReposCount;

  return (
    <section
      id="github"
      data-theme="cream"
      className="relative theme-canvas px-5 md:px-10 lg:px-14 py-20 md:py-28 border-t theme-border"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="type-accent text-xl md:text-2xl text-[#E22B23]">
              Open Source &amp; Repositories
            </p>
            <h2 className="type-display type-120 theme-heading mt-1">
              GITHUB ACTIVITY
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="border theme-border px-4 py-2.5 theme-surface flex items-center gap-3">
              <Github className="w-5 h-5 text-[#E22B23]" />
              <div>
                <p className="type-mono text-[0.62rem] uppercase theme-muted">
                  @{GITHUB_VERIFIED.username}
                </p>
                <p className="type-display text-2xl theme-heading leading-none">
                  {repoCount} PUBLIC REPOS
                </p>
              </div>
            </div>

            <BracketButton
              href={GITHUB_VERIFIED.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="theme-heading hover:text-[#E22B23]"
            >
              VISIT GITHUB
            </BracketButton>
          </div>
        </div>

        {/* Highlighted Real Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GITHUB_VERIFIED.highlightedRepos.map((repo) => (
            <article
              key={repo.name}
              data-reveal-block
              className="min-w-0 border theme-border theme-surface p-5 md:p-6 flex flex-col justify-between gap-5 group hover:border-[#E22B23] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 type-mono text-[0.68rem] uppercase text-[#E22B23]">
                    <GitBranch className="w-3.5 h-3.5" />
                    {repo.language}
                  </span>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${repo.name} on GitHub`}
                    className="theme-muted hover:text-[#E22B23] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="type-display text-2xl sm:text-3xl theme-heading leading-none break-words group-hover:text-[#E22B23] transition-colors">
                  {repo.name}
                </h3>

                <p className="type-body text-sm theme-muted leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="pt-3 border-t theme-border flex items-center justify-between gap-3 type-mono text-[0.68rem] uppercase">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 theme-heading hover:text-[#E22B23] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" /> Source Code
                </a>
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#E22B23] hover:underline underline-offset-4"
                  >
                    Live <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="type-mono text-[0.68rem] theme-muted">
          * Live public repository count fetched directly from the GitHub REST API for{' '}
          <a
            href={GITHUB_VERIFIED.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-[#E22B23]"
          >
            github.com/{GITHUB_VERIFIED.username}
          </a>{' '}
          (joined {GITHUB_VERIFIED.joined}). No simulated contribution graphs are displayed.
        </p>
      </div>
    </section>
  );
}
