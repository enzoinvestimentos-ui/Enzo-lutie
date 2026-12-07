import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

function ServiceCard({ service, idx }: { service: ServiceItem; idx: number }) {
  const { ref } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: idx * 80,
  });

  return (
    <div
      ref={ref}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className="card-interactive group min-w-0 rounded-2xl border border-[#252525] bg-[#121212] px-5 py-6 transition-[background-color,border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#e2dfd7] hover:bg-[#f1efe9] sm:px-6 md:py-7 lg:px-9 lg:py-8"
    >
      <div className="card-hover-content relative z-10 flex min-w-0 flex-col gap-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="card-service-body flex min-w-0 max-w-[600px] flex-col gap-2 lg:col-span-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="card-ink-muted shrink-0 text-[13px] font-medium tabular-nums text-[#949494] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#9e1b1e]">
              0{idx + 1}
            </span>
            <h3 className="card-ink-title type-card-h3 min-w-0 break-words text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#111111]">
              {service.title}
            </h3>
          </div>
          <p className="card-ink-body text-[15px] md:text-[16px] leading-[1.58] tracking-[-0.014em] text-[#b0b0b0] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#2a2a28]">
            {service.description}
          </p>
        </div>

        <div className="flex w-full min-w-0 items-center justify-between gap-4 border-t border-[#222222] pt-3.5 lg:col-span-5 lg:border-t-0 lg:pt-0">
          <div className="card-ink-caps flex w-full min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] md:text-[14.5px] font-medium tracking-[-0.012em] text-[#949494] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#3a3a38]">
            {service.capabilities.map((cap, index) => (
              <span key={cap} className="inline-flex max-w-full items-center gap-2.5">
                <span className="min-w-0 break-words">{cap}</span>
                {index < service.capabilities.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="card-cap-dot inline-block h-1 w-1 shrink-0 rounded-full bg-[#f2f2f2]/35 transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:bg-[#111111]"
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

        <div className="flex flex-col gap-4">
          {t.services.items.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.05}>
              <ServiceCard service={service} idx={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

