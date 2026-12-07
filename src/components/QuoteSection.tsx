import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import type { ApproachStep } from '../data/portfolioData';
import { Reveal, HairlineRule, useIsCompactMotion } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.42, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

function ApproachStepCard({
  step,
  index,
  mobileControlled = false,
  isMobileFocused = false,
}: {
  step: ApproachStep;
  index: number;
  mobileControlled?: boolean;
  isMobileFocused?: boolean;
}) {
  const { ref } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: index * 80,
    disabled: mobileControlled,
  });

  const colonIdx = step.result ? step.result.indexOf(':') : -1;
  const resultLabel = colonIdx > 0 && step.result ? step.result.slice(0, colonIdx + 1) : '';
  const resultBody =
    colonIdx > 0 && step.result ? step.result.slice(colonIdx + 1).trimStart() : step.result;

  const isFocusedStyle = mobileControlled && isMobileFocused;

  return (
    <div
      ref={ref}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className={`card-interactive group flex h-full min-w-0 flex-col justify-between gap-5 rounded-2xl border p-6 transition-[background-color,border-color,transform,opacity,filter,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-[#252525] md:bg-[#121212] md:hover:-translate-y-0.5 md:hover:border-[#e2dfd7] md:hover:bg-[#f1efe9] ${
        mobileControlled
          ? isFocusedStyle
            ? 'border-[#e2dfd7] bg-[#f1efe9] opacity-100 scale-100 blur-none shadow-[0_24px_48px_-22px_rgba(0,0,0,0.85)]'
            : 'border-[#252525] bg-[#121212] opacity-55 scale-[0.95] blur-[1px]'
          : 'border-[#252525] bg-[#121212]'
      }`}
    >
      <div className="card-hover-content relative z-10 flex h-full flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span
            className={`card-step-num text-[13px] font-semibold tabular-nums transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#949494] md:group-hover:translate-x-0.5 md:group-hover:text-[#9e1b1e] ${
              isFocusedStyle ? 'text-[#9e1b1e]' : 'text-[#949494]'
            }`}
          >
            {step.number}.
          </span>
          <span
            aria-hidden="true"
            className="hidden md:block h-px w-5 bg-[#2a2a2a] transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-10 group-hover:bg-[#9e1b1e]"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <h4
            className={`card-ink-title text-[20px] font-semibold leading-[1.24] tracking-[-0.02em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#f2f2f2] md:group-hover:text-[#111111] ${
              isFocusedStyle ? 'text-[#111111]' : 'text-[#f2f2f2]'
            }`}
          >
            {step.title}
          </h4>
          <p
            className={`card-ink-body text-[15px] leading-[1.58] tracking-[-0.014em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#b0b0b0] md:group-hover:text-[#2a2a28] ${
              isFocusedStyle ? 'text-[#222220]' : 'text-[#b0b0b0]'
            }`}
          >
            {step.description}
          </p>
          {step.questions && step.questions.length > 0 && (
            <ul
              className={`card-divider card-ink-list mt-0.5 flex flex-col gap-1.5 border-t pt-3 text-[13.5px] leading-[1.45] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-[#222222] md:text-[#dcdcdc] md:group-hover:border-[#d5d1c7] md:group-hover:text-[#2a2a28] ${
                isFocusedStyle
                  ? 'border-[#d5d1c7] text-[#222220]'
                  : 'border-[#222222] text-[#dcdcdc]'
              }`}
            >
              {step.questions.map((q) => (
                <li key={q} className="flex items-baseline gap-2">
                  <span
                    aria-hidden="true"
                    className="text-[#9e1b1e] transition-colors duration-500 group-hover:text-[#9e1b1e]"
                  >
                    ·
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {step.result && (
          <p
            className={`card-divider card-ink-result mt-auto border-t pt-3.5 text-[14px] leading-[1.5] tracking-[-0.01em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-[#222222] md:text-[#cfcfcf] md:group-hover:border-[#d5d1c7] md:group-hover:text-[#222220] ${
              isFocusedStyle
                ? 'border-[#d5d1c7] text-[#222220]'
                : 'border-[#222222] text-[#cfcfcf]'
            }`}
          >
            {resultLabel && (
              <span
                className={`card-ink-accent font-semibold transition-colors duration-500 md:text-[#f2f2f2] md:group-hover:text-[#9e1b1e] ${
                  isFocusedStyle ? 'text-[#9e1b1e]' : 'text-[#f2f2f2]'
                }`}
              >
                {resultLabel}{' '}
              </span>
            )}
            <span>{resultBody}</span>
          </p>
        )}
      </div>
    </div>
  );
}

const MOBILE_METHOD_GAP = 14;

export function QuoteSection() {
  const { lang, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileRunwayRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const [activeMobileStep, setActiveMobileStep] = useState(0);
  const [stageDims, setStageDims] = useState({ cardW: 312, padX: 24 });
  const prefersReducedMotion = useReducedMotion();
  const isCompactMotion = useIsCompactMotion();
  const words = t.quote.manifesto.split(' ');
  const stepsCount = t.quote.steps.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isCompactMotion ? ['start 0.88', 'center 0.38'] : ['start 0.72', 'end 0.78'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 125,
    damping: 28,
    mass: 0.5,
  });

  const manifestoAuraOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.35, 0.85, 0.5]);

  // Mobile sticky horizontal track controlled by vertical scroll
  const { scrollYProgress: mobileMethodRaw } = useScroll({
    target: mobileRunwayRef,
    offset: ['start start', 'end end'],
  });

  const mobileMethodProgress = useSpring(mobileMethodRaw, {
    stiffness: 165,
    damping: 30,
    mass: 0.45,
  });

  useEffect(() => {
    const stageEl = mobileStageRef.current;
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

  const stride = stageDims.cardW + MOBILE_METHOD_GAP;
  const mobileTrackX = useTransform(
    mobileMethodProgress,
    [0.06, 0.94],
    [0, -Math.max(0, stepsCount - 1) * stride]
  );

  useMotionValueEvent(mobileMethodProgress, 'change', (latest) => {
    const normalized = Math.max(0, Math.min(1, (latest - 0.06) / 0.88));
    const idx = Math.round(normalized * Math.max(0, stepsCount - 1));
    if (idx !== activeMobileStep) {
      setActiveMobileStep(idx);
    }
  });

  const scrollToStep = (idx: number) => {
    const runway = mobileRunwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
    const ratio = stepsCount > 1 ? idx / (stepsCount - 1) : 0;
    const targetProgress = idx === 0 ? 0.04 : idx === stepsCount - 1 ? 0.96 : 0.06 + ratio * 0.88;
    window.scrollTo({
      top: Math.max(0, runwayTop + targetProgress * scrollable),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      aria-label={t.quote.sectionAria}
      className="relative w-full overflow-x-clip max-md:bg-[#0d0c0c] max-md:border-y max-md:border-[#1e1d1d] md:bg-[#0c0b0b] md:border-y md:border-[#1c1b1b]"
    >
      {/* Bloco Sticky de Manifesto (115vh no desktop para leitura fluida; pausa editorial no mobile) */}
      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24 lg:h-[115vh] lg:py-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 15% 45%, rgba(158, 27, 30, 0.1) 0%, rgba(13, 12, 12, 0) 72%)',
          }}
        />
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? { opacity: 0.5 } : { opacity: manifestoAuraOpacity }}
          className="pointer-events-none hidden md:block absolute -inset-x-24 inset-y-0"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 22% 48%, rgba(158, 27, 30, 0.105) 0%, rgba(12, 11, 11, 0) 72%)',
            }}
          />
        </motion.div>
        <div className="relative flex flex-col items-start justify-center gap-6 md:gap-7 lg:sticky lg:top-0 lg:h-screen">
          <Reveal blur={0}>
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.quote.kicker}
            </span>
          </Reveal>

          <p className="type-manifesto max-w-[820px] text-[#f2f2f2] max-md:text-[26px] max-md:leading-[1.2]">
            {prefersReducedMotion
              ? t.quote.manifesto
              : words.map((word, index) => {
                  const start = index / words.length;
                  const end = Math.min(1, start + 1 / words.length + 0.08);
                  return (
                    <Word
                      key={`${lang}-${word}-${index}`}
                      word={word}
                      progress={smoothProgress}
                      range={[start, end]}
                    />
                  );
                })}
          </p>

          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="hidden lg:block h-px w-48 overflow-hidden bg-[#222222]"
            >
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
                className="h-full w-full bg-[#9e1b1e]"
              />
            </div>
          )}

          <Reveal delay={0.08} blur={0} className="flex max-w-[660px] flex-col gap-3 border-t border-[#222222] pt-4">
            <p className="text-[17px] md:text-[20px] font-medium leading-[1.5] tracking-[-0.015em] text-[#ededed]">
              {t.quote.subcopy}
            </p>
            <p className="text-[15.5px] md:text-[17.5px] leading-[1.58] tracking-[-0.014em] text-[#b0b0b0]">
              {t.quote.subcopySecondary}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Três Etapas do Método */}
      <div id="method-section" className="mx-auto w-full max-w-[1180px] px-6 pb-16 md:pb-24">
        <HairlineRule />

        {/* Mobile: Sequência horizontal guiada naturalmente pela rolagem vertical */}
        {prefersReducedMotion ? (
          <div className="pt-12 md:hidden">
            <div className="mb-8 flex max-w-[680px] flex-col gap-2.5">
              <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                {t.quote.approachKicker}
              </span>
              <h3 className="text-[24px] font-semibold leading-[1.14] tracking-[-0.022em] text-[#f2f2f2] text-balance">
                {t.quote.approachTitle}
              </h3>
              <p className="text-[15.5px] leading-[1.5] text-[#b0b0b0]">
                {t.quote.approachSubtitle}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {t.quote.steps.map((step, index) => (
                <ApproachStepCard key={step.number} step={step} index={index} />
              ))}
            </div>
          </div>
        ) : (
          <div ref={mobileRunwayRef} className="relative h-[225vh] md:hidden">
            <div className="sticky top-[96px] flex min-h-[calc(100svh-112px)] flex-col justify-center overflow-x-clip py-4">
              <div className="mb-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                    {t.quote.approachKicker}
                  </span>
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#8e8e8e]">
                    0{activeMobileStep + 1} / 0{stepsCount}
                  </span>
                </div>
                <h3 className="text-[22px] font-semibold leading-[1.16] tracking-[-0.022em] text-[#f2f2f2] text-balance">
                  {t.quote.approachTitle}
                </h3>
                <p className="text-[14.5px] leading-[1.45] text-[#b0b0b0]">
                  {t.quote.approachSubtitle}
                </p>
              </div>

              {/* Barra interativa de estágios sincronizada com a rolagem vertical */}
              <div className="mb-4">
                <div className="relative flex items-center justify-between gap-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-5 left-5 h-px bg-[#252525]"
                  >
                    <div
                      className="h-full bg-[#9e1b1e] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        width:
                          stepsCount > 1
                            ? `${(activeMobileStep / (stepsCount - 1)) * 100}%`
                            : '0%',
                      }}
                    />
                  </div>

                  {t.quote.steps.map((step, idx) => {
                    const isActive = idx === activeMobileStep;
                    const isPassed = idx < activeMobileStep;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        aria-pressed={isActive}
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
                          {step.number}
                        </span>
                        <span
                          className={`line-clamp-1 max-w-full px-1 text-[11px] font-medium transition-colors duration-300 ${
                            isActive ? 'text-[#f2f2f2]' : 'text-[#7e7e7e]'
                          }`}
                        >
                          {step.title.split(' ').slice(0, 2).join(' ')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Faixa horizontal conduzida exclusivamente por transform (nunca bloqueia toque vertical) */}
              <div ref={mobileStageRef} className="-mx-6 overflow-x-clip py-2">
                <motion.div
                  style={{
                    x: mobileTrackX,
                    paddingLeft: stageDims.padX,
                    paddingRight: stageDims.padX,
                    gap: MOBILE_METHOD_GAP,
                  }}
                  className="flex items-stretch will-change-transform"
                >
                  {t.quote.steps.map((step, index) => (
                    <div
                      key={step.number}
                      style={{ width: stageDims.cardW }}
                      className="shrink-0"
                    >
                      <ApproachStepCard
                        step={step}
                        index={index}
                        mobileControlled
                        isMobileFocused={index === activeMobileStep}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-[#8e8e8e]">
                  {t.quote.mobileSwipeHint}
                </span>
                <div className="flex items-center gap-1.5">
                  {t.quote.steps.map((step, idx) => (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-label={`${step.number} ${step.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeMobileStep ? 'w-6 bg-[#9e1b1e]' : 'w-1.5 bg-[#2e2e2e]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop & Tablet: Grid editorial de 3 colunas preservado */}
        <div className="hidden md:block pt-16">
          <Reveal className="mb-10 flex max-w-[680px] flex-col gap-2.5">
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.quote.approachKicker}
            </span>
            <h3 className="text-[32px] font-semibold leading-[1.14] tracking-[-0.022em] text-[#f2f2f2] text-balance">
              {t.quote.approachTitle}
            </h3>
            <p className="text-[17px] leading-[1.5] text-[#b0b0b0]">
              {t.quote.approachSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-4">
            {t.quote.steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05} className="h-full">
                <ApproachStepCard step={step} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
