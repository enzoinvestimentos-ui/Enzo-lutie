import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { RotateCw } from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { type ValuePerspectiveItem } from '../data/portfolioData';
import { Reveal, useIsCompactMotion } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

function PerspectiveMark({ id }: { id: ValuePerspectiveItem['iconId'] }) {
  const { t } = useLanguage();
  const marks = t.testimonials.marks;

  switch (id) {
    case 'site':
      return (
        <svg viewBox="0 0 185 32" className="h-7 w-auto max-w-full text-[#111111]" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="2.2" />
          <line x1="4" y1="12" x2="26" y2="12" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2.2" />
          <text x="36" y="21" fill="currentColor" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
            {marks.site}
          </text>
        </svg>
      );
    case 'crm':
      return (
        <svg viewBox="0 0 140 32" className="h-7 w-auto max-w-full text-[#111111]" fill="none" aria-hidden="true">
          <circle cx="10" cy="16" r="5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="24" cy="16" r="5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2.2" />
          <text x="38" y="21" fill="currentColor" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
            {marks.crm}
          </text>
        </svg>
      );
    case 'automation':
      return (
        <svg viewBox="0 0 165 32" className="h-7 w-auto max-w-full text-[#111111]" fill="none" aria-hidden="true">
          <path
            d="M4 16H14L19 8L24 24L29 16H36"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="44" y="21" fill="currentColor" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
            {marks.automation}
          </text>
        </svg>
      );
    case 'strategy':
      return (
        <svg viewBox="0 0 155 32" className="h-7 w-auto max-w-full text-[#111111]" fill="none" aria-hidden="true">
          <path
            d="M4 22L13 13L19 19L28 9"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="9" r="3" fill="currentColor" />
          <text x="40" y="21" fill="currentColor" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
            {marks.strategy}
          </text>
        </svg>
      );
  }
}

const CARD_FLIP_EASE = [0.37, 0, 0.63, 1] as const;
const MOBILE_CARD_GAP = 14;

