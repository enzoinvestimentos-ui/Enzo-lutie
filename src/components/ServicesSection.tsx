import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import type { ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

function ServiceCard({
  service,
  idx,
  isMobileViewport,
}: {
  service: ServiceItem;
  idx: number;
  isMobileViewport: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const hasIO = typeof IntersectionObserver !== 'undefined';

  // Cada card observa individualmente sua posição na viewport mobile para abrir automaticamente
  const { ref, isActive } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: 40,
    rootMargin: '-12% 0px -22% 0px',
    threshold: 0.28,
    disabled: !isMobileViewport,
  });

  const isMobileOpened =
    isMobileViewport && (isActive || Boolean(prefersReducedMotion) || !hasIO);

  return (
    <div
      ref={ref}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className={`card-interactive group min-w-0 w-full rounded-2xl border px-5 py-5 transition-[background-color,border-color,transform,box-shadow] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 md:py-7 lg:px-9 lg:py-8 md:border-[#252525] md:bg-[#121212] md:hover:-translate-y-0.5 md:hover:border-[#e2dfd7] md:hover:bg-[#f1efe9] ${
        isMobileOpened
          ? 'max-md:-translate-y-0.5 max-md:border-[#e2dfd7] max-md:bg-[#f1efe9] max-md:py-6 max-md:shadow-[0_22px_48px_-22px_rgba(0,0,0,0.82)]'
          : 'max-md:border-[#242424] max-md:bg-[#121212]'
      }`}
    >
      <div className="card-hover-content relative z-10 flex min-w-0 flex-col gap-0 md:gap-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div
          className={`card-service-body flex min-w-0 max-w-[600px] flex-col gap-2 lg:col-span-7 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-1 ${
            isMobileOpened ? 'max-md:translate-x-0.5' : ''
          }`}
        >
          <div className="flex min-w-0 items-baseline gap-3">
            <span
              className={`card-ink-muted shrink-0 text-[13px] font-semibold tabular-nums transition-colors duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#949494] md:group-hover:text-[#9e1b1e] ${
                isMobileOpened ? 'max-md:text-[#9e1b1e]' : 'max-md:text-[#8e8e8e]'
              }`}
            >
              0{idx + 1}
            </span>
            <h3
              className={`card-ink-title type-card-h3 min-w-0 break-words transition-colors duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#f2f2f2] md:group-hover:text-[#111111] ${
                isMobileOpened ? 'max-md:text-[#111111]' : 'max-md:text-[#f2f2f2]'
              }`}
            >
              {service.title}
            </h3>
          </div>

          <p
            className={`card-ink-body text-[15px] md:text-[16px] leading-[1.58] tracking-[-0.014em] transition-colors duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#b0b0b0] md:group-hover:text-[#2a2a28] ${
              isMobileOpened ? 'max-md:text-[#222220]' : 'max-md:text-[#a4a4a4]'
            }`}
          >
            {service.description}
          </p>
        </div>

        {/* Mobile: expansão suave por CSS grid-rows sem saltos e blur transitório; Desktop: sempre visível */}
        <div
          className={`lg:col-span-5 min-w-0 w-full max-md:grid max-md:transition-[grid-template-rows,opacity,filter,margin] max-md:duration-600 max-md:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileOpened
              ? 'max-md:mt-4 max-md:grid-rows-[1fr] max-md:opacity-100 max-md:blur-none'
              : 'max-md:mt-0 max-md:grid-rows-[0fr] max-md:opacity-0 max-md:blur-[2px]'
          }`}
        >
          <div className="min-h-0 min-w-0 overflow-hidden md:overflow-visible">
            <div
              className={`card-divider flex w-full min-w-0 items-center justify-between gap-4 border-t pt-3.5 lg:border-t-0 lg:pt-0 transition-colors duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-[#222222] md:group-hover:border-[#d5d1c7] ${
                isMobileOpened ? 'max-md:border-[#d5d1c7]' : 'max-md:border-[#242424]'
              }`}
            >
              <div
                className={`card-ink-caps flex w-full min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13.5px] md:text-[14.5px] font-medium tracking-[-0.012em] transition-colors duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#949494] md:group-hover:text-[#3a3a38] ${
                  isMobileOpened ? 'max-md:text-[#30302e]' : 'max-md:text-[#949494]'
                }`}
              >
                {service.capabilities.map((cap, index) => (
                  <span key={cap} className="inline-flex max-w-full items-center gap-2.5">
                    <span className="min-w-0 break-words">{cap}</span>
                    {index < service.capabilities.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`card-cap-dot inline-block h-1 w-1 shrink-0 rounded-full transition-[transform,background-color] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] md:bg-[#f2f2f2]/35 md:group-hover:scale-125 md:group-hover:bg-[#111111] ${
                          isMobileOpened ? 'max-md:bg-[#9e1b1e]' : 'max-md:bg-[#f2f2f2]/35'
                        }`}
                      />
                    )}
                  </span>
                ))}
              </div>

              <span
                aria-hidden="true"
                className="hidden lg:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] text-[#8e8e8e] opacity-40 transition-[opacity,transform,border-color,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#f1efe9]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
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

  return (
    <section
      id="services"
      className="relative w-full md:bg-[radial-gradient(ellipse_52%_48%_at_14%_14%,rgba(158,27,30,0.065)_0%,rgba(8,8,8,0)_74%)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24">
        <div className="mb-8 md:mb-12 flex max-w-[680px] flex-col gap-3">
          <Reveal blur={2.4}>
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.services.kicker}
            </span>
          </Reveal>
          <Reveal delay={0.04} blur={2.8}>
            <h2 className="type-section-h2 text-[#f2f2f2]">{t.services.title}</h2>
          </Reveal>
          <Reveal delay={0.08} blur={2.4}>
            <p className="max-w-[56ch] text-[16px] md:text-[18.5px] leading-[1.54] tracking-[-0.015em] text-[#b0b0b0]">
              {t.services.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-3.5 md:gap-4">
          {t.services.items.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04} blur={2.8}>
              <ServiceCard
                service={service}
                idx={idx}
                isMobileViewport={isMobileViewport}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
