import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, type ColorScheme, type ThemeMode } from '../data/portfolio';
import { LeetCodeIcon, MonogramAJ } from './EditorialPrimitives';
import { ambientAudio } from '../utils/ambientAudio';
import { trackEvent } from '../utils/analytics';

interface NavigationProps {
  theme: ThemeMode;
  colorScheme: ColorScheme;
  onToggleColorScheme: () => void;
  onNavigate: (hash: string) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const MENU_ITEMS = [
  { num: '01', label: 'ABOUT', sub: 'Profile & Education', target: '#about' },
  { num: '02', label: 'SKILLS', sub: 'Full Stack · AI · DevOps', target: '#skills' },
  { num: '03', label: 'PROJECTS', sub: 'Apna Video Call · LegalAI · QuickShow · HomelyHub', target: '#projects' },
  { num: '04', label: 'EXPERIENCE', sub: 'WeIntern (Current) · Emertxe', target: '#experience' },
  { num: '05', label: 'CAREER', sub: 'Certs · Timeline · Honors', target: '#career' },
  { num: '06', label: 'GITHUB', sub: '30 Public Repositories', target: '#github' },
  { num: '07', label: 'CONTACT', sub: 'Hire & Collaborate', target: '#contact' },
];

export function Navigation({
  theme,
  colorScheme,
  onToggleColorScheme,
  onNavigate,
  onOpenContact,
  onOpenResume,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isCreamBand = theme === 'cream';
  const isDarkScheme = colorScheme === 'dark';

  const navInk = menuOpen
    ? 'text-[#ECE8DC]'
    : isCreamBand
      ? isDarkScheme
        ? 'text-[#ECE8DC]'
        : 'text-[#111111]'
      : 'text-[#ECE8DC]';

  const navBgStyle = menuOpen
    ? 'transparent'
    : isCreamBand
      ? `linear-gradient(to bottom, var(--nav-cream-scrim) 0%, var(--nav-cream-scrim) 45%, rgba(0,0,0,0) 100%)`
      : theme === 'red'
        ? 'linear-gradient(to bottom, rgba(226,43,35,0.88) 0%, rgba(226,43,35,0.55) 50%, rgba(226,43,35,0.0) 100%)'
        : theme === 'sand'
          ? 'linear-gradient(to bottom, rgba(123,104,80,0.88) 0%, rgba(123,104,80,0.52) 50%, rgba(123,104,80,0.0) 100%)'
          : 'linear-gradient(to bottom, rgba(43,91,158,0.88) 0%, rgba(43,91,158,0.55) 50%, rgba(43,91,158,0.0) 100%)';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleCopyEmail = async () => {
    ambientAudio.tick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleLinkClick = (target: string) => {
    ambientAudio.tick();
    setMenuOpen(false);
    window.setTimeout(() => onNavigate(target), 200);
  };

  return (
    <>
      {/* Fixed Editorial Bar with Theme Toggle & Dynamic Band Ink */}
      <header
        className={`fixed top-0 inset-x-0 z-[105] transition-colors duration-300 pointer-events-none ${
          menuOpen ? '' : 'backdrop-blur-[6px]'
        } ${navInk}`}
        style={{ background: navBgStyle }}
        data-theme-current={theme}
      >
        <nav
          aria-label="Primary Navigation"
          className="w-full px-4 sm:px-6 md:px-9 lg:px-12 h-16 md:h-20 flex items-center justify-between pointer-events-auto"
        >
          {/* Left group */}
          <div className="flex items-center gap-3 md:gap-6 lg:gap-7 hover-dim-group shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('#skills')}
              onMouseEnter={() => ambientAudio.tick()}
              className="hidden md:inline-flex items-center min-h-[40px] type-nav whitespace-nowrap hover-dim-item cursor-pointer"
            >
              SKILLS
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('#projects')}
              onMouseEnter={() => ambientAudio.tick()}
              className="hidden sm:inline-flex items-center min-h-[40px] type-nav whitespace-nowrap hover-dim-item cursor-pointer"
            >
              PROJECTS
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('#career')}
              onMouseEnter={() => ambientAudio.tick()}
              className="hidden lg:inline-flex items-center min-h-[40px] type-nav whitespace-nowrap hover-dim-item cursor-pointer"
            >
              CAREER
            </button>
            <button
              type="button"
              onClick={() => {
                ambientAudio.tick();
                setMenuOpen(false);
                onOpenContact();
              }}
              onMouseEnter={() => ambientAudio.tick()}
              className="inline-flex items-center min-h-[40px] type-nav whitespace-nowrap hover-dim-item cursor-pointer sm:hidden"
            >
              HIRE
            </button>
          </div>

          {/* Center angular AJ monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('#top')}
            onMouseEnter={() => ambientAudio.tick()}
            aria-label="Back to top"
            className="absolute left-1/2 -translate-x-1/2 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            <MonogramAJ className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          {/* Right group: Theme Toggle + Resume + Menu */}
          <div className="flex items-center gap-2.5 sm:gap-4 md:gap-6 hover-dim-group shrink-0">
            <button
              type="button"
              onClick={() => {
                ambientAudio.tick();
                onToggleColorScheme();
              }}
              aria-label={`Switch to ${isDarkScheme ? 'light' : 'dark'} theme`}
              title={`Switch to ${isDarkScheme ? 'light' : 'dark'} mode`}
              className="hover-dim-item inline-flex items-center justify-center gap-1.5 min-h-[36px] min-w-[36px] type-nav whitespace-nowrap cursor-pointer border border-current/30 px-2 sm:px-2.5 py-1 hover:border-current transition-colors"
            >
              {isDarkScheme ? (
                <Sun className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Moon className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="hidden lg:inline">{isDarkScheme ? 'LIGHT' : 'DARK'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                ambientAudio.tick();
                setMenuOpen(false);
                onOpenResume();
              }}
              onMouseEnter={() => ambientAudio.tick()}
              className="hidden sm:inline-flex items-center min-h-[40px] type-nav whitespace-nowrap hover-dim-item cursor-pointer"
            >
              RESUME
            </button>

            <button
              type="button"
              onClick={() => {
                ambientAudio.tick();
                setMenuOpen((prev) => !prev);
              }}
              onMouseEnter={() => ambientAudio.tick()}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              className="type-nav inline-flex items-center min-h-[40px] gap-1.5 whitespace-nowrap cursor-pointer transition-opacity hover:opacity-70"
            >
              <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
              {menuOpen && <X className="w-4 h-4" strokeWidth={2.5} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Crimson Navigation Curtain */}
      <div
        id="fullscreen-menu"
        className={`menu-curtain ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="menu-curtain-bg" />

        <div
          className="relative z-10 h-full w-full flex flex-col justify-between px-5 sm:px-6 md:px-12 lg:px-16 pt-18 md:pt-20 pb-16 md:pb-8 overflow-y-auto"
          data-lenis-prevent
        >
          <ul className="flex flex-col gap-0 hover-dim-group my-auto">
            {MENU_ITEMS.map((item, idx) => (
              <li key={item.num} className="menu-link-wrap">
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  onMouseEnter={() => ambientAudio.tick()}
                  className="menu-link-inner hover-dim-item group cursor-pointer text-left w-full py-0.5"
                  style={{
                    transitionDelay: menuOpen
                      ? `${0.24 + idx * 0.044}s`
                      : `${(MENU_ITEMS.length - idx) * 0.02}s`,
                  }}
                >
                  <span className="type-accent text-[#E8EE26] text-base md:text-xl w-7 sm:w-8 md:w-10 shrink-0">
                    {item.num}
                  </span>
                  <span className="type-display text-[#ECE8DC] group-hover:text-[#E8EE26] transition-colors text-[clamp(2rem,4.9vw,4.5rem)] leading-[0.88]">
                    {item.label}
                  </span>
                  <span className="hidden md:inline-block type-mono text-[#ECE8DC]/75 group-hover:text-[#ECE8DC] ml-3 uppercase truncate max-w-[34vw]">
                    — {item.sub}
                  </span>
                  <ArrowUpRight className="ml-auto hidden md:block w-7 h-7 text-[#E8EE26] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>

          {/* Bottom contact + social strip */}
          <div
            className={`border-t border-[#ECE8DC]/25 pt-4 mt-4 md:pr-20 flex flex-col md:flex-row md:items-end justify-between gap-4 text-[#ECE8DC] transition-opacity duration-500 ${
              menuOpen ? 'opacity-100 delay-500' : 'opacity-0'
            }`}
          >
            <div className="space-y-1 min-w-0">
              <p className="type-accent text-lg md:text-xl text-[#E8EE26]">
                {PROFILE.location}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="underline underline-offset-4 break-all sm:break-normal hover:text-[#E8EE26] transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 type-mono text-xs border border-[#ECE8DC]/40 px-2.5 py-1 hover:bg-[#E8EE26] hover:text-[#111111] hover:border-[#E8EE26] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'COPIED' : 'COPY'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 type-nav">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('github_profile_click', { source: 'menu' })}
                className="inline-flex items-center gap-1.5 hover:text-[#E8EE26] transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('linkedin_click', { source: 'menu' })}
                className="inline-flex items-center gap-1.5 hover:text-[#E8EE26] transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('leetcode_click', { source: 'menu' })}
                className="inline-flex items-center gap-1.5 hover:text-[#E8EE26] transition-colors"
              >
                <LeetCodeIcon className="w-4 h-4" /> LeetCode
              </a>
              <a
                href={PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E8EE26] transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.setTimeout(onOpenResume, 220);
                }}
                className="underline underline-offset-4 hover:text-[#E8EE26] transition-colors cursor-pointer"
              >
                RESUME
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
