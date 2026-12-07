import { useRef, useState } from 'react';
import {
  motion,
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

function ApproachStepCard({ step, index }: { step: ApproachStep; index: number }) {
  const { ref } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: index * 80,
  });

  const colonIdx = step.result ? step.result.indexOf(':') : -1;
  const resultLabel = colonIdx > 0 && step.result ? step.result.slice(0, colonIdx + 1) : '';
  const resultBody =
    colonIdx > 0 && step.result ? step.result.slice(colonIdx + 1).trimStart() : step.result;

  return (
    <div
      ref={ref}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className="card-interactive group flex h-full min-w-0 flex-col justify-between gap-5 rounded-2xl border border-[#252525] bg-[#121212] p-6 transition-[background-color,border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#e2dfd7] hover:bg-[#f1efe9]"
    >
      <div className="card-hover-content relative z-10 flex h-full flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="card-step-num text-[13px] font-semibold tabular-nums text-[#949494] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:text-[#9e1b1e]">
            {step.number}.
          </span>
          <span
            aria-hidden="true"
            className="hidden md:block h-px w-5 bg-[#2a2a2a] transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-10 group-hover:bg-[#9e1b1e]"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <h4 className="card-ink-title text-[20px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#111111]">
            {step.title}
          </h4>
          <p className="card-ink-body text-[15px] leading-[1.58] tracking-[-0.014em] text-[#b0b0b0] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#2a2a28]">
            {step.description}
          </p>
          {step.questions && step.questions.length > 0 && (
            <ul className="card-divider card-ink-list mt-0.5 flex flex-col gap-1.5 border-t border-[#222222] pt-3 text-[13.5px] leading-[1.45] text-[#dcdcdc] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#d5d1c7] group-hover:text-[#2a2a28]">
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
          <p className="card-divider card-ink-result mt-auto border-t border-[#222222] pt-3.5 text-[14px] leading-[1.5] tracking-[-0.01em] text-[#cfcfcf] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#d5d1c7] group-hover:text-[#222220]">
            {resultLabel && (
              <span className="card-ink-accent font-semibold text-[#f2f2f2] transition-colors duration-500 group-hover:text-[#9e1b1e]">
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

export function QuoteSection() {
  const { lang, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeMobileStep, setActiveMobileStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const isCompactMotion = useIsCompactMotion();
  const words = t.quote.manifesto.split(' ');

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

  const handleTrackScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;

    mobileCardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth * 0.5;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeMobileStep) {
      setActiveMobileStep(closestIdx);
    }
  };

  const scrollToStep = (idx: number) => {
    setActiveMobileStep(idx);
    const track = mobileTrackRef.current;
    const targetCard = mobileCardRefs.current[idx];
    if (!track || !targetCard) return;
    const left = targetCard.offsetLeft - (track.clientWidth - targetCard.offsetWidth) * 0.5;
    track.scrollTo({
      left: Math.max(0, left),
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
          <Reveal>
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

          <Reveal delay={0.08} className="flex max-w-[660px] flex-col gap-3 border-t border-[#222222] pt-4">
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
        <div className="pt-12 md:pt-16">
          <Reveal className="mb-8 md:mb-10 flex max-w-[680px] flex-col gap-2.5">
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.quote.approachKicker}
            </span>
            <h3 className="text-[24px] md:text-[32px] font-semibold leading-[1.14] tracking-[-0.022em] text-[#f2f2f2] text-balance">
              {t.quote.approachTitle}
            </h3>
            <p className="text-[15.5px] md:text-[17px] leading-[1.5] text-[#b0b0b0]">
              {t.quote.approachSubtitle}
            </p>
            <span className="text-[12px] font-medium text-[#8e8e8e] md:hidden">
              {t.quote.mobileSwipeHint}
            </span>
          </Reveal>

          {/* Seletor interativo de estágios exclusivo no mobile */}
          <div className="mb-5 md:hidden">
            <div className="relative flex items-center justify-between gap-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-5 left-5 h-px bg-[#252525]"
              >
                <div
                  className="h-full bg-[#9e1b1e] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width:
                      t.quote.steps.length > 1
                        ? `${(activeMobileStep / (t.quote.steps.length - 1)) * 100}%`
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
                    className="relative z-10 flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center cursor-pointer"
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

          <div
            ref={mobileTrackRef}
            onScroll={handleTrackScroll}
            className="no-scrollbar max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:gap-3.5 max-md:-mx-6 max-md:px-6 max-md:pb-2 md:grid md:grid-cols-3 md:gap-4"
          >
            {t.quote.steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => {
                  mobileCardRefs.current[index] = el;
                }}
                className="max-md:w-[82vw] max-md:max-w-[320px] max-md:shrink-0 max-md:snap-center h-full"
              >
                <Reveal delay={index * 0.05} className="h-full">
                  <ApproachStepCard step={step} index={index} />
                </Reveal>
              </div>
            ))}
          </div>

          {/* Indicador numérico discreto mobile abaixo dos cards */}
          <div className="mt-4 flex items-center justify-between md:hidden">
            <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#8e8e8e]">
              0{activeMobileStep + 1} / 0{t.quote.steps.length}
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
    </section>
  );
}