function PerspectiveCard({
  item,
  index,
  mobileControlled = false,
  isMobileFocused = true,
}: {
  item: ValuePerspectiveItem;
  index: number;
  mobileControlled?: boolean;
  isMobileFocused?: boolean;
}) {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isCompactMotion = useIsCompactMotion();
  const hoverTimerRef = useRef<number | null>(null);
  const animControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const hasInteractedRef = useRef(false);

  const { ref: cardObserveRef, isActive: scrollGlimpse } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: index * 110,
    disabled: mobileControlled,
  });

  const rotateY = useMotionValue(0);
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 120, damping: 24, mass: 0.7 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 120, damping: 24, mass: 0.7 });

  // Profundidade orgânica: elevação e leve aproximação espacial durante o giro
  const cardLiftY = useTransform(rotateY, (deg) => {
    if (prefersReducedMotion) return 0;
    const arc = Math.sin((deg / 180) * Math.PI);
    return -(arc * 6 + (deg / 180) * 2);
  });

  const cardScale = useTransform(rotateY, (deg) => {
    if (prefersReducedMotion) return 1;
    const arc = Math.sin((deg / 180) * Math.PI);
    return 1 + arc * 0.025;
  });

  // Blur óptico sutil proporcional à rotação; nítido (none) quando em repouso
  const maxBlurPx = isCompactMotion ? 1.25 : 2.1;
  const motionBlur = useTransform(rotateY, (deg) => {
    if (prefersReducedMotion) return 'none';
    const arc = Math.sin((deg / 180) * Math.PI);
    const px = Math.pow(Math.max(0, arc), 1.35) * maxBlurPx;
    return px < 0.06 ? 'none' : `blur(${px.toFixed(2)}px)`;
  });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const target = flipped ? 180 : 0;
    animControlsRef.current?.stop();

    if (prefersReducedMotion) {
      rotateY.set(target);
      return;
    }

    const current = rotateY.get();
    const distanceRatio = Math.abs(target - current) / 180;
    if (distanceRatio < 0.001) {
      rotateY.set(target);
      return;
    }

    const baseDuration = isCompactMotion ? 1.3 : 1.45;
    const duration = Math.max(0.6, distanceRatio * baseDuration);
    setIsFlipping(true);
    animControlsRef.current = animate(rotateY, target, {
      duration,
      ease: CARD_FLIP_EASE,
      onComplete: () => setIsFlipping(false),
      onStop: () => setIsFlipping(false),
    });

    return () => {
      animControlsRef.current?.stop();
    };
  }, [flipped, prefersReducedMotion, isCompactMotion, rotateY]);

  // Adaptação 3D sutil ao entrar em foco no trilho mobile ou na viewport
  useEffect(() => {
    const shouldGlimpse = mobileControlled ? isMobileFocused : scrollGlimpse;
    if (
      !shouldGlimpse ||
      isFinePointer ||
      prefersReducedMotion ||
      hasInteractedRef.current ||
      flipped
    ) {
      return;
    }

    setIsFlipping(true);
    const controls = animate(rotateY, [0, 12, 0], {
      duration: 0.9,
      ease: CARD_FLIP_EASE,
      onComplete: () => setIsFlipping(false),
      onStop: () => setIsFlipping(false),
    });
    animControlsRef.current = controls;

    return () => {
      controls.stop();
    };
  }, [mobileControlled, isMobileFocused, scrollGlimpse, isFinePointer, prefersReducedMotion, flipped, rotateY]);

  const handleMouseEnter = () => {
    if (!isFinePointer) return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    // Pequeno atraso de intenção evita giros acidentais quando o cursor passa rápido pelos cartões
    hoverTimerRef.current = window.setTimeout(() => {
      setFlipped(true);
    }, 105);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    handleSpotlightMove(e);
    if (!isFinePointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(-py * 5.2);
    tiltYRaw.set(px * 5.2);
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    handleSpotlightLeave(e);
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    if (!isFinePointer) return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setFlipped(false);
    }, 90);
  };

  return (
    <div
      ref={cardObserveRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/card perspective-1200 h-[372px] sm:h-[364px] w-full transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        mobileControlled && !isMobileFocused
          ? 'opacity-60 scale-[0.94] blur-[1px]'
          : 'opacity-100 scale-100 blur-none'
      }`}
    >
      <motion.div
        style={
          isFinePointer && !prefersReducedMotion
            ? { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="h-full w-full"
      >
        <motion.button
          type="button"
          onClick={() => {
            hasInteractedRef.current = true;
            setFlipped((prev) => !prev);
          }}
          aria-label={`${item.pillarTitle}. ${t.testimonials.cardAriaSuffix}`}
          style={{
            rotateY,
            y: cardLiftY,
            scale: cardScale,
          }}
          className={`preserve-3d relative h-full w-full cursor-pointer rounded-2xl text-left shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)] transition-shadow duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_26px_58px_-22px_rgba(158,27,30,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f2f2]${isFlipping ? ' will-change-transform' : ''}`}
        >
          {/* Face Frontal: Escura #121212 */}
          <div
            style={{ transform: 'rotateY(0deg) translateZ(1px)' }}
            className={`desktop-spotlight-surface backface-hidden absolute inset-0 rounded-2xl border bg-[#121212] p-5.5 sm:p-6 text-[#f2f2f2] transition-colors duration-500 group-hover/card:border-[#3b2223] ${
              mobileControlled && isMobileFocused ? 'border-[#3a2526]' : 'border-[#252525]'
            }`}
          >
            <motion.div
              style={{ filter: motionBlur }}
              className="relative z-10 flex h-full flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium tracking-[0.02em] text-[#949494]">
                  {t.testimonials.cardKicker}
                </span>
                <RotateCw
                  className="h-3.5 w-3.5 shrink-0 text-[#a1a1a1]/65 transition-colors duration-300 group-hover/card:text-[#9e1b1e]"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="text-[18.5px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#f2f2f2]">
                  {item.pillarTitle}
                </h3>
                <p className="text-[14.5px] font-normal leading-[1.56] tracking-[-0.012em] text-[#b4b4b4]">
                  {item.statement}
                </p>
              </div>

              <div className="border-t border-[#252525] pt-3.5">
                <p className="text-[13px] font-medium text-[#949494]">{item.pillarSubtitle}</p>
              </div>
            </motion.div>
          </div>

          {/* Face Traseira: Síntese em off-white quente #F1EFE9 */}
          <div
            className="backface-hidden absolute inset-0 rounded-2xl border border-[#e2dfd7] bg-[#f1efe9] p-5.5 sm:p-6 text-[#111111]"
            style={{ transform: 'rotateY(180deg) translateZ(1px)' }}
          >
            <motion.div
              style={{ filter: motionBlur }}
              className="flex h-full w-full flex-col items-start justify-between"
            >
              <span className="text-[12px] font-medium tracking-[0.02em] text-[#52524e]">
                {item.pillarTitle}
              </span>

              <div className="my-auto">
                <PerspectiveMark id={item.iconId} />
              </div>

              <div className="flex w-full items-center justify-between gap-2 border-t border-[#d5d1c7] pt-4">
                <span className="text-[13px] font-medium text-[#3f3f3c]">{item.pillarSubtitle}</span>
                <RotateCw className="h-3.5 w-3.5 shrink-0 text-[#111111]" aria-hidden="true" />
              </div>
            </motion.div>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
}

export function TestimonialsSection() {
  const { t } = useLanguage();
  const isCompactMotion = useIsCompactMotion();
  const prefersReducedMotion = useReducedMotion();
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const mobileRunwayRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const [stageDims, setStageDims] = useState({ cardW: 296, padX: 24 });
  const cardCount = t.testimonials.items.length;

  const { scrollYProgress: mobileRaw } = useScroll({
    target: mobileRunwayRef,
    offset: ['start start', 'end end'],
  });

  const mobileProgress = useSpring(mobileRaw, {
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
      const cardW = Math.min(Math.round(w * 0.84), 320);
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

  const stride = stageDims.cardW + MOBILE_CARD_GAP;
  const mobileTrackX = useTransform(
    mobileProgress,
    [0.06, 0.94],
    [0, -Math.max(0, cardCount - 1) * stride]
  );

  useMotionValueEvent(mobileProgress, 'change', (latest) => {
    const normalized = Math.max(0, Math.min(1, (latest - 0.06) / 0.88));
    const idx = Math.round(normalized * Math.max(0, cardCount - 1));
    if (idx !== activeCardIdx) {
      setActiveCardIdx(idx);
    }
  });

  const scrollToCard = (idx: number) => {
    const runway = mobileRunwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
    const ratio = cardCount > 1 ? idx / (cardCount - 1) : 0;
    const targetProgress = idx === 0 ? 0.04 : idx === cardCount - 1 ? 0.96 : 0.06 + ratio * 0.88;
    window.scrollTo({
      top: Math.max(0, runwayTop + targetProgress * scrollable),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="relative w-full max-md:border-t max-md:border-[#1c1c1c] md:border-t md:border-[#1c1c1c] md:bg-[radial-gradient(ellipse_60%_46%_at_50%_6%,rgba(158,27,30,0.075)_0%,rgba(8,8,8,0)_74%)]">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-14 sm:py-16 md:py-24">
        {/* Mobile (<640px): Sequência horizontal conduzida pela rolagem vertical sem bloquear o dedo */}
        {prefersReducedMotion ? (
          <div className="sm:hidden">
            <div className="mb-8 flex max-w-[680px] flex-col gap-3">
              <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                {t.testimonials.kicker}
              </span>
              <h2 className="type-section-h2 text-[#f2f2f2]">{t.testimonials.title}</h2>
              <p className="max-w-[56ch] text-[16px] leading-[1.54] tracking-[-0.015em] text-[#b0b0b0]">
                {t.testimonials.subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {t.testimonials.items.map((item, idx) => (
                <PerspectiveCard key={item.id} item={item} index={idx} />
              ))}
            </div>
          </div>
        ) : (
          <div ref={mobileRunwayRef} className="relative h-[245vh] sm:hidden">
            <div className="sticky top-[96px] flex min-h-[calc(100svh-112px)] flex-col justify-center overflow-x-clip py-4">
              <div className="mb-4 flex max-w-[680px] flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                    {t.testimonials.kicker}
                  </span>
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#8e8e8e]">
                    0{activeCardIdx + 1} / 0{cardCount}
                  </span>
                </div>
                <h2 className="text-[24px] font-semibold leading-[1.12] tracking-[-0.023em] text-[#f2f2f2] text-balance">
                  {t.testimonials.title}
                </h2>
                <p className="text-[14.5px] leading-[1.48] tracking-[-0.014em] text-[#b0b0b0]">
                  {t.testimonials.subtitle}
                </p>
              </div>

              <div ref={mobileStageRef} className="-mx-6 overflow-x-clip py-2">
                <motion.div
                  style={{
                    x: mobileTrackX,
                    paddingLeft: stageDims.padX,
                    paddingRight: stageDims.padX,
                    gap: MOBILE_CARD_GAP,
                  }}
                  className="flex items-stretch will-change-transform"
                >
                  {t.testimonials.items.map((item, idx) => (
                    <div
                      key={item.id}
                      style={{ width: stageDims.cardW }}
                      className="shrink-0"
                    >
                      <PerspectiveCard
                        item={item}
                        index={idx}
                        mobileControlled
                        isMobileFocused={idx === activeCardIdx}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="mt-3.5 flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-[#9e1b1e]">
                  {t.testimonials.mobileCue}
                </span>
                <div className="flex items-center gap-1.5">
                  {t.testimonials.items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      aria-label={item.pillarTitle}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeCardIdx ? 'w-6 bg-[#9e1b1e]' : 'w-1.5 bg-[#2e2e2e]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tablet & Desktop (sm+): Grid de cartões 3D preservado */}
        <div className="hidden sm:block">
          <div className="mb-10 md:mb-12 flex max-w-[680px] flex-col gap-3.5">
            <Reveal>
              <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                {t.testimonials.kicker}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="type-section-h2 text-[#f2f2f2]">{t.testimonials.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-[56ch] text-[16.5px] md:text-[18.5px] leading-[1.54] tracking-[-0.015em] text-[#b0b0b0]">
                {t.testimonials.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {t.testimonials.items.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                blur={isCompactMotion ? 2.4 : 0}
                className="h-full w-full"
              >
                <PerspectiveCard item={item} index={idx} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
