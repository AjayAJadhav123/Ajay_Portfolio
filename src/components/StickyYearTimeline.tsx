import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION, TIMELINE_ENTRIES } from '../data/portfolio';
import { SplitWords } from './EditorialPrimitives';

gsap.registerPlugin(ScrollTrigger);

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function DigitReel({ digit, delayMs }: { digit: string; delayMs: number }) {
  const num = Number(digit);
  return (
    <span className="digit-reel-window" aria-hidden="true">
      <span
        className="digit-reel-strip"
        style={{
          transform: `translate3d(0, -${num * 10}%, 0)`,
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {DIGITS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
}

export function StickyYearTimeline() {
  const [activeYear, setActiveYear] = useState(2021);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-tl-item]');
      items.forEach((item, idx) => {
        const yearAttr = Number(item.dataset.tlYear || 2021);
        ScrollTrigger.create({
          trigger: item,
          start: 'top 42%',
          end: 'bottom 34%',
          onEnter: () => {
            setActiveYear(yearAttr);
            setActiveIndex(idx);
          },
          onEnterBack: () => {
            setActiveYear(yearAttr);
            setActiveIndex(idx);
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const yearStr = String(activeYear).padStart(4, '0');

  return (
    <section
      id="education"
      ref={containerRef}
      data-theme="cream"
      className="relative theme-canvas px-5 md:px-10 lg:px-14 py-14 md:py-20"
    >
      {/* Top section marker */}
      <div className="max-w-[1440px] mx-auto mb-10 md:mb-16 flex flex-wrap items-end justify-between gap-2 border-b theme-border pb-4">
        <span className="type-accent text-xl md:text-2xl text-[#E22B23]">
          Education &amp; Growth Timeline
        </span>
        <span className="type-mono theme-muted uppercase">
          2021 — 2027 Chronicle
        </span>
      </div>

      {/* Education Summary Strip */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {EDUCATION.map((ed) => (
          <div
            key={ed.degree}
            data-reveal-block
            className="min-w-0 border theme-border p-5 md:p-6 theme-surface flex flex-col justify-between gap-4 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span className="type-mono text-[0.68rem] uppercase text-[#E22B23]">
                {ed.period}
              </span>
              <span className="type-mono text-[0.68rem] uppercase px-2 py-0.5 bg-[#102E6A] text-[#E8EE26] whitespace-nowrap">
                {ed.score}
              </span>
            </div>
            <div>
              <h3 className="type-display text-[clamp(1.6rem,2.6vw,2.15rem)] theme-heading leading-[1.14] break-words">
                {ed.degree}
              </h3>
              <p className="type-body text-sm theme-muted mt-2">{ed.school}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Asymmetric 2-column rolling year timeline */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col justify-between">
          <div className="relative select-none" aria-label={`Active year ${activeYear}`}>
            <div className="type-display theme-heading text-[clamp(4rem,13.5vw,13rem)] leading-[1.04] tracking-[-0.03em] tabular-nums flex items-start">
              {yearStr.split('').map((digit, idx) => (
                <DigitReel key={idx} digit={digit} delayMs={idx * 45} />
              ))}
            </div>

            <div className="mt-4 md:mt-6 flex items-center justify-between border-t theme-border pt-3 max-w-[360px]">
              <span className="type-accent text-2xl md:text-3xl theme-heading">
                Journey
              </span>
              <span className="type-mono text-xs text-[#E22B23]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(TIMELINE_ENTRIES.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 mt-10">
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div
                key={entry.yearValue}
                className="h-1 transition-all duration-500"
                style={{
                  width: idx === activeIndex ? '44px' : '14px',
                  backgroundColor:
                    idx === activeIndex ? '#E22B23' : 'var(--border-hairline)',
                }}
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          {TIMELINE_ENTRIES.map((entry, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={entry.yearLabel}
                data-tl-item
                data-tl-year={entry.yearValue}
                className="relative min-w-0 pl-5 sm:pl-6 md:pl-10 pb-14 md:pb-20 last:pb-4 border-l theme-border"
              >
                <span
                  className="absolute -left-[5px] top-2 w-[9px] h-[9px] transition-all duration-300"
                  style={{
                    backgroundColor: isActive ? '#E22B23' : 'var(--canvas)',
                    border: `2px solid ${isActive ? '#E22B23' : 'var(--ink-navy)'}`,
                    transform: isActive ? 'scale(1.25)' : 'scale(1)',
                  }}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <span className="type-accent text-2xl md:text-3xl text-[#E22B23]">
                    {entry.yearLabel}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </span>
                  {entry.metric && (
                    <span className="type-mono text-[0.72rem] uppercase px-2.5 py-1 bg-[#102E6A] text-[#E8EE26]">
                      {entry.metric}
                    </span>
                  )}
                </div>

                <h3 className="type-display theme-heading text-[clamp(1.9rem,4.4vw,3.9rem)] leading-[1.12] mb-2 break-words">
                  <SplitWords text={entry.title} />
                </h3>

                <p className="type-body text-sm md:text-base font-semibold theme-muted mb-3">
                  {entry.org}
                </p>

                <p className="type-body text-base md:text-lg max-w-[54ch]">
                  {entry.description}
                </p>

                {entry.tags && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="type-mono text-[0.68rem] uppercase border theme-border px-2.5 py-1 theme-heading"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
