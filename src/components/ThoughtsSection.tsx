import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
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
  const { ref } = useMobileScrollActive<HTMLAnchorElement>({
    mode: 'once',
    delayMs: index * 85,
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
      className="card-interactive group relative flex min-h-[360px] md:min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-[#252525] bg-[#121212] p-6 text-left transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#e2dfd7] hover:bg-[#f1efe9] hover:shadow-[0_26px_54px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f2f2]"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={article.image}
          alt={article.title}
          fallbackTitle={article.title}
          entranceDelay={index * 0.06}
          className="card-media-img h-full w-full object-cover opacity-90 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <div className="card-scrim-dark absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/76 to-[#080808]/25 opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0" />
        <div className="card-scrim-light absolute inset-0 bg-gradient-to-t from-[#f1efe9] via-[#f1efe9]/92 to-[#f1efe9]/25 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100" />
      </div>

      <span
        aria-hidden="true"
        className="card-corner-badge absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-[#f1efe9] opacity-0 translate-y-2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0"
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
      </span>

      <div className="card-hover-content card-hover-content-lift relative z-10 flex min-w-0 flex-col gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
        <div className="card-ink-muted text-[13px] font-medium text-[#b0b0b0] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#52524e]">
          <span>{article.tag}</span>
        </div>

        <h3 className="card-ink-title text-[21px] md:text-[23px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#f2f2f2] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#111111]">
          {article.title}
        </h3>

        <p className="card-ink-body text-[15px] leading-[1.54] tracking-[-0.012em] text-[#dcdcdc] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#2a2a28]">
          {article.excerpt}
        </p>
      </div>
    </a>
  );
}

export function ThoughtsSection({ onSelectArticle, onViewAllArticles }: ThoughtsSectionProps) {
  const { t } = useLanguage();
  const featuredItems = t.thoughts.articles.filter((a) => a.featuredOnHome).slice(0, 2);
  const prefersReducedMotion = useReducedMotion();
  const [activeArticleIdx, setActiveArticleIdx] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const articleCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const { ref: synthesisCardRef } = useMobileScrollActive<HTMLDivElement>({
    mode: 'once',
    delayMs: 140,
  });

  const handleTrackScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;

    articleCardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth * 0.5;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeArticleIdx) {
      setActiveArticleIdx(closestIdx);
    }
  };

  const scrollToArticle = (idx: number) => {
    setActiveArticleIdx(idx);
    const track = mobileTrackRef.current;
    const targetCard = articleCardRefs.current[idx];
    if (!track || !targetCard) return;
    const left = targetCard.offsetLeft - (track.clientWidth - targetCard.offsetWidth) * 0.5;
    track.scrollTo({
      left: Math.max(0, left),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="relative w-full max-md:border-y max-md:border-[#1c1c1c] max-md:bg-[#0c0b0b] md:border-y md:border-[#1c1c1c] md:bg-[#0c0b0b] md:bg-[radial-gradient(ellipse_55%_48%_at_80%_20%,rgba(158,27,30,0.075)_0%,rgba(12,11,11,0)_74%)]">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24">
        <div className="mb-10 md:mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
              {t.thoughts.kicker}
            </span>
            <h2 className="type-section-h2 text-[#f2f2f2]">{t.thoughts.title}</h2>
          </Reveal>

          <div className="lg:col-span-7 flex max-w-[60ch] flex-col gap-3 tracking-[-0.015em]">
            <Reveal delay={0.05}>
              <p className="text-[17.5px] md:text-[19.5px] font-medium leading-[1.45] text-[#f2f2f2]">
                {t.thoughts.leadPrimary}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[15.5px] md:text-[17px] leading-[1.58] text-[#b0b0b0]">
                {t.thoughts.leadSecondary}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          <div
            ref={mobileTrackRef}
            onScroll={handleTrackScroll}
            className="no-scrollbar max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:-mx-6 max-md:px-6 max-md:pb-1 md:contents"
          >
            {featuredItems.map((article, idx) => (
              <div
                key={article.slug}
                ref={(el) => {
                  articleCardRefs.current[idx] = el;
                }}
                className="max-md:w-[84vw] max-md:max-w-[350px] max-md:shrink-0 max-md:snap-center min-w-0"
              >
                <Reveal delay={idx * 0.06} className="min-w-0">
                  <ArticleCard article={article} onSelect={onSelectArticle} index={idx} />
                </Reveal>
              </div>
            ))}
          </div>

          <div className="-mt-1 flex items-center justify-between md:hidden">
            <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#8e8e8e]">
              0{activeArticleIdx + 1} / 0{featuredItems.length}
            </span>
            <div className="flex items-center gap-1.5">
              {featuredItems.map((article, idx) => (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => scrollToArticle(idx)}
                  aria-label={article.title}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeArticleIdx ? 'w-6 bg-[#9e1b1e]' : 'w-1.5 bg-[#2e2e2e]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Card de síntese: grafite em repouso -> off-white quente #F1EFE9 no hover */}
          <Reveal delay={0.12} className="min-w-0 md:col-span-2 lg:col-span-1">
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
