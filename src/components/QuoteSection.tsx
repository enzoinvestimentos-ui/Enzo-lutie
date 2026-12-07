import { useRef } from 'react';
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
            <ul className="mt-0.5 flex flex-col gap-1.5 border-t border-[#222222] pt-3 text-[13.5px] leading-[1.45] text-[#dcdcdc] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#d5d1c7] group-hover:text-[#2a2a28]">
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
          <p className="card-divider mt-auto border-t border-[#222222] pt-3.5 text-[14px] leading-[1.5] tracking-[-0.01em] text-[#cfcfcf] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#d5d1c7] group-hover:text-[#222220]">
            {resultLabel && (
              <span className="card-ink-cta font-semibold text-[#f2f2f2] transition-colors duration-500 group-hover:text-[#9e1b1e]">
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

          <div className="no-scrollbar max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:gap-3.5 max-md:-mx-6 max-md:px-6 max-md:pb-2 md:grid md:grid-cols-3 md:gap-4">
            {t.quote.steps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.05}
                className="max-md:w-[82vw] max-md:max-w-[320px] max-md:shrink-0 max-md:snap-center h-full"
              >
                <ApproachStepCard step={step} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
