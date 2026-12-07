import { ArticleCard } from './ThoughtsSection';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface BlogPageProps {
  onSelectArticle: (slug: string) => void;
}

export function BlogPage({ onSelectArticle }: BlogPageProps) {
  const { t } = useLanguage();

  return (
    <main id="blog-hero" className="mx-auto w-full max-w-[1180px] px-6 pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="mb-10 md:mb-12 max-w-[680px]">
        <Reveal className="flex flex-col gap-3">
          <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
            {t.thoughts.blogPage.kicker}
          </span>
          <h1 className="type-display-lg text-[#f2f2f2]">{t.thoughts.blogPage.title}</h1>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-4 max-w-[56ch] text-[17px] md:text-[18px] leading-[1.56] tracking-[-0.015em] text-[#b0b0b0]">
            {t.thoughts.blogPage.subtitle}
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.thoughts.articles.map((article, idx) => (
          <Reveal key={article.slug} delay={idx * 0.06}>
            <ArticleCard article={article} onSelect={onSelectArticle} index={idx} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
