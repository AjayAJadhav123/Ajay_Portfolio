import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Check,
  Clock,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  Trophy,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CHAPTERS,
  CURRENT_INTERNSHIP,
  ENGINEERING_PILLARS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  type ColorScheme,
  type ProjectItem,
  type ThemeMode,
} from './data/portfolio';
import { Preloader } from './components/Preloader';
import { Navigation } from './components/Navigation';
import {
  BracketButton,
  LeetCodeIcon,
  MonogramAJ,
  SplitChars,
  SplitWords,
  TornEdge,
  WhatsAppIcon,
} from './components/EditorialPrimitives';
import { StickyYearTimeline } from './components/StickyYearTimeline';
import { SeatLockWidget } from './components/SeatLockWidget';
import { StackShowcase } from './components/StackShowcase';
import { GitHubSection } from './components/GitHubSection';
import { PersistentAudioButton } from './components/PersistentAudioButton';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { AnalyticsConsentBanner } from './components/AnalyticsConsentBanner';
import { EditorialChrome } from './components/EditorialChrome';
import {
  CaseStudyDialog,
  ContactDialog,
  ResumeDialog,
} from './components/EditorialModals';
import { ambientAudio } from './utils/ambientAudio';
import { initAnalytics, trackEvent } from './utils/analytics';

gsap.registerPlugin(ScrollTrigger);

