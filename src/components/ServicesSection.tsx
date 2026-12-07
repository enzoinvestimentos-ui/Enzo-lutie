import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

function ServiceCard({
  service,
  idx,
  isMobileViewport,
  isMobileFocused,
  onMobileFocus,
}: {
  service: ServiceItem;
  idx: number;
  isMobileViewport: boolean;
  isMobileFocused: boolean;
  onMobileFocus: () => void;
}) {
  const { ref } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: idx * 80,
    disabled: isMobileViewport,
  });

  return (
    <div
      ref={ref}
      onClick={() => {
        if (isMobileViewport) onMobileFocus();
      }}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      role={isMobileViewport ? 'button' : undefined}
      tabIndex={isMobileViewport ? 0 : undefined}
      aria-expanded={isMobileViewport ? isMobileFocused : undefined}
      onKeyDown={
        isMobileViewport
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onMobileFocus();
              }
            }
          : undefined
      }
      className={`card-interactive group min-w-0 rounded-2xl border px-5 py-5 transition-[background-color,border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 md:py-7 lg:px-9 lg:py-8 md:border-[#252525] md:bg-[#121212] md:hover:-translate-y-0.5 md:hover:border-[#e2dfd7] md:hover:bg-[#f1efe9] ${
        isMobileFocused
          ? 'max-md:-translate-y-0.5 max-md:border-[#e2dfd7] max-md:bg-[#f1efe9] max-md:py-6 max-md:shadow-[0_24px_48px_-22px_rgba(0,0,0,0.85)]'
          : 'max-md:border-[#242424] max-md:bg-[#121212] max-md:cursor-pointer'
      }`}
    >
      <div className="card-hover-content relative z-10 flex min-w-0 flex-col gap-4 md:gap-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div
          className={`card-service-body flex min-w-0 max-w-[600px] flex-col gap-2 lg:col-span-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-1 ${
            isMobileFocused ? 'max-md:translate-x-0.5' : ''
          }`}
        >
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-3">
              <span
                className={`card-ink-muted shrink-0 text-[13px] font-semibold tabular-nums transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#949494] md:group-hover:text-[#9e1b1e] ${
                  isMobileFocused ? 'max-md:text-[#9e1b1e]' : 'max-md:text-[#9e1b1e]'
                }`}
              >
                0{idx + 1}
              </span>
              <h3
                className={`card-ink-title type-card-h3 min-w-0 break-words transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#f2f2f2] md:group-hover:text-[#111111] ${
                  isMobileFocused ? 'max-md:text-[#111111]' : 'max-md:text-[#f2f2f2]'
                }`}
              >
                {service.title}
              </h3>
            </div>

            <span
              aria-hidden="true"
              className={`md:hidden inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                isMobileFocused
                  ? 'rotate-180 border-[#d5d1c7] bg-[#111111] text-[#f1efe9]'
                  : 'border-[#2b2b2b] bg-[#181818] text-[#9a9a9a]'
              }`}
            >
              <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </div>

          <p
            className={`card-ink-body text-[15px] md:text-[16px] leading-[1.58] tracking-[-0.014em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#b0b0b0] md:group-hover:text-[#2a2a28] ${
              isMobileFocused ? 'max-md:text-[#222220]' : 'max-md:text-[#b0b0b0]'
            }`}
          >
            {service.description}
          </p>
        </div>

        <div
          className={`card-divider flex w-full min-w-0 items-center justify-between gap-4 border-t pt-3.5 lg:col-span-5 lg:border-t-0 lg:pt-0 transition-all duration-300 md:border-[#222222] md:group-hover:border-[#d5d1c7] ${
            isMobileFocused
              ? 'max-md:border-[#d5d1c7]'
              : 'max-md:hidden'
          }`}
        >
          <div
            className={`card-ink-caps flex w-full min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] md:text-[14.5px] font-medium tracking-[-0.012em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-[#949494] md:group-hover:text-[#3a3a38] ${
              isMobileFocused ? 'max-md:text-[#363634]' : 'max-md:text-[#949494]'
            }`}
          >
            {service.capabilities.map((cap, index) => (
              <span key={cap} className="inline-flex max-w-full items-center gap-2.5">
                <span className="min-w-0 break-words">{cap}</span>
                {index < service.capabilities.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`card-cap-dot inline-block h-1 w-1 shrink-0 rounded-full transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:bg-[#f2f2f2]/35 md:group-hover:scale-125 md:group-hover:bg-[#111111] ${
                      isMobileFocused ? 'max-md:bg-[#9e1b1e]' : 'max-md:bg-[#f2f2f2]/35'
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
  );
}

export function ServicesSection() {
  const { t } = useLanguage();
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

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
        <div className="mb-10 md:mb-12 flex max-w-[680px] flex-col gap-3.5">
          <Reveal>
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.services.kicker}
            </span>
          </Reveal>
          <Reveal delay={0.04}>
            <h2 className="type-section-h2 text-[#f2f2f2]">{t.services.title}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[56ch] text-[16.5px] md:text-[18.5px] leading-[1.54] tracking-[-0.015em] text-[#b0b0b0]">
              {t.services.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-3.5 md:gap-4">
          {t.services.items.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.05}>
              <ServiceCard
                service={service}
                idx={idx}
                isMobileViewport={isMobileViewport}
                isMobileFocused={activeMobileIdx === idx}
                onMobileFocus={() => setActiveMobileIdx(idx)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

