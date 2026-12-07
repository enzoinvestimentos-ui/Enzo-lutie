import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { type ProjectItem } from '../data/portfolioData';
import { ArrowButton } from './ArrowButton';
import { SafeImage } from './SafeImage';
import { Reveal, HairlineRule } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
  onViewAllWork: () => void;
}

const MOBILE_PILLAR_GAP = 14;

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
      className="card-interactive group flex h-full w-full min-w-0 flex-col gap-3.5 md:gap-4 rounded-2xl border border-[#252525] bg-[#121212] p-3.5 sm:p-4 text-left transition-[background-color,border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:border-[#e2dfd7] md:hover:bg-[#f1efe9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f2f2]"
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

          <h3 className="card-ink-title type-project-title min-w-0 break-words text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#111111]">
            {project.title}
          </h3>

          <p className="card-ink-body min-w-0 break-words text-[14.5px] md:text-[15px] leading-[1.54] tracking-[-0.012em] text-[#b0b0b0] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#2a2a28]">
            {project.summary}
          </p>
        </div>

        <div className="card-divider flex min-w-0 items-baseline justify-between gap-3 border-t border-[#222222] pt-3 md:pt-3.5 text-[13px] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:border-[#d5d1c7]">
          <span className="card-ink-sub min-w-0 break-words leading-[1.4] text-[#949494] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#444440]">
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
  const pillarsRunwayRef = useRef<HTMLDivElement>(null);
  const pillarsStageRef = useRef<HTMLDivElement>(null);
  const [stageDims, setStageDims] = useState({ cardW: 312, padX: 24 });
  const pillarsCount = t.projects.pillars.length;

  const { scrollYProgress: pillarsRaw } = useScroll({
    target: pillarsRunwayRef,
    offset: ['start start', 'end end'],
  });

  const pillarsProgress = useSpring(pillarsRaw, {
    stiffness: 165,
    damping: 30,
    mass: 0.45,
  });

  useEffect(() => {
    const stageEl = pillarsStageRef.current;
    if (!stageEl) return;

    const measure = () => {
      const w = stageEl.clientWidth;
      if (!w) return;
      const cardW = Math.min(Math.round(w * 0.84), 336);
      const padX = Math.max(16, Math.round((w - cardW) * 0.5));
      setStageDims({ cardW, padX });
    };

    measure();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(stageEl);
    }
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const stride = stageDims.cardW + MOBILE_PILLAR_GAP;
  const pillarsTrackX = useTransform(
    pillarsProgress,
    [0.05, 0.95],
    [0, -Math.max(0, pillarsCount - 1) * stride]
  );

  useMotionValueEvent(pillarsProgress, 'change', (latest) => {
    const normalized = Math.max(0, Math.min(1, (latest - 0.05) / 0.9));
    const idx = Math.round(normalized * Math.max(0, pillarsCount - 1));
    if (idx !== activePillarIdx) {
      setActivePillarIdx(idx);
    }
  });

  const scrollToPillar = (idx: number) => {
    const runway = pillarsRunwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
    const ratio = pillarsCount > 1 ? idx / (pillarsCount - 1) : 0;
    const targetProgress = idx === 0 ? 0.03 : idx === pillarsCount - 1 ? 0.97 : 0.05 + ratio * 0.9;
    window.scrollTo({
      top: Math.max(0, runwayTop + targetProgress * scrollable),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="work-section"
      className="relative w-full max-md:border-t max-md:border-[#1c1c1c] max-md:bg-[#0c0c0d] md:border-t md:border-[#1c1c1c] md:bg-[#0c0c0d] md:bg-[radial-gradient(ellipse_55%_42%_at_82%_8%,rgba(158,27,30,0.08)_0%,rgba(12,12,13,0)_74%)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24">
        <div className="mb-8 md:mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <Reveal blur={2.4} className="flex flex-col gap-3">
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.projects.kicker}
            </span>
            <h2 className="type-section-h2 max-w-[560px] text-[#f2f2f2]">{t.projects.title}</h2>
          </Reveal>
          <Reveal delay={0.06} blur={2.4}>
            <ArrowButton label={t.projects.cta} onClick={onViewAllWork} variant="primary" />
          </Reveal>
        </div>

        {/* Síntese e estrutura de decisão dos casos */}
        <HairlineRule />

        {/* Mobile: Sequência 01 a 05 controlada automaticamente pela rolagem vertical */}
        {prefersReducedMotion ? (
          <div className="md:hidden flex flex-col gap-5 py-7">
            <div className="flex flex-col gap-1.5 max-w-[680px]">
              <p className="text-[17px] font-medium leading-[1.45] tracking-[-0.015em] text-[#f2f2f2]">
                {t.projects.introBold}
              </p>
              <p className="text-[15px] leading-[1.54] tracking-[-0.014em] text-[#b0b0b0]">
                {t.projects.introSub}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {t.projects.pillars.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  className="rounded-xl border border-[#242424] bg-[#121212] p-4"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span className="text-[15.5px] font-semibold text-[#f2f2f2]">
                      {pillar.label}
                    </span>
                    <span className="text-[11px] font-semibold tabular-nums text-[#9e1b1e]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-[1.5] text-[#c2c2c2]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div ref={pillarsRunwayRef} className="relative h-[240vh] md:hidden">
            <div className="sticky top-[96px] flex min-h-[calc(100svh-112px)] flex-col justify-center overflow-x-clip py-4">
              <div className="mb-4 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-medium tracking-[0.02em] text-[#9e1b1e]">
                    {t.projects.kicker}
                  </span>
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#8e8e8e]">
                    0{activePillarIdx + 1} / 0{pillarsCount}
                  </span>
                </div>
                <p className="text-[19px] font-semibold leading-[1.32] tracking-[-0.018em] text-[#f2f2f2] text-balance">
                  {t.projects.introBold}
                </p>
                <p className="text-[14.5px] leading-[1.5] tracking-[-0.014em] text-[#b0b0b0]">
                  {t.projects.introSub}
                </p>
              </div>

              {/* Barra de progresso das 5 camadas sincronizada com o scroll */}
              <div className="mb-4">
                <div className="relative flex items-center justify-between gap-1.5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-4 left-4 h-px bg-[#252525]"
                  >
                    <div
                      className="h-full bg-[#9e1b1e] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        width:
                          pillarsCount > 1
                            ? `${(activePillarIdx / (pillarsCount - 1)) * 100}%`
                            : '0%',
                      }}
                    />
                  </div>

                  {t.projects.pillars.map((pillar, idx) => {
                    const isActive = idx === activePillarIdx;
                    const isPassed = idx < activePillarIdx;
                    return (
                      <button
                        key={pillar.label}
                        type="button"
                        onClick={() => scrollToPillar(idx)}
                        aria-pressed={isActive}
                        aria-label={pillar.label}
                        className="relative z-10 flex min-w-0 flex-1 flex-col items-center gap-1 text-center cursor-pointer"
                      >
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-all duration-300 ${
                            isActive
                              ? 'border-[#9e1b1e] bg-[#9e1b1e] text-[#ffffff] shadow-[0_0_0_4px_rgba(158,27,30,0.18)]'
                              : isPassed
                                ? 'border-[#5a2224] bg-[#1a1112] text-[#f2f2f2]'
                                : 'border-[#292929] bg-[#121212] text-[#8e8e8e]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Trilho horizontal conduzido por transform (100% fluido no scroll vertical) */}
              <div ref={pillarsStageRef} className="-mx-6 overflow-x-clip py-2">
                <motion.div
                  style={{
                    x: pillarsTrackX,
                    paddingLeft: stageDims.padX,
                    paddingRight: stageDims.padX,
                    gap: MOBILE_PILLAR_GAP,
                  }}
                  className="flex items-stretch will-change-transform"
                >
                  {t.projects.pillars.map((pillar, idx) => {
                    const isFocused = idx === activePillarIdx;
                    return (
                      <div
                        key={pillar.label}
                        style={{ width: stageDims.cardW }}
                        className="shrink-0"
                      >
                        <div
                          className={`flex h-full min-h-[192px] w-full min-w-0 flex-col justify-between gap-4 rounded-2xl border p-5 transition-[border-color,background-color,opacity,transform,filter,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isFocused
                              ? 'border-[#7a2528] bg-[#161212] opacity-100 scale-100 blur-none shadow-[0_22px_48px_-22px_rgba(158,27,30,0.4)]'
                              : 'border-[#232323] bg-[#111111] opacity-55 scale-[0.94] blur-[1.2px]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[12px] font-semibold tabular-nums tracking-[0.04em] transition-colors duration-300 ${
                                isFocused ? 'text-[#9e1b1e]' : 'text-[#767676]'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span className="h-px flex-1 bg-[#262626]" aria-hidden="true" />
                            <span className="text-[11px] font-medium tabular-nums text-[#7e7e7e]">
                              0{idx + 1} / 0{pillarsCount}
                            </span>
                          </div>

                          <div className="flex min-w-0 flex-col gap-2">
                            <h3 className="min-w-0 break-words text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#f2f2f2]">
                              {pillar.label}
                            </h3>
                            <p className="min-w-0 break-words text-[15px] leading-[1.54] text-[#d4d4d4]">
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-[#8e8e8e]">
                  {t.quote.mobileSwipeHint}
                </span>
                <div className="flex items-center gap-1.5">
                  {t.projects.pillars.map((pillar, idx) => (
                    <button
                      key={pillar.label}
                      type="button"
                      onClick={() => scrollToPillar(idx)}
                      aria-label={pillar.label}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activePillarIdx ? 'w-6 bg-[#9e1b1e]' : 'w-1.5 bg-[#2e2e2e]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop & Tablet: 5 camadas de decisão preservadas */}
        <div className="hidden md:flex flex-col gap-6 py-9">
          <Reveal delay={0.04} className="flex flex-col gap-2 max-w-[680px]">
            <p className="text-[19px] font-medium leading-[1.45] tracking-[-0.015em] text-[#f2f2f2]">
              {t.projects.introBold}
            </p>
            <p className="text-[16.5px] leading-[1.56] tracking-[-0.014em] text-[#b0b0b0]">
              {t.projects.introSub}
            </p>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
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
            <Reveal key={project.slug} delay={idx * 0.05} blur={2.4} className="min-w-0 h-full">
              <ProjectCard project={project} onSelect={onSelectProject} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
