import { ProjectCard } from './ProjectsSection';
import { Reveal, HairlineRule } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface WorkPageProps {
  onSelectProject: (slug: string) => void;
}

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const { t } = useLanguage();

  return (
    <main id="work-hero" className="mx-auto w-full max-w-[1180px] px-6 pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="mb-10 max-w-[680px]">
        <Reveal className="flex flex-col gap-3">
          <span className="text-[13px] font-medium tracking-[0.02em] text-[#9a9a9a]">
            {t.projects.workPage.kicker}
          </span>
          <h1 className="type-display-lg text-[#f2f2f2]">{t.projects.workPage.title}</h1>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-4 max-w-[56ch] text-[17px] md:text-[18px] leading-[1.56] tracking-[-0.015em] text-[#b0b0b0]">
            {t.projects.workPage.subtitle}
          </p>
        </Reveal>
      </div>

      <HairlineRule />
      <div className="grid grid-cols-2 gap-4 py-8 sm:grid-cols-2 lg:grid-cols-5">
        {t.projects.pillars.map((pillar, idx) => (
          <Reveal
            key={idx}
            delay={idx * 0.04}
            className={`flex flex-col gap-1.5 ${idx === 4 ? 'max-sm:col-span-2' : ''}`}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[11px] font-semibold tabular-nums text-[#9e1b1e]">
                0{idx + 1}
              </span>
              <span className="text-[14px] font-semibold text-[#f2f2f2]">{pillar.label}</span>
            </div>
            <span className="text-[13px] leading-[1.5] text-[#9a9a9a]">
              {pillar.description}
            </span>
          </Reveal>
        ))}
      </div>
      <HairlineRule className="mb-10 md:mb-12" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {t.projects.items.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.05} className="h-full">
            <ProjectCard project={project} onSelect={onSelectProject} index={idx} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
