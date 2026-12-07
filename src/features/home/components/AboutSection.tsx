import { m } from 'motion/react';
import { useState } from 'react';
import { PRISM_SNAPPY_SPRING, TOUCH_CARD_TAP } from '@/shared/animations/presets';
import { CodeIcon, PenToolIcon, SparklesIcon } from '@/shared/components/icons';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';

const ICONS = [PenToolIcon, CodeIcon, SparklesIcon] as const;

export function AboutSection() {
  const { t, locale } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section
      id="about"
      labelledBy="about-title"
      tone="alt"
      className="cv-auto isolate overflow-x-clip"
    >
      <SectionBackdrop variant="about" />

      <div className="relative grid min-w-0 gap-9 sm:gap-11 md:grid-cols-12 md:items-start md:gap-8 lg:gap-12">
        <Reveal
          kind="clipReveal"
          className="min-w-0 md:sticky md:top-24 md:col-span-5 lg:top-28 lg:col-span-6"
        >
          <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
            <span
              aria-hidden="true"
              className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border"
            />
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]"
            />
            <span>{t.nav.about}</span>
          </p>

          <h2
            id="about-title"
            className="text-headline text-fg mt-3.5 flex flex-col gap-1 font-semibold break-words sm:mt-5 sm:gap-2 md:max-lg:text-[2.1rem]"
          >
            {t.about.lines.map((line, i) => (
              <span key={line} className={cn('block', i === 2 && 'text-gradient')}>
                {line}
              </span>
            ))}
          </h2>

          <p className="text-lead text-fg-muted mt-4 max-w-xl sm:mt-6 md:text-[0.975rem] lg:text-[1.125rem]">
            {t.about.intro}
          </p>

          <div className="border-line/80 text-fg-subtle mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4 text-xs font-medium sm:mt-8 sm:pt-5 sm:text-sm">
            <span className="text-fg font-semibold">{t.hero.visualLabels.studio}</span>
            <span aria-hidden="true">·</span>
            <span className="text-accent-text">{t.hero.visualLabels.craft}</span>
          </div>
        </Reveal>

        <ol className="min-w-0 md:col-span-7 lg:col-span-6">
          {t.about.principles.map((principle, i) => {
            const Icon = ICONS[i] ?? SparklesIcon;
            const active = activeIndex === i;

            return (
              <li key={principle.title} className="min-w-0">
                <Reveal delay={i * 80} kind="prismRise" className="min-w-0">
                  <m.div
                    whileTap={TOUCH_CARD_TAP}
                    transition={PRISM_SNAPPY_SPRING}
                    onPointerEnter={() => setActiveIndex(i)}
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      'group border-line relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3.5 overflow-hidden border-t py-5 transition-[border-color,background-color] duration-300 last:border-b sm:gap-x-5 sm:px-4 sm:py-7 md:py-8',
                      active
                        ? 'border-accent/45 bg-fg/[0.03]'
                        : 'hover:border-accent/40 hover:bg-fg/[0.02]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgb(255_90_0/0.82),rgb(255_176_0/0.5),transparent)] transition-opacity duration-300 rtl:bg-[linear-gradient(270deg,rgb(255_90_0/0.82),rgb(255_176_0/0.5),transparent)]',
                        active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                      )}
                    />
                    <span
                      className={cn(
                        'outline-num pt-0.5 text-2xl leading-none font-semibold tabular-nums transition-transform duration-300 min-[390px]:text-3xl sm:text-4xl lg:text-5xl',
                        active && 'scale-105 [-webkit-text-stroke-color:var(--accent)]',
                      )}
                    >
                      {formatNumber(i + 1, locale, 2)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 sm:gap-3.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid size-9 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[border-color,background-color,box-shadow,transform] duration-300 sm:size-10',
                            active
                              ? 'border-accent/60 bg-accent/14 text-accent-text scale-105'
                              : 'border-line-strong/75 bg-surface/80 text-accent-text group-hover:border-accent/60 group-hover:bg-accent/12 group-hover:scale-105',
                          )}
                        >
                          <Icon size={18} />
                        </span>
                        <h3
                          className={cn(
                            'text-heading min-w-0 font-semibold break-words transition-colors duration-200',
                            active
                              ? 'text-accent-text'
                              : 'text-fg group-hover:text-accent-text',
                          )}
                        >
                          {principle.title}
                        </h3>
                      </div>
                      <p className="text-fg-muted mt-2.5 text-sm leading-[1.82] sm:mt-3 sm:text-[0.95rem]">
                        {principle.description}
                      </p>
                    </div>
                  </m.div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
