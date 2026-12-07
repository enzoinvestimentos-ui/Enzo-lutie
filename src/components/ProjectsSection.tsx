import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ProjectItem } from '../data/portfolioData';
import { ArrowButton } from './ArrowButton';
import { SafeImage } from './SafeImage';
import { Reveal, HairlineRule, EDITORIAL_EASE } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
  onViewAllWork: () => void;
}

export function ProjectCard({
  project,
  onSelect,
  index = 0,
}: {
  project: ProjectItem;
  onSelect: (slug: string) => void;
  index?: number;
}) {
  const { t } = useLanguage();
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { ref } = useMobileScrollActive<HTMLAnchorElement>({
    mode: 'once',
    delayMs: index * 85,
    disabled: isMobileViewport,
  });

  return (
    <a
      ref={ref}
      href={`/work/${project.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(project.slug);
      }}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className="card-interactive group flex h-full min-w-0 flex-col gap-3.5 md:gap-4 rounded-2xl border border-[#252525] bg-[#121212] p-3.5 sm:p-4 text-left transition-[background-color,border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:border-[#e2dfd7] md:hover:bg-[#f1efe9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f2f2]"
    >
      <div className="card-media-frame relative aspect-[16/9] md:aspect-[1160/800] w-full overflow-hidden rounded-xl border border-[#252525] bg-[#151515] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:border-[#d5d1c7]">
        <SafeImage
          src={project.image}
          alt={`${project.title}, ${project.subtitle}`}
          fallbackTitle={project.title}
          entranceDelay={index * 0.05}
          className="card-media-img h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.03]"
        />

        {/* Indicador circular de ação no hover desktop */}
        <span
          aria-hidden="true"
          className="card-corner-badge hidden md:inline-flex absolute top-3.5 right-3.5 h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-[#f1efe9] opacity-0 translate-y-2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-100 md:group-hover:translate-y-0"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </div>

      <div className="card-hover-content relative z-10 flex min-w-0 flex-1 flex-col justify-between gap-3.5 md:gap-4 px-1 pb-1 md:px-1.5 md:pb-1.5">
        <div className="card-project-body flex min-w-0 flex-col gap-2 md:gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-0.5">
          <div className="card-ink-muted flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] md:text-[13px] font-medium text-[#949494] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#52524e]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.scope}</span>
          </div>

          <h3 className="card-ink-title type-project-title text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#111111]">
            {project.title}
          </h3>

          <p className="card-ink-body text-[14.5px] md:text-[15px] leading-[1.54] tracking-[-0.012em] text-[#b0b0b0] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#2a2a28]">
            {project.summary}
          </p>
        </div>

        <div className="card-divider flex min-w-0 items-baseline justify-between gap-3 border-t border-[#222222] pt-3 md:pt-3.5 text-[13px] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:border-[#d5d1c7]">
          <span className="card-ink-sub min-w-0 leading-[1.4] text-[#949494] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#444440]">
            {project.subtitle}
          </span>
          <span className="card-ink-cta shrink-0 font-medium text-[#f2f2f2] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#e0e0e0] md:group-hover:translate-x-0.5 md:group-hover:text-[#9e1b1e]">
            {t.projects.viewStudy}
          </span>
        </div>
      </div>
    </a>
  );
}

export function ProjectsSection({ onSelectProject, onViewAllWork }: ProjectsSectionProps) {
  const { t } = useLanguage();
  const featured = t.projects.items.filter((p) => p.featured);
  const prefersReducedMotion = useReducedMotion();
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  const activePillar = t.projects.pillars[activePillarIdx] ?? t.projects.pillars[0];
  const nextPillarIdx = (activePillarIdx + 1) % t.projects.pillars.length;
  const nextPillar = t.projects.pillars[nextPillarIdx];

  return (
    <section
      id="work-section"
      className="relative w-full max-md:border-t max-md:border-[#1c1c1c] max-md:bg-[#0c0c0d] md:border-t md:border-[#1c1c1c] md:bg-[#0c0c0d] md:bg-[radial-gradient(ellipse_55%_42%_at_82%_8%,rgba(158,27,30,0.08)_0%,rgba(12,12,13,0)_74%)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24">
        <div className="mb-8 md:mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <Reveal blur={0} className="flex flex-col gap-3">
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.projects.kicker}
            </span>
            <h2 className="type-section-h2 max-w-[560px] text-[#f2f2f2]">{t.projects.title}</h2>
          </Reveal>
          <Reveal delay={0.06} blur={0}>
            <ArrowButton label={t.projects.cta} onClick={onViewAllWork} variant="primary" />
          </Reveal>
        </div>

        {/* Síntese e estrutura de decisão dos casos */}
        <HairlineRule />
        <div className="flex flex-col gap-5 py-7 md:gap-6 md:py-9">
          <Reveal delay={0.04} blur={0} className="flex flex-col gap-1.5 max-w-[680px]">
            <p className="text-[16.5px] md:text-[19px] font-medium leading-[1.45] tracking-[-0.015em] text-[#f2f2f2]">
              {t.projects.introBold}
            </p>
            <p className="text-[15px] md:text-[16.5px] leading-[1.54] tracking-[-0.014em] text-[#b0b0b0]">
              {t.projects.introSub}
            </p>
          </Reveal>

          {/* Explorador editorial enxuto de 5 camadas exclusivo no mobile (sem caixas aninhadas) */}
          <div className="md:hidden flex flex-col">
            <div className="grid grid-cols-5 border-b border-[#222222]">
              {t.projects.pillars.map((pillar, idx) => {
                const isActive = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.label}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    aria-pressed={isActive}
                    aria-label={pillar.label}
                    className={`relative py-2.5 text-center text-[12px] font-semibold tabular-nums transition-colors duration-250 cursor-pointer ${
                      isActive ? 'text-[#f2f2f2]' : 'text-[#767676]'
                    }`}
                  >
                    0{idx + 1}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2 bottom-0 left-2 h-[2px] bg-[#9e1b1e]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {activePillar && (
              <div className="border-b border-[#1e1e1e] py-3.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: -6 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[12px] font-semibold tabular-nums text-[#9e1b1e]">
                          0{activePillarIdx + 1}
                        </span>
                        <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#f2f2f2]">
                          {activePillar.label}
                        </h3>
                      </div>
                      {nextPillar && (
                        <button
                          type="button"
                          onClick={() => setActivePillarIdx(nextPillarIdx)}
                          className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-[#b8b8b8] active:text-[#9e1b1e] cursor-pointer"
                        >
                          <span className="text-[#9e1b1e]">0{nextPillarIdx + 1}</span>
                          <ChevronRight className="h-3.5 w-3.5 text-[#9e1b1e]" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <p className="text-[14.5px] leading-[1.5] text-[#c8c8c8]">
                      {activePillar.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>

          <div className="hidden md:grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {t.projects.pillars.map((pillar, idx) => (
              <div
                key={idx}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={handleSpotlightLeave}
                className="group/pillar desktop-spotlight-surface min-w-0 rounded-xl border border-[#202020] bg-[#121212]/78 p-4 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[#422325] hover:bg-[#161212]"
              >
                <Reveal delay={0.05 + idx * 0.04} className="relative z-10 flex min-w-0 flex-col gap-1.5">
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <span className="min-w-0 break-words text-[14px] font-semibold text-[#f2f2f2]">
                      {pillar.label}
                    </span>
                    <span className="shrink-0 text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#6e6e6e] transition-colors duration-300 group-hover/pillar:text-[#9e1b1e]">
                      0{idx + 1}
                    </span>
                  </div>
                  <span className="text-[13px] leading-[1.48] text-[#9a9a9a] transition-colors duration-300 group-hover/pillar:text-[#c4c4c4]">
                    {pillar.description}
                  </span>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
        <HairlineRule className="mb-8 md:mb-12" />

        {/* Mobile: stack vertical fluido sem bloqueio de rolagem horizontal; Desktop: grid 2 colunas */}
        <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-6 lg:gap-8">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05} blur={0} className="min-w-0 h-full">
              <ProjectCard project={project} onSelect={onSelectProject} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
