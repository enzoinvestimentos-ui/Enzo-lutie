import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { type PracticeHighlightItem } from '../data/portfolioData';
import { ArrowButton } from './ArrowButton';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';
import { useMobileScrollActive } from '../hooks/useMobileScrollActive';
import { handleSpotlightLeave, handleSpotlightMove } from '../utils/cursorSpotlight';
import { useLanguage } from '../i18n/LanguageContext';

interface ThoughtsSectionProps {
  onSelectArticle: (slug: string) => void;
  onViewAllArticles: () => void;
}

export function ArticleCard({
  article,
  onSelect,
  index = 0,
}: {
  article: PracticeHighlightItem;
  onSelect: (slug: string) => void;
  index?: number;
}) {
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
      href={`/blog/${article.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(article.slug);
      }}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className="card-interactive group relative flex min-h-[250px] md:min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-[#252525] bg-[#121212] p-5 md:p-6 text-left transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:border-[#e2dfd7] md:hover:bg-[#f1efe9] md:hover:shadow-[0_26px_54px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f2f2]"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={article.image}
          alt={article.title}
          fallbackTitle={article.title}
          entranceDelay={index * 0.06}
          className="card-media-img h-full w-full object-cover opacity-90 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.03]"
        />
        <div className="card-scrim-dark absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/78 to-[#080808]/30 opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-0" />
        <div className="card-scrim-light hidden md:block absolute inset-0 bg-gradient-to-t from-[#f1efe9] via-[#f1efe9]/92 to-[#f1efe9]/25 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-100" />
      </div>

      <span
        aria-hidden="true"
        className="card-corner-badge hidden md:inline-flex absolute top-5 right-5 z-10 h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-[#f1efe9] opacity-0 translate-y-2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-100 md:group-hover:translate-y-0"
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
      </span>

      <div className="card-hover-content card-hover-content-lift relative z-10 flex min-w-0 flex-col gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:-translate-y-0.5">
        <div className="card-ink-muted text-[12.5px] md:text-[13px] font-medium text-[#b8b8b8] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#52524e]">
          <span>{article.tag}</span>
        </div>

        <h3 className="card-ink-title text-[19.5px] md:text-[23px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#111111]">
          {article.title}
        </h3>

        <p className="card-ink-body text-[14.5px] md:text-[15px] leading-[1.52] tracking-[-0.012em] text-[#dcdcdc] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-[#2a2a28]">
          {article.excerpt}
        </p>
      </div>
    </a>
  );
}

export function ThoughtsSection({ onSelectArticle, onViewAllArticles }: ThoughtsSectionProps) {
  const { t } = useLanguage();
  const featuredItems = t.thoughts.articles.filter((a) => a.featuredOnHome).slice(0, 2);
  const { ref: synthesisCardRef } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: 140,
    disabled: true,
  });

  return (
    <section className="relative w-full max-md:border-y max-md:border-[#1c1c1c] max-md:bg-[#0c0b0b] md:border-y md:border-[#1c1c1c] md:bg-[#0c0b0b] md:bg-[radial-gradient(ellipse_55%_48%_at_80%_20%,rgba(158,27,30,0.075)_0%,rgba(12,11,11,0)_74%)]">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24">
        <div className="mb-8 md:mb-12 grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal blur={2.4} className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.thoughts.kicker}
            </span>
            <h2 className="type-section-h2 text-[#f2f2f2]">{t.thoughts.title}</h2>
          </Reveal>

          <div className="lg:col-span-7 flex max-w-[60ch] flex-col gap-2.5 md:gap-3 tracking-[-0.015em]">
            <Reveal delay={0.05} blur={2.4}>
              <p className="text-[17px] md:text-[19.5px] font-medium leading-[1.45] text-[#f2f2f2]">
                {t.thoughts.leadPrimary}
              </p>
            </Reveal>
            <Reveal delay={0.1} blur={2.4}>
              <p className="text-[15px] md:text-[17px] leading-[1.56] text-[#b0b0b0]">
                {t.thoughts.leadSecondary}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {/* Mobile: stack vertical fotográfico limpo sem bloqueio horizontal; Desktop: 2 colunas dentro do grid */}
          <div className="flex flex-col gap-4 md:contents">
            {featuredItems.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06} blur={2.4} className="min-w-0">
                <ArticleCard article={article} onSelect={onSelectArticle} index={idx} />
              </Reveal>
            ))}
          </div>

          {/* Mobile: Síntese tipográfica aberta sem card pesado */}
          <Reveal
            delay={0.1}
            blur={2.4}
            className="md:hidden flex flex-col gap-3.5 border-t border-[#222222] pt-6"
          >
            <span className="text-[12.5px] font-medium tracking-[0.02em] text-[#9e1b1e]">
              {t.thoughts.synthesisTag}
            </span>
            <h3 className="text-[21px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#f2f2f2]">
              {t.thoughts.synthesisTitle}
            </h3>
            <p className="text-[15px] leading-[1.55] tracking-[-0.014em] text-[#b0b0b0]">
              {t.thoughts.synthesisBody}
            </p>
            <div className="pt-1">
              <ArrowButton
                label={t.thoughts.synthesisCta}
                onClick={onViewAllArticles}
                variant="primary"
              />
            </div>
          </Reveal>

          {/* Desktop: Card de síntese grafite -> off-white quente #F1EFE9 no hover */}
          <Reveal delay={0.12} className="hidden md:block min-w-0 md:col-span-2 lg:col-span-1">
            <div
              ref={synthesisCardRef}
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="card-interactive group/card flex h-full min-h-[300px] min-w-0 md:min-h-[460px] flex-col justify-between gap-6 rounded-2xl border border-[#252525] bg-[#151515] p-6 text-[#f2f2f2] transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#e2dfd7] hover:bg-[#f1efe9] hover:shadow-[0_26px_54px_-24px_rgba(0,0,0,0.85)]"
            >
              <div className="card-hover-content relative z-10 flex min-w-0 flex-1 flex-col justify-between gap-6">
                <div className="card-ink-muted text-[13px] font-medium text-[#949494] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:text-[#52524e]">
                  <span>{t.thoughts.synthesisTag}</span>
                </div>

                <div className="my-auto flex flex-col gap-3.5">
                  <h3 className="card-ink-title text-[21px] md:text-[23px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:text-[#111111]">
                    {t.thoughts.synthesisTitle}
                  </h3>
                  <p className="card-ink-caps text-[15px] leading-[1.56] tracking-[-0.014em] text-[#b0b0b0] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:text-[#3a3a38]">
                    {t.thoughts.synthesisBody}
                  </p>
                </div>
              </div>

              <div className="relative z-10">
                <ArrowButton
                  label={t.thoughts.synthesisCta}
                  onClick={onViewAllArticles}
                  variant="primary"
                  adaptToCardHover
                  scrollDelayMs={380}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
