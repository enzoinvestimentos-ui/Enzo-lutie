import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type RefObject,
} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowButton } from './ArrowButton';
import { RollingText } from './RollingText';
import { SafeImage } from './SafeImage';
import { Reveal, HairlineRule, EDITORIAL_EASE } from './Reveal';
import { HERO_MEDIA, WHATSAPP_CONTACT_URL } from '../data/portfolioData';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroBioSectionProps {
  onGetStarted?: () => void;
  onExploreProjects: () => void;
}

const PORTRAIT_SCROLL_SPRING = {
  stiffness: 110,
  damping: 26,
  mass: 0.65,
} as const;

const PORTRAIT_FLIP_SPRING = {
  stiffness: 80,
  damping: 22,
  mass: 0.9,
} as const;

function MobileFlipPortrait() {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [manualFlipped, setManualFlipped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['center 0.62', 'end 0.1'],
  });

  const scrollRotateYRaw = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scrollRotateY = useSpring(scrollRotateYRaw, PORTRAIT_SCROLL_SPRING);
  const manualTarget = useMotionValue(0);
  const manualAngle = useSpring(manualTarget, PORTRAIT_FLIP_SPRING);

  useEffect(() => {
    manualTarget.set(manualFlipped ? 180 : 0);
  }, [manualFlipped, manualTarget]);

  const rotateY = useTransform([scrollRotateY, manualAngle], ([s, m]) => (s as number) + (m as number));

  return (
    <motion.div
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
      className="perspective-1200 w-[230px] sm:w-[270px]"
    >
      <motion.button
        type="button"
        onClick={() => setManualFlipped((prev) => !prev)}
        aria-label={t.hero.portraitAria}
        style={
          prefersReducedMotion
            ? {
                rotateY: manualFlipped ? 180 : 0,
              }
            : { rotateY }
        }
        className="preserve-3d relative block w-full aspect-[0.877] cursor-pointer rounded-2xl shadow-[0_24px_54px_-22px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
      >
        {/* Frente */}
        <div
          style={{ transform: 'rotateY(0deg) translateZ(1px)' }}
          className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-[#252525] bg-[#121212]"
        >
          <SafeImage
            src={HERO_MEDIA.frontAvatar}
            alt={t.hero.portraitFrontAlt}
            fallbackTitle={t.hero.portraitFallback}
            disableEntrance
            priority
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Verso */}
        <div
          style={{ transform: 'rotateY(180deg) translateZ(1px)' }}
          className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-[#252525] bg-[#121212]"
        >
          <SafeImage
            src={HERO_MEDIA.backAvatar}
            alt={t.hero.portraitBackAlt}
            fallbackTitle={t.hero.portraitFallback}
            disableEntrance
            priority
            className="h-full w-full object-cover object-center"
          />
        </div>
      </motion.button>
      <p className="mt-2.5 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-[#7c7c7c] md:hidden">
        {t.hero.portraitMobileHint}
      </p>
    </motion.div>
  );
}

function MobileDiagnosticRow({
  indexLabel,
  title,
  description,
  delay,
  delayMs,
  isSelected,
  onMobileSelect,
}: {
  indexLabel: string;
  title: string;
  description: string;
  delay: number;
  delayMs: number;
  isSelected: boolean;
  onMobileSelect: () => void;
}) {
  const { ref } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs,
  });

  return (
    <div
      ref={ref}
      onClick={onMobileSelect}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className={`mobile-diagnostic-row desktop-spotlight-surface group/diag py-3.5 transition-[background-color,border-color,transform,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] max-md:cursor-pointer max-md:rounded-xl max-md:border max-md:px-4 max-md:py-3.5 max-md:active:scale-[0.985] md:-mx-4 md:rounded-xl md:border md:border-transparent md:px-4 md:py-4 md:hover:-translate-y-0.5 md:hover:border-[#362021] md:hover:bg-[#141111]/90 ${
        isSelected
          ? 'max-md:border-[#9e1b1e]/75 max-md:bg-[#181011] max-md:shadow-[0_14px_32px_-16px_rgba(158,27,30,0.5)]'
          : 'max-md:border-[#222222] max-md:bg-[#101010]'
      }`}
    >
      <Reveal delay={delay} blur={2.6} className="relative z-10 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4">
        <div className="flex items-center gap-2.5 sm:w-[152px] sm:shrink-0">
          <span
            aria-hidden="true"
            className={`mobile-diagnostic-dot inline-block h-1.5 w-1.5 rounded-full transition-[background-color,box-shadow] duration-500 md:hidden ${
              isSelected ? 'bg-[#9e1b1e] shadow-[0_0_0_4px_rgba(158,27,30,0.2)]' : 'bg-[#4a4a4a]'
            }`}
          />
          <span
            className={`text-[12px] font-semibold tabular-nums md:text-[#6e6e6e] md:transition-colors md:duration-300 md:group-hover/diag:text-[#9e1b1e] ${
              isSelected ? 'max-md:text-[#cf3a3d]' : 'text-[#8e8e8e]'
            }`}
          >
            {indexLabel}
          </span>
          <span className="text-[14.5px] font-semibold text-[#f2f2f2] md:transition-transform md:duration-300 md:group-hover/diag:translate-x-0.5">
            {title}
          </span>
        </div>
        <span
          className={`text-[15px] leading-[1.5] md:text-[#b0b0b0] md:transition-colors md:duration-300 md:group-hover/diag:text-[#e5e5e5] ${
            isSelected ? 'max-md:text-[#f5f5f5] max-md:font-medium' : 'text-[#b0b0b0]'
          }`}
        >
          {description}
        </span>
      </Reveal>
    </div>
  );
}