function ProjectActionBar({
  project,
  onOpenCaseStudy,
  lightOnDark = false,
}: {
  project: ProjectItem;
  onOpenCaseStudy: () => void;
  lightOnDark?: boolean;
}) {
  const secondaryCls = lightOnDark
    ? 'border-[#ECE8DC]/40 text-[#ECE8DC] hover:border-[#E8EE26] hover:text-[#E8EE26]'
    : 'theme-border theme-heading hover:border-[#E22B23] hover:text-[#E22B23]';

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            trackEvent('project_live_demo_click', {
              project_id: project.id,
              project_name: project.fullTitle,
            })
          }
          className="inline-flex items-center justify-center gap-1.5 bg-[#E22B23] text-[#ECE8DC] px-4 py-2.5 min-h-[42px] type-nav hover:bg-[#102E6A] transition-colors"
        >
          LIVE DEMO <ExternalLink className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 px-3 py-2 border border-dashed theme-border type-mono text-[0.66rem] uppercase theme-muted">
          {project.liveStatusNote ?? 'Source Only'}
        </span>
      )}

      {project.backendUrl && (
        <a
          href={project.backendUrl}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center justify-center gap-1.5 border px-3.5 py-2.5 min-h-[42px] type-nav transition-colors ${secondaryCls}`}
        >
          <Server className="w-3.5 h-3.5" /> BACKEND
        </a>
      )}

      <a
        href={project.repoUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() =>
          trackEvent('project_github_click', {
            project_id: project.id,
            project_name: project.fullTitle,
          })
        }
        className={`inline-flex items-center justify-center gap-1.5 border px-3.5 py-2.5 min-h-[42px] type-nav transition-colors ${secondaryCls}`}
      >
        <Github className="w-3.5 h-3.5" /> GITHUB
      </a>

      <BracketButton
        onClick={onOpenCaseStudy}
        className={lightOnDark ? 'text-[#E8EE26]' : 'theme-heading hover:text-[#E22B23]'}
      >
        DETAILS
      </BracketButton>
    </div>
  );
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [entered, setEntered] = useState(false);
  const [navTheme, setNavTheme] = useState<ThemeMode>('blue');
  const [colorScheme, setColorScheme] = useState<ColorScheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('ajay-color-scheme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activePillarId, setActivePillarId] = useState<string>(ENGINEERING_PILLARS[0].id);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [footerCopied, setFooterCopied] = useState(false);

  // Inline contact form state (transparent mailto handoff)
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [mailTriggered, setMailTriggered] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.colorScheme = colorScheme;
    try {
      window.localStorage.setItem('ajay-color-scheme', colorScheme);
    } catch {
      // ignore storage errors
    }
  }, [colorScheme]);

  const toggleColorScheme = useCallback(() => {
    setColorScheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleEnter = useCallback(() => {
    setEntered(true);
    document.documentElement.classList.remove('lenis-stopped', 'preload-lock');
    document.body.classList.remove('preload-lock');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    lenisRef.current?.start();
  }, []);

  const handleNavigate = useCallback((hash: string) => {
    if (hash === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.querySelector(hash);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el as HTMLElement, { duration: 1.15, offset: -12 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const openContact = useCallback((topic = '') => {
    setContactTopic(topic);
    setContactOpen(true);
  }, []);

  const handleResumeAction = useCallback(() => {
    ambientAudio.tick();
    trackEvent('resume_download', { source: 'portfolio' });
    if (PROFILE.resumePdfUrl) {
      const a = document.createElement('a');
      a.href = PROFILE.resumePdfUrl;
      a.download = 'Ajay_Jadhav_Resume.pdf';
      a.click();
    } else {
      setResumeOpen(true);
    }
  }, []);

  const handleCopyEmail = async () => {
    ambientAudio.tick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setFooterCopied(true);
      window.setTimeout(() => setFooterCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleInlineContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    ambientAudio.tick();
    trackEvent('contact_form_submit', { source: 'inline_contact' });
    const subject = encodeURIComponent(
      formSubject.trim() || `Portfolio Inquiry from ${formName}`
    );
    const body = encodeURIComponent(
      `Name: ${formName}\nEmail: ${formEmail}\n\n${formMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setMailTriggered(true);
  };

  /* ─── Lenis Smooth Scroll + GSAP ScrollTrigger Choreography ─── */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('lenis');
    if (!entered && !prefersReduced) {
      document.documentElement.classList.add('lenis-stopped', 'preload-lock');
      document.body.classList.add('preload-lock');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    let lenis: Lenis | null = null;
    let rafCb: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.2,
      });
      lenisRef.current = lenis;
      if (!entered) {
        lenis.stop();
      }
      lenis.on('scroll', ScrollTrigger.update);

      rafCb = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCb);
      gsap.ticker.lagSmoothing(0);
    }

    /* Pixel-accurate fixed header theme detector */
    const detectTheme = () => {
      const probeY = 36;
      const sections = document.querySelectorAll<HTMLElement>('[data-theme]');
      let found: ThemeMode | null = null;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          found = (sec.dataset.theme as ThemeMode) || 'blue';
        }
      });
      if (found) setNavTheme(found);
    };

    let themeRaf = 0;
    const scheduleThemeCheck = () => {
      if (themeRaf) return;
      themeRaf = requestAnimationFrame(() => {
        themeRaf = 0;
        detectTheme();
      });
    };
    detectTheme();
    window.addEventListener('scroll', scheduleThemeCheck, { passive: true });
    window.addEventListener('resize', scheduleThemeCheck, { passive: true });

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      /* Masked word reveals on scroll */
      gsap.utils.toArray<HTMLElement>('[data-split-group="scroll"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-split-item="scroll"]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power4.out',
            stagger: 0.045,
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      /* Footer char wave reveal */
      const footerChars = gsap.utils.toArray<HTMLElement>('[data-split-char="footer"]');
      if (footerChars.length) {
        gsap.fromTo(
          footerChars,
          { yPercent: 118, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.026,
            scrollTrigger: {
              trigger: '[data-footer-title-trigger]',
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      /* Subtle GPU-composited Hero background layer parallax */
      const heroStage = document.querySelector<HTMLElement>('[data-hero-stage]');
      if (heroStage) {
        gsap.to('[data-hero-bg-layer]', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroStage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      /* Full-bleed parallax interlude */
      gsap.utils.toArray<HTMLElement>('[data-fb-parallax]').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -10, scale: 1.16 },
          {
            yPercent: 10,
            scale: 1.16,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      /* Generic declarative parallax */
      gsap.utils.toArray<HTMLElement>('[data-parallax-speed]').forEach((el) => {
        const speed = Number(el.dataset.parallaxSpeed || 0);
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, rootRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 320);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      clearTimeout(refreshId);
      if (themeRaf) cancelAnimationFrame(themeRaf);
      window.removeEventListener('scroll', scheduleThemeCheck);
      window.removeEventListener('resize', scheduleThemeCheck);
      window.removeEventListener('load', onLoad);
      ctx.revert();
      if (rafCb) gsap.ticker.remove(rafCb);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* Unified Mobile-First IntersectionObserver + MutationObserver Scroll Reveals */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rootEl = document.documentElement;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      rootEl.classList.remove('anim-ready');
      document
        .querySelectorAll<HTMLElement>('.hero-reveal, [data-reveal-block], [data-reveal-chip]')
        .forEach((el) => el.classList.add('is-visible'));
      return;
    }

    rootEl.classList.add('anim-ready');
    if (!entered) return;

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    const computeStaggerDelay = (el: HTMLElement, attr: string, stepMs: number, maxSteps: number) => {
      if (el.dataset.stagger !== undefined) {
        const parsed = Number(el.dataset.stagger);
        if (!Number.isNaN(parsed)) return `${Math.min(parsed, maxSteps) * stepMs}ms`;
      }
      const parent = el.parentElement;
      if (!parent) return '0ms';
      const siblings = Array.from(parent.children).filter((c) => c.hasAttribute(attr));
      const localIdx = siblings.indexOf(el);
      return `${Math.max(0, Math.min(localIdx, maxSteps)) * stepMs}ms`;
    };

    const registerTarget = (el: HTMLElement) => {
      if (el.dataset.revealInit === '1') return;
      el.dataset.revealInit = '1';

      if (el.hasAttribute('data-reveal-block') || el.hasAttribute('data-tl-item')) {
        el.classList.add('scroll-reveal');
        const attr = el.hasAttribute('data-tl-item') ? 'data-tl-item' : 'data-reveal-block';
        el.style.setProperty(
          '--stagger-delay',
          computeStaggerDelay(el, attr, 80, 5)
        );
      } else if (el.hasAttribute('data-reveal-chip')) {
        el.classList.add('scroll-reveal-chip');
        el.style.setProperty(
          '--stagger-delay',
          computeStaggerDelay(el, 'data-reveal-chip', 32, 10)
        );
      }

      const rect = el.getBoundingClientRect();
      // Reveal immediately only if already inside the viewport (keeps below-fold ready to animate on scroll)
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        requestAnimationFrame(() => el.classList.add('is-visible'));
      } else {
        observer.observe(el);
      }
    };

    const scanTargets = () => {
      document
        .querySelectorAll<HTMLElement>(
          '.hero-reveal, [data-reveal-block], [data-reveal-chip], [data-tl-item]'
        )
        .forEach(registerTarget);
    };

    scanTargets();

    // Watch dynamic filter/tab mounts (e.g. Skills matrix filters) so new cards animate smoothly
    const mutationObserver = new MutationObserver(() => {
      scanTargets();
    });
    if (rootRef.current) {
      mutationObserver.observe(rootRef.current, { childList: true, subtree: true });
    }

    // Ensure elements scrolled completely past during fast anchor jumps never stay hidden
    const revealPassedElements = () => {
      const vh = window.innerHeight;
      document
        .querySelectorAll<HTMLElement>('.scroll-reveal:not(.is-visible), .scroll-reveal-chip:not(.is-visible)')
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top < vh * 0.96) {
            el.classList.add('is-visible');
            observer.unobserve(el);
          }
        });
    };

    window.addEventListener('scroll', revealPassedElements, { passive: true });

    // Safety fallback for Hero targets so above-the-fold CTA is never delayed past 1.2s
    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('.hero-reveal').forEach((el) => el.classList.add('is-visible'));
    }, 1200);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(safetyTimer);
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', revealPassedElements);
    };
  }, [entered]);

  /* Privacy-first Section Engagement & Analytics Initialization */
  useEffect(() => {
    initAnalytics();
    if (!entered || typeof IntersectionObserver === 'undefined') return;

    const tracked = new Set<string>();
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('id');
          if (entry.isIntersecting && id && !tracked.has(id)) {
            tracked.add(id);
            trackEvent('section_engagement', { section_id: id });
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    const ids = [
      'about',
      'skills',
      'projects',
      'experience',
      'honors',
      'architecture',
      'education',
      'github',
      'contact',
    ];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => sectionObserver.disconnect();
  }, [entered]);

  const creamTearHex = colorScheme === 'dark' ? '#0B0D12' : '#ECE8DC';

  return (
    <div id="top" ref={rootRef} className="relative w-full min-h-screen overflow-x-clip">
      <div className="grain-overlay" aria-hidden="true" />
      <EditorialChrome />
      <Preloader onEnter={handleEnter} />

      <Navigation
        theme={navTheme}
        colorScheme={colorScheme}
        onToggleColorScheme={toggleColorScheme}
        onNavigate={handleNavigate}
        onOpenContact={() => openContact('')}
        onOpenResume={handleResumeAction}
      />

      <PersistentAudioButton />
      <FloatingWhatsAppButton />
      <AnalyticsConsentBanner />

      <main className="relative w-full">
        {/* ═══════════════════════════════════════════════════════════
            (01 · HERO) — Pure Typographic & Geometric Editorial Hero (No Portrait)
            ═══════════════════════════════════════════════════════════ */}
        <section
          data-theme="blue"
          data-hero-stage
          className="relative min-h-[100svh] w-full bg-[#102E6A] text-[#ECE8DC] overflow-hidden flex flex-col justify-center pt-24 pb-14 md:pt-28 md:pb-16 px-5 md:px-10 lg:px-14"
        >
          {/* Abstract Gradient, Subtle Grid & Ambient Glowing Accents (Zero Photos) */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" data-hero-bg-layer>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 18% 22%, rgba(43,91,158,0.92) 0%, rgba(16,46,106,0.96) 52%, #0B1938 100%)',
              }}
            />
            <div className="absolute inset-0 hero-grid-bg opacity-85" />
            <div
              className="hero-orb-drift absolute -top-24 -left-20 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full blur-3xl opacity-25"
              style={{ background: 'radial-gradient(circle, #E8EE26 0%, transparent 70%)' }}
            />
            <div
              className="hero-orb-drift absolute -bottom-28 right-[-8%] w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] rounded-full blur-3xl opacity-20"
              style={{
                background: 'radial-gradient(circle, #E22B23 0%, transparent 70%)',
                animationDelay: '-5s',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Primary Introduction */}
            <div className="lg:col-span-8 space-y-5 sm:space-y-6">
              {/* Author Attribution + Availability Badge */}
              <div
                className="hero-reveal flex flex-wrap items-center gap-3"
                style={{ ['--reveal-delay' as string]: '40ms' }}
              >
                <div className="inline-flex max-w-full items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#4ADE80]/45 bg-[#0B1938]/75 backdrop-blur-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] status-dot-pulse shrink-0" />
                  <span className="type-mono text-[0.68rem] sm:text-xs text-[#ECE8DC] tracking-wide">
                    Available for Opportunities
                  </span>
                </div>
                <span className="type-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#ECE8DC]/75">
                  {PROFILE.fullName} · {PROFILE.shortLocation}
                </span>
              </div>

              {/* Creative Oversized Editorial Typography */}
              <div
                className="hero-reveal space-y-3"
                style={{ ['--reveal-delay' as string]: '110ms' }}
              >
                <h1 className="type-display leading-[1.06] tracking-[-0.02em] break-words">
                  <span className="block text-[clamp(2.85rem,8.4vw,6.8rem)]">
                    <span className="text-[#E8EE26]">BUILDING</span>{' '}
                    <span className="font-normal italic font-serif lowercase text-[#ECE8DC] tracking-normal">
                      ideas.
                    </span>
                  </span>
                  <span className="block md:pl-10 lg:pl-14 text-[clamp(2.65rem,7.8vw,6.4rem)] mt-2">
                    <span className="hero-gradient-text">ENGINEERING</span>{' '}
                    <span className="text-[#ECE8DC] underline decoration-[#E22B23] decoration-4 underline-offset-8">
                      INTELLIGENCE.
                    </span>
                  </span>
                </h1>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#E8EE26] inline-block" aria-hidden="true" />
                  <p className="type-mono text-xs sm:text-sm md:text-base font-medium tracking-[0.2em] uppercase text-[#E8EE26]">
                    FULL STACK DEVELOPER + AI
                  </p>
                </div>
              </div>

              {/* Short Introduction */}
              <p
                className="hero-reveal type-body text-base sm:text-lg md:text-xl text-[#ECE8DC]/88 max-w-[56ch] leading-[1.55]"
                style={{ ['--reveal-delay' as string]: '180ms' }}
              >
                Engineering scalable web applications and intelligent software across{' '}
                <span className="text-[#E8EE26] font-semibold">Full Stack Development</span>, the{' '}
                <span className="text-[#ECE8DC] font-semibold">MERN Stack</span>,{' '}
                <span className="text-[#ECE8DC] font-semibold">Python</span>, and{' '}
                <span className="text-[#E8EE26] font-semibold">Generative AI</span>.
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                className="hero-reveal flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1"
                style={{ ['--reveal-delay' as string]: '250ms' }}
              >
                <button
                  type="button"
                  onClick={() => handleNavigate('#projects')}
                  onMouseEnter={() => ambientAudio.tick()}
                  className="group inline-flex items-center justify-center gap-2 bg-[#E8EE26] text-[#111111] px-6 py-3.5 min-h-[46px] type-nav font-bold hover:bg-[#ECE8DC] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_28px_rgba(232,238,38,0.18)] cursor-pointer"
                >
                  EXPLORE MY WORK
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('#contact')}
                  onMouseEnter={() => ambientAudio.tick()}
                  className="inline-flex items-center justify-center gap-2 border border-[#ECE8DC]/55 bg-[#0B1938]/40 text-[#ECE8DC] px-6 py-3.5 min-h-[46px] type-nav hover:border-[#E8EE26] hover:text-[#E8EE26] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Mail className="w-4 h-4" /> CONTACT ME
                </button>
                <a
                  href={PROFILE.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => ambientAudio.tick()}
                  onClick={() => trackEvent('whatsapp_click', { source: 'hero' })}
                  aria-label="Chat with me on WhatsApp"
                  title="Chat with me on WhatsApp"
                  className="group inline-flex items-center justify-center gap-2 bg-[#25D366] text-[#FFFFFF] px-6 py-3.5 min-h-[46px] type-nav font-bold hover:bg-[#1EBE57] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_10px_28px_rgba(37,211,102,0.28)]"
                >
                  <WhatsAppIcon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                  WHATSAPP ME
                </a>
              </div>

              {/* Social Links: GitHub, LinkedIn & LeetCode */}
              <div
                className="hero-reveal flex flex-wrap items-center gap-4 sm:gap-5 pt-2 type-mono text-xs uppercase"
                style={{ ['--reveal-delay' as string]: '320ms' }}
              >
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('github_profile_click', { source: 'hero' })}
                  className="inline-flex items-center gap-2 min-h-[40px] text-[#ECE8DC]/90 hover:text-[#E8EE26] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <span className="opacity-35" aria-hidden="true">·</span>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('linkedin_click', { source: 'hero' })}
                  className="inline-flex items-center gap-2 min-h-[40px] text-[#ECE8DC]/90 hover:text-[#E8EE26] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <span className="opacity-35" aria-hidden="true">·</span>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('leetcode_click', { source: 'hero' })}
                  className="inline-flex items-center gap-2 min-h-[40px] text-[#ECE8DC]/90 hover:text-[#E8EE26] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <LeetCodeIcon className="w-4 h-4 text-[#E8EE26]" /> LeetCode
                </a>
              </div>
            </div>

            {/* Right Full-Card Editorial Portrait Frame */}
            <div
              className="hero-reveal lg:col-span-4 flex justify-center lg:justify-end"
              style={{ ['--reveal-delay' as string]: '220ms' }}
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-2xl border-2 border-[#E8EE26]/80 bg-[#0B1938] overflow-hidden shadow-[0_24px_60px_rgba(7,16,38,0.5)] group hover:border-[#E8EE26] transition-colors duration-300">
                <img
                  src="/images/ajay-portrait.webp"
                  width={900}
                  height={900}
                  alt="Ajay Jadhav — Full Stack Developer with AI"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Top gradient & subtle metadata strip */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-20"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(11,25,56,0.68) 0%, rgba(11,25,56,0) 100%)',
                  }}
                />
                <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between type-mono text-[0.62rem] uppercase text-[#ECE8DC]/90">
                  <span>Full Stack + AI</span>
                  <span className="text-[#E8EE26]">2026 / 2027</span>
                </div>

                {/* Decorative corner ticks */}
                <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#E8EE26]/80" />
                <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-[#E8EE26]/80" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-[#E22B23]" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#E22B23]" />

                {/* Bottom vignette with crisp name & stack strip */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(11,25,56,0.92) 0%, rgba(11,25,56,0.45) 55%, rgba(11,25,56,0) 100%)',
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="type-display text-2xl sm:text-3xl text-[#ECE8DC] leading-none">
                      {PROFILE.fullName}
                    </span>
                    <span className="type-mono text-[0.65rem] text-[#E8EE26] uppercase">
                      CGPA {PROFILE.cgpa}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['MERN Stack', 'Python & Django', 'Generative AI'].map((tag) => (
                      <span
                        key={tag}
                        className="type-mono text-[0.58rem] uppercase px-2 py-0.5 rounded border border-[#ECE8DC]/25 bg-[#0B1938]/75 text-[#ECE8DC]/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ragged paper tear: Deep Cobalt → Canvas */}
        <TornEdge topColor="#0B1938" bottomColor={creamTearHex} />

        {/* ═══════════════════════════════════════════════════════════
            ABOUT ME — Clean Typographic Intro + 4-Chapter Index (No Portrait)
            ═══════════════════════════════════════════════════════════ */}
        <section
          id="about"
          data-theme="cream"
          className="relative theme-canvas overflow-x-clip"
        >
          {/* Recruiter Summary + 4-Chapter Index */}
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6" data-reveal-block>
              <p className="type-accent text-2xl text-[#E22B23]">About Me</p>
              <p className="type-body text-xl md:text-2xl leading-[1.4]">
                {PROFILE.summary}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {PROFILE.summaryBullets.map((item) => (
                  <li
                    key={item}
                    data-reveal-chip
                    className="flex items-start gap-2.5 type-body text-sm md:text-base theme-muted"
                  >
                    <span className="w-2 h-2 bg-[#E22B23] mt-2 shrink-0 rotate-45" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col divide-y theme-border border-y hover-dim-group">
              {CHAPTERS.map((chap) => (
                <button
                  key={chap.label}
                  type="button"
                  data-reveal-block
                  onClick={() => handleNavigate(chap.target)}
                  onMouseEnter={() => ambientAudio.tick()}
                  className="hover-dim-item group flex items-baseline justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="type-accent text-lg sm:text-xl text-[#E22B23] shrink-0">{chap.num}</span>
                    <span className="type-display text-3xl sm:text-5xl theme-heading group-hover:text-[#E22B23] transition-colors">
                      {chap.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="type-mono text-[0.65rem] uppercase theme-muted hidden sm:inline">
                      {chap.meta}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[#E22B23] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            (02 · SKILLS) — Stretched Display + Practical vs Learning
            ═══════════════════════════════════════════════════════════ */}
        <StackShowcase />

        {/* Full-bleed Parallax Interlude */}
        <section
          data-theme="blue"
          className="relative w-full h-[38vh] md:h-[48vh] bg-[#2B5B9E] overflow-hidden"
        >
          <img
            data-fb-parallax
            src="/images/interlude-horizon.webp"
            width={1344}
            height={756}
            alt="Long-exposure nocturnal architecture with crimson and chartreuse reflections"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102E6A]/75 via-transparent to-[#2B5B9E]/30 pointer-events-none" />
          <div className="absolute bottom-8 left-5 md:bottom-12 md:left-14 right-5 flex flex-wrap items-end justify-between gap-4 text-[#ECE8DC]">
            <div>
              <p className="type-accent text-2xl md:text-4xl text-[#E8EE26]">
                Production Systems &amp; AI
              </p>
              <p className="type-mono text-xs uppercase text-[#ECE8DC]/85 mt-1">
                WebRTC · Django &amp; Gemini 2.5 Flash · Socket.IO · Cashfree Webhooks
              </p>
            </div>
            <span className="type-mono text-xs uppercase text-[#ECE8DC]/80">
              03 · Featured Projects
            </span>
          </div>
        </section>

        <TornEdge topColor="#2B5B9E" bottomColor={creamTearHex} flip />

        {/* ═══════════════════════════════════════════════════════════
            (03 · PROJECTS) — Real Live Screenshot Cards (Responsive Grid)
            ═══════════════════════════════════════════════════════════ */}
        <section
          id="projects"
          data-theme="cream"
          className="relative theme-canvas px-4 sm:px-6 md:px-10 lg:px-14 py-10 md:py-12 overflow-x-clip"
        >
          <div className="max-w-[1440px] mx-auto space-y-8 md:space-y-10">
            <div
              data-reveal-block
              className="flex flex-wrap items-end justify-between gap-4 border-b theme-border pb-5"
            >
              <div>
                <span className="type-accent text-xl md:text-2xl text-[#E22B23]">
                  03 · Real Live Deployments
                </span>
                <h2 className="type-display type-120 theme-heading mt-1">
                  FEATURED PROJECTS
                </h2>
              </div>
              <span className="type-mono text-[0.7rem] theme-muted uppercase">
                Actual screenshots from deployed apps · 1-col mobile / 2-col desktop
              </span>
            </div>

            {/* Responsive Premium Card Grid: 1 col mobile, 2 cols tablet/laptop/desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {PROJECTS.map((project) => {
                const domain = project.liveUrl
                  ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '')
                  : 'github.com/AjayAJadhav123';

                return (
                  <article
                    key={project.id}
                    data-reveal-block
                    className="group min-w-0 rounded-2xl overflow-hidden border theme-border theme-surface flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#E22B23] hover:shadow-[0_22px_50px_rgba(16,46,106,0.16)]"
                  >
                    <div>
                      {/* Browser-framed actual live screenshot with subtle zoom */}
                      <div
                        className="relative cursor-pointer bg-[#111318]"
                        onClick={() => setActiveProject(project)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${project.titleTop} ${project.titleBottom} case study`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveProject(project);
                          }
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#161922] border-b border-white/10">
                          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E22B23]/85" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E8EE26]/85" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80]/85" />
                          </div>
                          <span className="type-mono text-[0.62rem] text-[#ECE8DC]/65 truncate">
                            {domain}
                          </span>
                          <span className="type-mono text-[0.6rem] uppercase text-[#E8EE26] shrink-0">
                            {project.liveUrl ? 'LIVE' : 'REPO'}
                          </span>
                        </div>

                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1016]">
                          <img
                            src={project.image}
                            width={1024}
                            height={640}
                            alt={project.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                          />
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 sm:p-6 lg:p-7 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="type-accent text-lg sm:text-xl text-[#E22B23]">
                            {project.index} · {project.category}
                          </span>
                          <span className="type-mono text-[0.64rem] uppercase theme-muted">
                            {project.year}
                          </span>
                        </div>

                        <div>
                          <h3 className="type-display text-4xl sm:text-5xl theme-heading leading-[1.06] group-hover:text-[#E22B23] transition-colors">
                            {project.titleTop} {project.titleBottom}
                          </h3>
                          <p className="type-body text-sm sm:text-base theme-muted mt-2.5 leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="theme-chip border rounded-md type-mono text-[0.63rem] uppercase px-2 py-0.5"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Consistent Action Bar */}
                    <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-3 border-t theme-border">
                      <ProjectActionBar
                        project={project}
                        onOpenCaseStudy={() => setActiveProject(project)}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive QuickShow Concurrency Demo preserved below the card grid */}
            <div
              data-reveal-block
              className="rounded-2xl overflow-hidden border theme-border theme-surface p-5 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              <div className="lg:col-span-5 space-y-3">
                <span className="type-mono text-[0.68rem] uppercase text-[#E22B23]">
                  Interactive Engineering Demo
                </span>
                <h3 className="type-display text-3xl sm:text-4xl theme-heading leading-[0.9]">
                  QuickShow Real-Time Seat Locking
                </h3>
                <p className="type-body text-sm sm:text-base theme-muted leading-relaxed">
                  Click any open seat to test server-side Socket.IO TTL seat locking and payment
                  webhook confirmation that prevents double-booking race conditions across
                  concurrent users.
                </p>
              </div>
              <div className="lg:col-span-7 min-w-0">
                <SeatLockWidget />
              </div>
            </div>
          </div>
        </section>

        {/* Ragged paper tear: Canvas → Vibrant Crimson */}
        <TornEdge topColor={creamTearHex} bottomColor="#E22B23" />

        {/* ═══════════════════════════════════════════════════════════
            (04 · CAREER) — Emertxe Internship Experience (Crimson)
            ═══════════════════════════════════════════════════════════ */}
        <div id="career">
          <section
            id="experience"
            data-theme="red"
            className="relative bg-[#E22B23] text-[#ECE8DC] px-5 md:px-10 lg:px-14 py-10 md:py-14 overflow-x-clip"
          >
            <div className="max-w-[1440px] mx-auto">
              <div className="grid grid-cols-12 gap-y-3 md:gap-y-4 items-end mb-8 md:mb-10 select-none">
                <div className="col-span-12 md:col-span-8">
                  <span className="type-mono text-xs uppercase text-[#ECE8DC]/85 block mb-5 md:mb-7">
                    04 · Career &amp; Experience
                  </span>
                  <span className="type-display type-420 text-[#E8EE26] block optical-trim">
                    <SplitWords text="2026" />
                  </span>
                </div>
                <div className="col-span-12 md:col-span-4 md:text-right">
                  <span className="type-display type-280 text-[#E8EE26] block optical-trim">
                    <SplitWords text="INTERN" />
                  </span>
                </div>
              </div>

              {/* ── 01. CURRENT INTERNSHIP: WeIntern Pvt. Ltd. (Active / Ongoing) ── */}
              <article
                data-reveal-block
                className="mb-12 rounded-2xl border-2 border-[#E8EE26] bg-[#111318] text-[#ECE8DC] p-4 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#ECE8DC]/15">
                  <div className="flex items-start gap-3.5 sm:gap-5 min-w-0">
                    {/* Brand Monogram Badge (no fake external logo invented) */}
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-[#2B5B9E] border border-[#E8EE26]/60 flex items-center justify-center shrink-0"
                    >
                      <span className="type-display text-2xl sm:text-3xl text-[#E8EE26] leading-none">
                        {CURRENT_INTERNSHIP.shortMark}
                      </span>
                    </div>

                    <div className="space-y-1.5 min-w-0">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#4ADE80]/55 text-[#4ADE80]">
                        <span className="w-2 h-2 rounded-full bg-[#4ADE80] status-dot-pulse shrink-0" />
                        <span className="type-mono text-[0.64rem] sm:text-[0.66rem] uppercase font-medium tracking-wider">
                          {CURRENT_INTERNSHIP.status}
                        </span>
                      </div>

                      <h3 className="type-display text-3xl sm:text-5xl text-[#E8EE26] leading-[0.9] break-words">
                        {CURRENT_INTERNSHIP.company}
                      </h3>
                      <p className="type-accent text-lg sm:text-2xl text-[#ECE8DC]/90">
                        {CURRENT_INTERNSHIP.role}
                      </p>
                    </div>
                  </div>

                  {/* Quick Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-[390px] xl:w-[440px] lg:shrink-0">
                    <div className="border border-[#ECE8DC]/15 rounded-lg p-3 bg-[#181B22]">
                      <p className="flex items-center gap-1.5 type-mono text-[0.62rem] uppercase text-[#E8EE26]">
                        <Calendar className="w-3.5 h-3.5" /> Start Date
                      </p>
                      <p className="type-body text-sm font-semibold mt-0.5">
                        {CURRENT_INTERNSHIP.startDate}
                      </p>
                    </div>
                    <div className="border border-[#ECE8DC]/15 rounded-lg p-3 bg-[#181B22]">
                      <p className="flex items-center gap-1.5 type-mono text-[0.62rem] uppercase text-[#E8EE26]">
                        <Clock className="w-3.5 h-3.5" /> Duration
                      </p>
                      <p className="type-body text-sm font-semibold mt-0.5">
                        {CURRENT_INTERNSHIP.duration} (Ongoing)
                      </p>
                    </div>
                    <div className="sm:col-span-2 border border-[#ECE8DC]/15 rounded-lg p-3 bg-[#181B22]">
                      <p className="flex items-center gap-1.5 type-mono text-[0.62rem] uppercase text-[#E8EE26]">
                        <MapPin className="w-3.5 h-3.5" /> Location
                      </p>
                      <p className="type-body text-sm font-semibold mt-0.5">
                        {CURRENT_INTERNSHIP.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 space-y-5">
                  <p className="type-body text-base sm:text-lg text-[#ECE8DC]/92 max-w-[74ch] leading-relaxed">
                    {CURRENT_INTERNSHIP.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CURRENT_INTERNSHIP.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="type-mono text-[0.66rem] uppercase rounded-md border border-[#4ADE80]/45 text-[#4ADE80] px-2.5 py-1 bg-[#10B981]/10"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* ── 02. PREVIOUS EXPERIENCE: Emertxe (Completed) ── */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-10 border-t border-[#ECE8DC]/25">
                <div className="lg:col-span-7 space-y-6" data-reveal-block>
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECE8DC]/15 border border-[#ECE8DC]/40 mb-3">
                      <Briefcase className="w-3.5 h-3.5 text-[#E8EE26]" />
                      <span className="type-mono text-[0.64rem] uppercase text-[#ECE8DC]">
                        {EXPERIENCE.status}
                      </span>
                    </div>
                    <p className="type-accent text-2xl md:text-3xl text-[#ECE8DC]">
                      {EXPERIENCE.company} — {EXPERIENCE.role}
                    </p>
                    <p className="type-mono text-xs uppercase text-[#E8EE26] mt-1">
                      {EXPERIENCE.period} · Cert ID: {EXPERIENCE.certificateId}
                    </p>
                    <p className="type-body text-base md:text-lg text-[#ECE8DC]/92 mt-4 max-w-[60ch]">
                      {EXPERIENCE.intro}
                    </p>
                  </div>

                  <ul className="space-y-3 border-l-2 border-[#E8EE26] pl-5">
                    {EXPERIENCE.bullets.map((bullet, idx) => (
                      <li key={idx} className="type-body text-sm md:text-base text-[#ECE8DC]/95">
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {EXPERIENCE.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="type-mono text-[0.68rem] uppercase border border-[#E8EE26]/65 text-[#E8EE26] px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5" data-reveal-block>
                  <div
                    onClick={() => setActiveProject(PROJECTS[3])}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(PROJECTS[3]);
                      }
                    }}
                    className="group rounded-2xl overflow-hidden border-2 border-[#E8EE26] bg-[#111318] cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.28)]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src="/images/screenshot-homelyhub.webp"
                        width={1024}
                        height={640}
                        alt="Live screenshot of HomelyHub property booking platform built during Emertxe internship"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 type-mono text-[0.7rem] text-[#ECE8DC]/90 uppercase">
                    <span>HomelyHub · Vercel &amp; Render</span>
                    <div className="flex items-center gap-4">
                      <a
                        href={PROJECTS[3].liveUrl ?? '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#E8EE26] underline underline-offset-4"
                      >
                        Live App ↗
                      </a>
                      <a
                        href={PROJECTS[3].repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#ECE8DC] underline underline-offset-4"
                      >
                        Repo ↗
                      </a>
                    </div>
                  </div>

                  {/* Quick link to open Emertxe completion certificate PDF in a new tab */}
                  <a
                    href={CERTIFICATIONS[3].fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#E8EE26] text-[#E8EE26] px-4 py-2.5 rounded-lg type-nav hover:bg-[#E8EE26] hover:text-[#111111] transition-colors"
                  >
                    <Eye className="w-4 h-4" /> VIEW EMERTXE CERTIFICATE (PDF)
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications & Achievements (Clean compact cards — NO images, VIEW + DOWNLOAD PDF buttons) */}
          <section
            id="honors"
            data-theme="red"
            className="relative bg-[#E22B23] text-[#ECE8DC] px-4 sm:px-6 md:px-10 lg:px-14 py-10 md:py-12 border-t border-[#ECE8DC]/20 overflow-x-clip"
          >
            <div className="max-w-[1440px] mx-auto">
              <div
                data-reveal-block
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10"
              >
                <div>
                  <p className="type-accent text-2xl text-[#ECE8DC]">
                    Verified Credentials
                  </p>
                  <h2 className="type-display type-240 text-[#E8EE26] mt-1 optical-trim">
                    <SplitWords text="CERTIFIED" />
                  </h2>
                </div>
                <p className="type-body text-sm md:text-base text-[#ECE8DC]/92 max-w-[44ch]">
                  7 verified credentials covering Microsoft SQL AI, Oracle Cloud Infrastructure,
                  Oracle Agentic AI, Emertxe MERN Internship, Infosys Springboard, and Build for
                  Bharat 2026. View or download any certificate PDF directly.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
                {CERTIFICATIONS.map((cert, idx) => (
                  <article
                    key={cert.id}
                    data-reveal-block
                    className="group min-w-0 rounded-2xl bg-[#111318] text-[#ECE8DC] border-2 border-[#E8EE26]/85 p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E8EE26] hover:shadow-[0_18px_40px_rgba(0,0,0,0.34)]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="type-mono text-[0.65rem] uppercase text-[#E8EE26]">
                          0{idx + 1} · {cert.category}
                        </span>
                        {cert.isAchievement ? (
                          <Trophy className="w-4 h-4 text-[#E8EE26] shrink-0" />
                        ) : (
                          <Award className="w-4 h-4 text-[#E8EE26] shrink-0" />
                        )}
                      </div>

                      <div>
                        <p className="type-accent text-lg text-[#ECE8DC]/85 leading-snug">
                          {cert.issuer}
                        </p>
                        <h3 className="type-display text-2xl sm:text-[1.72rem] text-[#E8EE26] leading-[1.16] mt-1.5">
                          {cert.title}
                        </h3>
                      </div>

                      <div className="space-y-1 pt-2 border-t border-[#ECE8DC]/10 type-mono text-[0.65rem] text-[#ECE8DC]/80">
                        <p>{cert.issueDate}</p>
                        {cert.validity && <p>{cert.validity}</p>}
                        {cert.credentialId && (
                          <p className="text-[#ECE8DC]/92 break-words">
                            Credential ID: {cert.credentialId}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Side-by-side VIEW + DOWNLOAD buttons on desktop, responsive stack on mobile */}
                    <div className="pt-3 border-t border-[#ECE8DC]/15 flex flex-col sm:flex-row gap-2.5">
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#ECE8DC]/45 text-[#ECE8DC] px-2.5 py-2.5 min-h-[42px] rounded-lg type-nav text-[0.68rem] sm:text-[0.7rem] whitespace-nowrap hover:border-[#E8EE26] hover:text-[#E8EE26] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" /> VIEW
                      </a>
                      <a
                        href={cert.fileUrl}
                        download={cert.downloadName}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#E8EE26] text-[#111111] px-2.5 py-2.5 min-h-[42px] rounded-lg type-nav text-[0.68rem] sm:text-[0.7rem] font-bold whitespace-nowrap hover:bg-[#ECE8DC] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" /> DOWNLOAD
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <TornEdge topColor="#E22B23" bottomColor={creamTearHex} flip />

          {/* Unique Engineering Playbook & System Architecture Section */}
          <section
            id="architecture"
            data-theme="cream"
            className="relative theme-canvas px-4 sm:px-6 md:px-10 lg:px-14 py-10 md:py-12 overflow-x-clip border-b theme-border"
          >
            <div className="max-w-[1440px] mx-auto space-y-8">
              <div
                data-reveal-block
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b theme-border pb-6"
              >
                <div>
                  <span className="inline-flex items-center gap-2 type-accent text-xl md:text-2xl text-[#E22B23]">
                    <Layers className="w-5 h-5" /> Engineering Playbook
                  </span>
                  <h2 className="type-display type-120 theme-heading mt-1 optical-trim">
                    HOW I ENGINEER SYSTEMS
                  </h2>
                </div>
                <p className="type-body text-sm sm:text-base theme-muted max-w-[46ch]">
                  Core architectural principles applied across my production builds—from concurrent
                  Socket.IO locks and verified payment webhooks to Gemini AI document workflows.
                </p>
              </div>

              {/* Interactive Pillar Selector + Detailed Spotlight + 4-Card Matrix */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Interactive Pillar Tabs */}
                <div className="lg:col-span-5 flex flex-col gap-3" data-reveal-block>
                  {ENGINEERING_PILLARS.map((pillar) => {
                    const isSelected = pillar.id === activePillarId;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => {
                          ambientAudio.tick();
                          setActivePillarId(pillar.id);
                        }}
                        className={`w-full text-left rounded-xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex items-start justify-between gap-4 ${
                          isSelected
                            ? 'bg-[#102E6A] text-[#ECE8DC] border-[#E8EE26] shadow-[0_14px_34px_rgba(16,46,106,0.18)]'
                            : 'theme-surface theme-border hover:border-[#E22B23]'
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <span
                            className={`type-mono text-[0.65rem] uppercase ${
                              isSelected ? 'text-[#E8EE26]' : 'text-[#E22B23]'
                            }`}
                          >
                            {pillar.index} · {pillar.projectRef}
                          </span>
                          <h3
                            className={`type-display text-2xl sm:text-3xl leading-[1.12] ${
                              isSelected ? 'text-[#E8EE26]' : 'theme-heading'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                          <p
                            className={`type-body text-xs sm:text-sm ${
                              isSelected ? 'text-[#ECE8DC]/85' : 'theme-muted'
                            }`}
                          >
                            {pillar.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight
                          className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                            isSelected ? 'text-[#E8EE26] translate-x-0.5 -translate-y-0.5' : 'theme-muted'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Right Active Architectural Breakdown Card */}
                <div className="lg:col-span-7" data-reveal-block>
                  {(() => {
                    const active =
                      ENGINEERING_PILLARS.find((p) => p.id === activePillarId) ??
                      ENGINEERING_PILLARS[0];
                    return (
                      <div
                        key={active.id}
                        className="rounded-2xl border-2 border-[#102E6A] bg-[#111318] text-[#ECE8DC] p-6 sm:p-8 lg:p-10 space-y-6 shadow-[0_24px_60px_rgba(16,46,106,0.14)]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#ECE8DC]/15">
                          <span className="inline-flex items-center gap-2 type-mono text-xs uppercase text-[#E8EE26]">
                            <Cpu className="w-4 h-4" /> Pillar {active.index} · {active.projectRef}
                          </span>
                          <span className="type-mono text-[0.65rem] uppercase text-[#ECE8DC]/60">
                            Verified Implementation
                          </span>
                        </div>

                        <div className="space-y-3">
                          <h3 className="type-display text-3xl sm:text-5xl text-[#E8EE26] leading-[0.9] break-words">
                            {active.title}
                          </h3>
                          <p className="type-body text-base sm:text-lg text-[#ECE8DC]/90 leading-relaxed">
                            {active.summary}
                          </p>
                        </div>

                        <div className="space-y-3 pt-1">
                          <p className="type-mono text-[0.68rem] uppercase text-[#E22B23]">
                            Implementation Patterns
                          </p>
                          <ul className="space-y-2.5 border-l-2 border-[#E8EE26] pl-4 sm:pl-5">
                            {active.patterns.map((pattern) => (
                              <li
                                key={pattern}
                                className="type-body text-sm sm:text-base text-[#ECE8DC]/92"
                              >
                                {pattern}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 flex flex-wrap gap-2">
                          {active.stack.map((item) => (
                            <span
                              key={item}
                              className="type-mono text-[0.68rem] uppercase px-3 py-1 rounded-md border border-[#E8EE26]/50 text-[#E8EE26] bg-[#181B22]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-[#ECE8DC]/15 flex flex-wrap items-center justify-between gap-4">
                          <a
                            href={PROFILE.links.leetcode}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 type-nav text-xs text-[#ECE8DC] hover:text-[#E8EE26] transition-colors"
                          >
                            <LeetCodeIcon className="w-4 h-4 text-[#E8EE26]" />
                            DSA &amp; Problem Solving on LeetCode ↗
                          </a>
                          <a
                            href={PROFILE.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 type-nav text-xs text-[#E8EE26] hover:underline underline-offset-4"
                          >
                            <Github className="w-4 h-4" />
                            Inspect Code on GitHub ↗
                          </a>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </section>

          {/* Education Cards + Sticky Rolling Year Timeline */}
          <StickyYearTimeline />

          {/* Verified GitHub Activity Section */}
          <GitHubSection />
        </div>

        {/* ═══════════════════════════════════════════════════════════
            CONTACT SECTION — Cobalt Editorial + Real Mailto Form
            ═══════════════════════════════════════════════════════════ */}
        <section
          id="contact"
          data-theme="blue"
          className="relative bg-[#2B5B9E] text-[#ECE8DC] px-5 md:px-10 lg:px-14 py-12 md:py-16 overflow-x-clip"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Heading + Direct Channels */}
            <div className="lg:col-span-6 space-y-6" data-reveal-block>
              <div>
                <p className="type-accent text-2xl text-[#ECE8DC]">Get in Touch</p>
                <h2 className="type-display type-240 text-[#E8EE26] mt-1 optical-trim">
                  <SplitWords text="OPEN TO" />
                  <br />
                  <SplitWords text="BUILD" />
                </h2>
              </div>

              <p className="type-body text-lg md:text-xl text-[#ECE8DC]/92 max-w-[46ch] leading-relaxed">
                {PROFILE.availability} Reach out for full-stack MERN, Python/Django, real-time, or
                AI software engineering roles.
              </p>

              <div className="space-y-3 pt-2 max-w-[460px]">
                <div className="border border-[#ECE8DC]/30 bg-[#102E6A]/45 p-3.5 sm:p-4 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-[#E8EE26] shrink-0" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      onClick={() => trackEvent('email_click', { source: 'contact' })}
                      className="break-all sm:truncate text-xs sm:text-sm md:text-base hover:text-[#E8EE26] transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('email_click', { source: 'contact_copy' });
                      handleCopyEmail();
                    }}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 type-mono text-[0.65rem] uppercase px-2.5 py-1 border border-[#ECE8DC]/35 hover:bg-[#E8EE26] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                  >
                    {footerCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {footerCopied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <a
                  href={PROFILE.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: 'contact' })}
                  className="border border-[#ECE8DC]/30 bg-[#102E6A]/45 p-4 flex items-center gap-3 hover:border-[#E8EE26] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#E8EE26] shrink-0" />
                  <span className="text-sm md:text-base">{PROFILE.phone}</span>
                </a>

                <a
                  href={PROFILE.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => ambientAudio.tick()}
                  onClick={() => trackEvent('whatsapp_click', { source: 'contact' })}
                  aria-label="Chat with me on WhatsApp"
                  title="Chat with me on WhatsApp"
                  className="group border border-[#25D366]/80 bg-[#25D366] text-[#FFFFFF] p-4 flex items-center justify-between gap-3 hover:bg-[#1EBE57] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] shadow-[0_12px_30px_rgba(37,211,102,0.28)]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <WhatsAppIcon className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span className="type-nav font-bold tracking-wider">WHATSAPP ME</span>
                  </span>
                  <span className="type-mono text-[0.62rem] uppercase text-white/90 shrink-0">
                    Direct Chat ↗
                  </span>
                </a>

                <div className="flex items-center gap-3 type-mono text-xs text-[#ECE8DC]/80 pt-1">
                  <MapPin className="w-4 h-4 text-[#E8EE26] shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  data-reveal-chip
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('github_profile_click', { source: 'contact' })}
                  className="inline-flex items-center gap-2 border border-[#ECE8DC]/45 px-4 py-2 type-nav hover:bg-[#E8EE26] hover:text-[#111111] hover:border-[#E8EE26] transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  data-reveal-chip
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('linkedin_click', { source: 'contact' })}
                  className="inline-flex items-center gap-2 border border-[#ECE8DC]/45 px-4 py-2 type-nav hover:bg-[#E8EE26] hover:text-[#111111] hover:border-[#E8EE26] transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  data-reveal-chip
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('leetcode_click', { source: 'contact' })}
                  className="inline-flex items-center gap-2 border border-[#ECE8DC]/45 px-4 py-2 type-nav hover:bg-[#E8EE26] hover:text-[#111111] hover:border-[#E8EE26] transition-colors"
                >
                  <LeetCodeIcon className="w-4 h-4" /> LeetCode
                </a>
                <a
                  data-reveal-chip
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#ECE8DC]/45 px-4 py-2 type-nav hover:bg-[#E8EE26] hover:text-[#111111] hover:border-[#E8EE26] transition-colors"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              </div>
            </div>

            {/* Right Honest Mailto Contact Form */}
            <div
              data-reveal-block
              className="lg:col-span-6 bg-[#111111] border-2 border-[#E8EE26] p-4 sm:p-6 md:p-8 space-y-5 shadow-[0_24px_70px_rgba(10,18,40,0.38)] min-w-0"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#ECE8DC]/15 pb-3">
                <span className="type-mono text-[0.7rem] uppercase text-[#E8EE26]">
                  Send a Message
                </span>
                <span className="type-mono text-[0.62rem] text-[#ECE8DC]/55 uppercase">
                  Mailto Client Handoff
                </span>
              </div>

              {mailTriggered && (
                <div className="border border-[#E8EE26] bg-[#E8EE26]/10 p-3.5 text-sm text-[#ECE8DC]/90">
                  <strong className="text-[#E8EE26]">Mail client launched:</strong> Please send the
                  pre-filled email draft from your mail app. (No form data is stored on a server.)
                </div>
              )}

              <form onSubmit={handleInlineContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/65">
                      Name
                    </span>
                    <input
                      required
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] bg-[#181A20] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/65">
                      Email
                    </span>
                    <input
                      required
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full min-h-[44px] bg-[#181A20] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/65">
                    Subject
                  </span>
                  <input
                    required
                    type="text"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder="Software Engineering Opportunity / Project"
                    className="w-full min-h-[44px] bg-[#181A20] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/65">
                    Message
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or project..."
                    className="w-full bg-[#181A20] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26] resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E8EE26] text-[#111111] py-3.5 type-nav font-bold hover:bg-[#ECE8DC] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════════════
          SEAMLESS SKY-TO-SAND FOOTER
          ═══════════════════════════════════════════════════════════ */}
      <footer
        data-theme="sand"
        className="relative w-full bg-[#7B6850] text-[#ECE8DC] overflow-hidden"
      >
        <div className="relative w-full min-h-[46vh] md:min-h-[54vh] flex flex-col justify-between pt-12 md:pt-16 pb-8 px-5 md:px-10 lg:px-14">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/footer-horizon.webp"
              width={1344}
              height={756}
              alt="Minimalist cobalt sky fading over ocean horizon into warm sand"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, #2B5B9E 0%, rgba(43,91,158,0.12) 24%, rgba(30,45,60,0.38) 56%, rgba(123,104,80,0.72) 78%, #7B6850 100%)',
              }}
            />
          </div>

          <div
            data-footer-title-trigger
            data-reveal-block
            className="relative z-10 max-w-[1440px] w-full mx-auto text-center space-y-4"
          >
            <p className="type-accent text-xl sm:text-2xl md:text-3xl text-[#ECE8DC]">
              Open for Software Engineering &amp; AI Roles · {PROFILE.expectedGrad}
            </p>
            <h2 className="type-display text-[clamp(2.6rem,9.2vw,8.6rem)] text-[#E8EE26] leading-[0.86]">
              <SplitChars text="ENGINEERED TO SCALE" trigger="footer" />
            </h2>
            <p className="type-body text-sm sm:text-base md:text-lg text-[#ECE8DC]/90 max-w-[54ch] mx-auto pt-1 drop-shadow-[0_2px_10px_rgba(16,46,106,0.45)]">
              Turning full-stack architectures, real-time WebRTC &amp; Socket.IO engines, and
              Generative AI workflows into reliable software products.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResumeAction}
                className="inline-flex items-center gap-2 bg-[#E8EE26] text-[#111111] px-4 py-2.5 min-h-[42px] type-nav text-xs font-bold hover:bg-[#ECE8DC] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" /> VIEW RESUME
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('#top')}
                className="inline-flex items-center gap-1.5 border border-[#ECE8DC]/55 bg-[#102E6A]/45 text-[#ECE8DC] px-4 py-2.5 min-h-[42px] type-nav text-xs hover:border-[#E8EE26] hover:text-[#E8EE26] transition-colors cursor-pointer"
              >
                BACK TO TOP ↑
              </button>
            </div>
          </div>

          <div data-reveal-block className="relative z-10 max-w-[1440px] w-full mx-auto pt-10 md:pt-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-10 border-b border-[#ECE8DC]/30">
              <div className="md:col-span-3 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNavigate('#top')}
                  aria-label="Scroll back to top"
                  className="hover:text-[#E8EE26] transition-colors cursor-pointer"
                >
                  <MonogramAJ className="w-12 h-12" />
                </button>
                <div className="type-mono text-[0.66rem] uppercase text-[#ECE8DC]/90 space-y-0.5">
                  <p>Full Stack + AI</p>
                  <p>CGPA {PROFILE.cgpa}</p>
                </div>
              </div>

              <div className="md:col-span-6 md:text-center space-y-2">
                <p className="type-body text-base md:text-lg text-[#ECE8DC] drop-shadow-[0_2px_10px_rgba(16,46,106,0.45)]">
                  Ready to build scalable web &amp; AI software together?{' '}
                  <button
                    type="button"
                    onClick={() => openContact('')}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.12em] text-sm text-[#E8EE26] border-b border-[#E8EE26] hover:text-[#ECE8DC] hover:border-[#ECE8DC] transition-colors cursor-pointer"
                  >
                    — SAY HELLO —
                  </button>
                </p>
                <p className="type-mono text-[0.68rem] sm:text-[0.7rem] text-[#ECE8DC]/90 break-words">
                  {PROFILE.email} · {PROFILE.phone}
                </p>
              </div>

              <div className="md:col-span-3 flex md:justify-end flex-wrap gap-2.5 hover-dim-group">
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Ajay"
                  className="hover-dim-item w-10 h-10 border border-[#ECE8DC]/45 flex items-center justify-center hover:border-[#E8EE26] hover:text-[#E8EE26]"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="hover-dim-item w-10 h-10 border border-[#ECE8DC]/45 flex items-center justify-center hover:border-[#E8EE26] hover:text-[#E8EE26]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="hover-dim-item w-10 h-10 border border-[#ECE8DC]/45 flex items-center justify-center hover:border-[#E8EE26] hover:text-[#E8EE26]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="hover-dim-item w-10 h-10 border border-[#ECE8DC]/45 flex items-center justify-center hover:border-[#E8EE26] hover:text-[#E8EE26]"
                >
                  <LeetCodeIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                  className="hover-dim-item w-10 h-10 border border-[#ECE8DC]/45 flex items-center justify-center hover:border-[#E8EE26] hover:text-[#E8EE26]"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleResumeAction}
                  aria-label="Open resume"
                  className="hover-dim-item w-10 h-10 border border-[#ECE8DC]/45 flex items-center justify-center hover:border-[#E8EE26] hover:text-[#E8EE26] cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-8 pb-4 select-none">
              <div className="w-full flex justify-between border-b-2 border-[#ECE8DC]/85 pb-2 type-display text-[clamp(1.7rem,8.3vw,8rem)] text-[#ECE8DC] leading-none">
                {'AJAY JADHAV'.split('').map((ch, idx) => (
                  <span key={idx}>{ch === ' ' ? '\u00A0' : ch}</span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 pr-14 sm:pr-16 md:pr-20 type-mono text-[0.62rem] sm:text-[0.66rem] uppercase text-[#ECE8DC]/85">
              <span>© 2026 {PROFILE.fullName}</span>
              <span>React · TypeScript · Tailwind · GSAP · Lenis</span>
            </div>
          </div>
        </div>
      </footer>

      <CaseStudyDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestWalkthrough={(projName) => openContact(projName)}
      />
      <ContactDialog
        isOpen={contactOpen}
        initialTopic={contactTopic}
        onClose={() => setContactOpen(false)}
      />
      <ResumeDialog isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
