import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { SplitWords } from './EditorialPrimitives';
import { ambientAudio } from '../utils/ambientAudio';

const STRETCH_WORD = 'engineering'.split('');

type ProficiencyMode = 'all' | 'practical' | 'learning';

export function StackShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [proficiency, setProficiency] = useState<ProficiencyMode>('all');

  const counts = useMemo(() => {
    let total = 0;
    let learning = 0;
    SKILL_GROUPS.forEach((g) => {
      g.items.forEach((item) => {
        total += 1;
        if (item.learning) learning += 1;
      });
    });
    return { total, learning, practical: total - learning };
  }, []);

  const visibleGroups = useMemo(() => {
    const byCat =
      activeCategory === 'all'
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((g) => g.id === activeCategory);

    return byCat
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          if (proficiency === 'practical') return !item.learning;
          if (proficiency === 'learning') return Boolean(item.learning);
          return true;
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, proficiency]);

  return (
    <section
      id="skills"
      data-theme="cream"
      className="relative theme-canvas px-5 md:px-10 lg:px-14 pt-8 pb-16 md:pt-12 md:pb-24 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Chapter eyebrow */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b theme-border pb-4 mb-10 md:mb-14">
          <span className="type-accent text-xl md:text-2xl text-[#E22B23]">
            02 · Technical Skills
          </span>
          <span className="type-mono text-xs uppercase theme-muted">
            {counts.practical} Practical · {counts.learning} Currently Learning
          </span>
        </div>

        {/* Iconic stretched typographic centerpiece */}
        <div className="text-center select-none mb-16 md:mb-24" aria-label="Full Stack Engineering">
          <div
            data-parallax-speed="22"
            className="type-display type-420 theme-heading optical-trim"
          >
            <SplitWords text="FULL" />
          </div>

          <div
            className="stretched-word text-[#E22B23] text-[clamp(1.38rem,6.6vw,6.4rem)] py-4 md:py-7 px-0.5 sm:px-1"
            aria-hidden="true"
            data-parallax-speed="-14"
          >
            {STRETCH_WORD.map((ch, idx) => (
              <span key={idx}>{ch}</span>
            ))}
          </div>

          <div
            data-parallax-speed="14"
            className="type-display type-420 theme-heading optical-trim"
          >
            <SplitWords text="STACK" />
          </div>
        </div>

        {/* Filter Controls: Proficiency Distinction + Category Pills */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-y theme-border py-5 mb-10">
          {/* Practical vs Learning toggle */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${counts.total})` },
                { id: 'practical', label: `Practical (${counts.practical})` },
                { id: 'learning', label: `Currently Learning (${counts.learning})` },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  ambientAudio.tick();
                  setProficiency(mode.id);
                }}
                className={`type-mono text-[0.7rem] uppercase px-3 py-1.5 border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  proficiency === mode.id
                    ? mode.id === 'learning'
                      ? 'bg-[#E22B23] text-[#ECE8DC] border-[#E22B23]'
                      : 'bg-[#102E6A] text-[#E8EE26] border-[#102E6A]'
                    : 'theme-border theme-heading hover:border-[#E22B23]'
                }`}
              >
                {mode.id === 'learning' && <Sparkles className="w-3 h-3" />}
                {mode.label}
              </button>
            ))}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5 hover-dim-group">
            <button
              type="button"
              onClick={() => {
                ambientAudio.tick();
                setActiveCategory('all');
              }}
              className={`type-mono text-[0.68rem] uppercase px-2.5 py-1 border transition-colors cursor-pointer hover-dim-item ${
                activeCategory === 'all'
                  ? 'bg-[#E22B23] text-[#ECE8DC] border-[#E22B23]'
                  : 'theme-border theme-muted'
              }`}
            >
              All Categories
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  ambientAudio.tick();
                  setActiveCategory(group.id);
                }}
                className={`type-mono text-[0.68rem] uppercase px-2.5 py-1 border transition-colors cursor-pointer hover-dim-item ${
                  activeCategory === group.id
                    ? 'bg-[#E22B23] text-[#ECE8DC] border-[#E22B23]'
                    : 'theme-border theme-muted'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clear legend distinguishing practical vs in-progress */}
        <div className="flex flex-wrap items-center gap-5 mb-6 type-mono text-[0.68rem] uppercase theme-muted">
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 border theme-border inline-block" />
            Practical / Applied Skills
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 theme-chip-learning inline-block" />
            Currently Learning / In-Progress
          </span>
        </div>

        {/* Hairline-Ruled Editorial Skill Matrix */}
        <div className="divide-y theme-border">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              data-reveal-block
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 md:py-8 items-baseline group"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="type-accent text-xl text-[#E22B23]">{group.accent}</span>
                <h3 className="type-display text-4xl md:text-5xl theme-heading group-hover:text-[#E22B23] transition-colors">
                  {group.label}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={`${group.id}-${skill.name}`}
                    className={`type-body text-sm md:text-base font-semibold px-3 sm:px-3.5 py-1.5 max-w-full break-words inline-flex flex-wrap items-center gap-2 ${
                      skill.learning
                        ? 'theme-chip-learning'
                        : 'theme-chip border'
                    }`}
                  >
                    <span>{skill.name}</span>
                    {skill.learning && (
                      <span className="type-mono text-[0.58rem] uppercase tracking-wider px-1.5 py-0.5 bg-[#E22B23] text-[#ECE8DC]">
                        Learning
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Infinite Ticker Marquee */}
        <div className="mt-16 border-y theme-border py-3 overflow-hidden select-none">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {[
                  'REACT.JS',
                  'NODE.JS',
                  'PYTHON & DJANGO',
                  'FASTAPI',
                  'MONGODB ATLAS',
                  'WEBRTC & SOCKET.IO',
                  'GEMINI 2.5 FLASH',
                  'OPENAI API',
                  'JAVA & DSA',
                  'DOCKER',
                  'TYPESCRIPT',
                  'CASHFREE WEBHOOKS',
                ].map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                    <span className="type-display text-3xl md:text-4xl theme-heading whitespace-nowrap">
                      {item}
                    </span>
                    <span className="w-2.5 h-2.5 bg-[#E22B23] rotate-45 inline-block shrink-0" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