function DesktopStickyPortrait({
  containerRef,
  canHoverTilt,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  canHoverTilt: boolean;
}) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [manualFlipped, setManualFlipped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const avatarXRaw = useTransform(scrollYProgress, [0.08, 0.72], [88, -88]);
  const avatarXSpring = useSpring(avatarXRaw, PORTRAIT_SCROLL_SPRING);
  const avatarX = useTransform(avatarXSpring, (v) => `${v}%`);

  const scrollRotateYRaw = useTransform(scrollYProgress, [0.1, 0.72], [0, 180]);
  const scrollRotateY = useSpring(scrollRotateYRaw, PORTRAIT_SCROLL_SPRING);

  const manualTarget = useMotionValue(0);
  const manualAngle = useSpring(manualTarget, PORTRAIT_FLIP_SPRING);

  useEffect(() => {
    manualTarget.set(manualFlipped ? 180 : 0);
  }, [manualFlipped, manualTarget]);

  const avatarRotateY = useTransform(
    [scrollRotateY, manualAngle],
    ([s, m]) => (s as number) + (m as number)
  );

  const avatarScaleRaw = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.965, 1]);
  const avatarScale = useSpring(avatarScaleRaw, PORTRAIT_SCROLL_SPRING);
  const crimsonAuraOpacity = useTransform(scrollYProgress, [0.16, 0.68], [0.22, 0.88]);

  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 105, damping: 26, mass: 0.85 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 105, damping: 26, mass: 0.85 });

  const handleAvatarMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !canHoverTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(-py * 4.5);
    tiltYRaw.set(px * 4.5);
  };

  const handleAvatarMouseLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  return (
    <div className="hidden lg:block pointer-events-none absolute inset-0 z-20 mx-auto w-full max-w-[1180px] px-6">
      <div className="sticky top-0 flex h-screen items-center justify-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.14, ease: EDITORIAL_EASE }}
          style={
            prefersReducedMotion
              ? { x: '88%' }
              : {
                  x: avatarX,
                  scale: avatarScale,
                }
          }
          className="group/portrait pointer-events-auto relative perspective-1200"
        >
          {/* Aura carmim progressiva que acompanha o giro para o verso vermelho */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? { opacity: 0.35 } : { opacity: crimsonAuraOpacity }}
            className="pointer-events-none absolute -inset-12 -z-10 rounded-full"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(158, 27, 30, 0.24) 0%, rgba(158, 27, 30, 0.06) 44%, rgba(8, 8, 8, 0) 74%)',
              }}
            />
          </motion.div>

          <motion.div
            style={
              prefersReducedMotion || !canHoverTilt
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: 'preserve-3d',
                  }
            }
          >
            <motion.button
              type="button"
              onClick={() => setManualFlipped((f) => !f)}
              onMouseMove={handleAvatarMouseMove}
              onMouseLeave={handleAvatarMouseLeave}
              aria-label={t.hero.portraitAria}
              style={
                prefersReducedMotion
                  ? { rotateY: manualFlipped ? 180 : 0 }
                  : {
                      rotateY: avatarRotateY,
                    }
              }
              className="preserve-3d relative block w-[320px] xl:w-[360px] aspect-[0.877] cursor-pointer rounded-2xl shadow-[0_28px_64px_-24px_rgba(0,0,0,0.85)] transition-shadow duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_36px_80px_-20px_rgba(158,27,30,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
            >
              {/* Frente */}
              <div
                style={{ transform: 'rotateY(0deg) translateZ(1px)' }}
                className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-[#252525] bg-[#121212] transition-colors duration-500 group-hover/portrait:border-[#383838]"
              >
                <SafeImage
                  src={HERO_MEDIA.frontAvatar}
                  alt={t.hero.portraitFrontAlt}
                  fallbackTitle={t.hero.portraitFallback}
                  disableEntrance
                  priority
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Verso */}
              <div
                style={{ transform: 'rotateY(180deg) translateZ(1px)' }}
                className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-[#252525] bg-[#121212] transition-colors duration-500 group-hover/portrait:border-[#5b2224]"
              >
                <SafeImage
                  src={HERO_MEDIA.backAvatar}
                  alt={t.hero.portraitBackAlt}
                  fallbackTitle={t.hero.portraitFallback}
                  disableEntrance
                  priority
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </motion.button>
          </motion.div>

          <p className="pointer-events-none mt-3 text-center text-[11px] font-medium tracking-[0.06em] text-[#8e8e8e] opacity-0 translate-y-1 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/portrait:opacity-100 group-hover/portrait:translate-y-0">
            {t.hero.portraitDesktopHint}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export function HeroBioSection({ onExploreProjects }: HeroBioSectionProps) {
  const { lang, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const prevLangRef = useRef(lang);
  const lockStaticHeadlineRef = useRef(false);
  if (prevLangRef.current !== lang) {
    prevLangRef.current = lang;
    lockStaticHeadlineRef.current = true;
  }
  const headlineWords = t.hero.headline.split(' ');
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const [selectedDiagIdx, setSelectedDiagIdx] = useState<number | null>(0);
  const { ref: exploreBtnRef } = useMobileScrollActive<HTMLButtonElement>({
    mode: 'pulse',
    delayMs: 320,
    pulseMs: 1100,
  });
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const deskMq = window.matchMedia('(min-width: 1024px)');
    const updateHover = () => setCanHoverTilt(hoverMq.matches);
    const updateDesk = () => setIsDesktop(deskMq.matches);
    updateHover();
    updateDesk();
    hoverMq.addEventListener('change', updateHover);
    deskMq.addEventListener('change', updateDesk);
    return () => {
      hoverMq.removeEventListener('change', updateHover);
      deskMq.removeEventListener('change', updateDesk);
    };
  }, []);

  const splitSentences = (text: string): string[] =>
    text
      .split(/(?<=[.?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

  const leadPrimarySentences = splitSentences(t.hero.leadPrimary);
  const heroContextLine = leadPrimarySentences[0] ?? t.hero.leadPrimary;
  const heroSymptoms = leadPrimarySentences.slice(1);

  const leadSecondarySentences = splitSentences(t.hero.leadSecondary);
  const heroPivotLine =
    leadSecondarySentences.length >= 2
      ? `${leadSecondarySentences[0]} ${leadSecondarySentences[1]}`
      : t.hero.leadSecondary;
  const heroActionLine =
    leadSecondarySentences.length > 2 ? leadSecondarySentences.slice(2).join(' ') : '';

  const diagnosisIntroSentences = splitSentences(t.diagnosis.intro);
  const diagnosisTemptationSentences = splitSentences(t.diagnosis.temptation);
  const temptationLead = diagnosisTemptationSentences[0] ?? t.diagnosis.temptation;
  const temptationQuestion =
    diagnosisTemptationSentences.length > 1
      ? diagnosisTemptationSentences.slice(1).join(' ')
      : '';

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Camada Sticky 3D do Retrato montada somente no desktop */}
      {isDesktop && (
        <DesktopStickyPortrait containerRef={containerRef} canHoverTilt={canHoverTilt} />
      )}

      {/* SEÇÃO 1: HERO */}
      <section
        id="hero-section"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1180px] flex-col justify-between px-6 pt-24 pb-8 md:pt-28 md:pb-10 lg:min-h-screen"
      >
        <div className="my-auto grid w-full grid-cols-1 items-center gap-8 py-3 md:gap-10 md:py-5 lg:grid-cols-12">
          {/* Coluna Esquerda: Hierarquia clara em camadas (Kicker -> H1 -> Contexto escaneável -> Tese -> CTA) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4 md:gap-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="flex items-center"
            >
              <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                {t.hero.kicker}
              </span>
            </motion.div>

            <h1 className="type-hero-h1 max-w-[610px] text-[#f2f2f2]">
              {headlineWords.map((word, idx) => (
                <Fragment key={idx}>
                  {idx > 0 && ' '}
                  <span
                    className={`hero-title-word${lockStaticHeadlineRef.current ? '' : ' hero-title-word--animate'}`}
                    style={{ '--word-index': idx } as CSSProperties}
                  >
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EDITORIAL_EASE }}
              className="flex max-w-[550px] flex-col gap-3.5 tracking-[-0.015em]"
            >
              <div className="flex flex-col gap-2">
                <p className="text-[16px] md:text-[17.5px] leading-[1.52] text-[#b0b0b0] max-md:text-[#bcbcbc]">
                  {heroContextLine}
                </p>
                {heroSymptoms.length > 0 && (
                  <div className="flex flex-col gap-1.5 max-md:border-l max-md:border-[#9e1b1e]/45 max-md:pl-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 sm:gap-y-1 text-[14.5px] md:text-[15.5px] font-medium leading-[1.42] text-[#e0e0e0]">
                    {heroSymptoms.map((symptom, idx) => (
                      <Fragment key={symptom}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="hidden sm:inline text-[#9e1b1e]">
                            ·
                          </span>
                        )}
                        <motion.span
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0.3, y: 5 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: 0.14 + idx * 0.08,
                            ease: EDITORIAL_EASE,
                          }}
                          className="max-md:text-[#ececec]"
                        >
                          {symptom}
                        </motion.span>
                      </Fragment>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="text-[16px] md:text-[17.5px] font-medium leading-[1.48] text-[#ededed]">
                  {heroPivotLine}
                </p>
                {heroActionLine && (
                  <p className="text-[15px] md:text-[16px] leading-[1.58] text-[#a4a4a4] max-md:text-[#b4b4b4]">
                    {heroActionLine}
                  </p>
                )}
              </div>

              <p className="border-t border-[#242424] pt-3 text-[15.5px] md:text-[16.5px] font-medium leading-[1.52] text-[#f2f2f2] max-md:w-full max-md:rounded-xl max-md:border max-md:border-[#361d1e] max-md:bg-[#130d0d] max-md:px-4 max-md:py-3.5 max-md:pt-3.5">
                {t.hero.leadThesis}
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EDITORIAL_EASE }}
              className="flex flex-col items-start gap-2.5 pt-1"
            >
              <div className="flex flex-wrap items-center gap-3.5 md:gap-4">
                <ArrowButton label={t.hero.ctaPrimary} href={WHATSAPP_CONTACT_URL} variant="primary" />
                <button
                  ref={exploreBtnRef}
                  type="button"
                  onClick={onExploreProjects}
                  className="btn-interactive group inline-flex items-center justify-center rounded-full border border-[#2a2a2a] bg-transparent px-6 py-3.5 text-[15px] font-medium tracking-[-0.02em] text-[#f2f2f2] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RollingText text={t.hero.ctaSecondary} />
                </button>
              </div>
              <p className="text-[13px] font-medium tracking-[0.01em] text-[#969696]">
                {t.hero.ctaNote}
              </p>
            </motion.div>

            {/* Retrato Mobile / Tablet único com giro 3D no scroll e toque */}
            <div className="relative mt-4 self-center lg:hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-80 md:hidden"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(158, 27, 30, 0.16) 0%, rgba(8, 8, 8, 0) 70%)',
                }}
              />
              <MobileFlipPortrait />
            </div>
          </div>

          {/* Espaçador Direito ocupado visualmente pelo Retrato Sticky no Desktop */}
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>

        {/* Faixa inferior discreta de posicionamento */}
        <div>
          <HairlineRule delay={0.16} />
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-between gap-3 pt-4 text-[13px] font-medium tracking-[0.02em] text-[#8e8e8e]"
          >
            <span className="text-[#a1a1a1]">{t.hero.bottomKeywords}</span>
            <div className="flex items-center gap-4 tabular-nums">
              <span>{t.hero.bottomPartners}</span>
              <span aria-hidden="true" className="text-[#404040]">
                ·
              </span>
              <span>{t.hero.bottomYear}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 2: DIAGNÓSTICO / ANTES DA TECNOLOGIA */}
      <section
        id="bio-section"
        className="relative z-10 w-full max-md:border-t max-md:border-[#1a1a1a] max-md:bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(158,27,30,0.085)_0%,rgba(8,8,8,0)_100%)] md:border-t md:border-[#1a1a1a]/90 md:bg-[radial-gradient(ellipse_55%_55%_at_76%_24%,rgba(158,27,30,0.09)_0%,rgba(8,8,8,0)_74%)]"
      >
        <div className="mx-auto flex w-full max-w-[1180px] items-center px-6 py-16 md:py-24 lg:min-h-screen">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Espaçador Esquerdo ocupado visualmente pelo Retrato Sticky no Desktop */}
            <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

            {/* Coluna Direita: Leitura por camadas com escaneabilidade dos sinais de gargalo */}
            <div className="lg:col-span-6 flex flex-col items-start gap-5 md:gap-6 max-w-[560px]">
              <Reveal className="flex flex-col gap-3">
                <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
                  {t.diagnosis.kicker}
                </span>
                <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#f2f2f2] text-balance">
                  {t.diagnosis.headline}
                </h2>
              </Reveal>

              <div className="flex w-full flex-col gap-4">
                <ul className="flex flex-col divide-y divide-[#1a1a1a] border-y border-[#1a1a1a] text-[15px] md:text-[16px] leading-[1.5] tracking-[-0.012em]">
                  {diagnosisIntroSentences.map((sentence, idx) => {
                    const isLast = idx === diagnosisIntroSentences.length - 1;
                    return (
                      <Reveal
                        key={sentence}
                        delay={idx * 0.045}
                        blur={2.4}
                        y={10}
                        className="py-2.5 md:py-2"
                      >
                        <li
                          className={`flex items-baseline gap-2.5 ${
                            isLast ? 'font-medium text-[#f2f2f2]' : 'text-[#b8b8b8] md:text-[#b0b0b0]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="md:hidden shrink-0 text-[11px] font-semibold tabular-nums text-[#9e1b1e]"
                          >
                            0{idx + 1}
                          </span>
                          <span>{sentence}</span>
                        </li>
                      </Reveal>
                    );
                  })}
                </ul>

                <Reveal delay={0.08} blur={2.4} className="flex flex-col gap-2 text-[15px] md:text-[16px] leading-[1.55] tracking-[-0.015em]">
                  <p className="text-[#b0b0b0] md:text-[#a4a4a4]">{temptationLead}</p>
                  {temptationQuestion && (
                    <p className="font-medium text-[#f2f2f2]">{temptationQuestion}</p>
                  )}
                </Reveal>
              </div>

              {/* Chunking visual dos 3 contrastes centrais com revelação progressiva no scroll e toque no mobile */}
              <div className="w-full flex flex-col max-md:gap-2.5 md:gap-1.5">
                {t.diagnosis.rows.map((row, rowIdx) => (
                  <MobileDiagnosticRow
                    key={row.indexLabel}
                    indexLabel={row.indexLabel}
                    title={row.title}
                    description={row.description}
                    delay={0.06 + rowIdx * 0.06}
                    delayMs={40 + rowIdx * 80}
                    isSelected={selectedDiagIdx === rowIdx}
                    onMobileSelect={() =>
                      setSelectedDiagIdx((prev) => (prev === rowIdx ? null : rowIdx))
                    }
                  />
                ))}
              </div>

              <Reveal delay={0.14} className="w-full">
                <p className="text-[15.5px] md:text-[16.5px] leading-[1.55] tracking-[-0.015em] text-[#e0e0e0] rounded-xl border border-[#242424] bg-[#121212]/80 p-4 md:p-5 md:transition-colors md:duration-500 md:hover:border-[#3c2324] md:hover:bg-[#151212]">
                  {t.diagnosis.closing}
                </p>
              </Reveal>

              <Reveal delay={0.16} className="pt-1">
                <ArrowButton label={t.diagnosis.cta} href={WHATSAPP_CONTACT_URL} variant="primary" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
