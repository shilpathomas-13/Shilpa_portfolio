import { useState } from 'react';
import { ArrowUpRight, FileText, Layers } from 'lucide-react';
import { FACULTY_PROFILE, type WorkItem } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type FilterOption = 'All' | WorkItem['category'];

/**
 * Selected research and editable project template cards with Problem / Approach / Contribution / Outcome structure.
 */
export function WorkSection() {
  const [filter, setFilter] = useState<FilterOption>('All');
  const { workIntro, workItems } = FACULTY_PROFILE;

  const filterOptions: FilterOption[] = [
    'All',
    ...Array.from(new Set(workItems.map((item) => item.category))),
  ];

  const visibleItems =
    filter === 'All' ? workItems : workItems.filter((item) => item.category === filter);

  return (
    <section id="work" className="border-b border-rule bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Selected Work & Publications"
            title="Research, systems inquiry, and project showcase."
            description={workIntro}
          />

          <div
            role="tablist"
            aria-label="Filter research and projects"
            className="inline-flex flex-wrap gap-2 self-start rounded-full border border-rule bg-surface p-1.5"
          >
            {filterOptions.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-terracotta text-surface'
                      : 'text-ink-muted hover:bg-stone hover:text-ink'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {visibleItems.map((item, idx) => {
            const isFeatured = idx === 0 && !item.isPlaceholder;
            return (
              <Reveal
                key={item.id}
                delayMs={idx * 60}
                className={isFeatured ? 'lg:col-span-12' : 'lg:col-span-6'}
              >
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all sm:p-8 ${
                    item.isPlaceholder
                      ? 'border-dashed border-ink-subtle/45 bg-surface/65'
                      : 'border-rule bg-surface shadow-subtle hover:border-terracotta/40 hover:shadow-editorial'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
                          item.isPlaceholder
                            ? 'bg-stone text-ink-muted'
                            : 'bg-terracotta-soft text-terracotta-dark'
                        }`}
                      >
                        {item.isPlaceholder ? (
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{item.category}</span>
                      </span>

                      <span className="font-mono text-xs text-ink-subtle">{item.yearOrVenue}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink sm:text-[1.65rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sage">{item.subtitle}</p>

                    {item.image ? (
                      <div className="mt-5 overflow-hidden rounded-xl border border-rule bg-stone/40">
                        <img
                          src={item.image.src}
                          alt={item.image.alt}
                          className="h-52 w-full object-cover"
                        />
                      </div>
                    ) : null}

                    <dl className="mt-6 grid gap-4 border-t border-rule pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                          Problem
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                          {item.problem}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                          Approach
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                          {item.approach}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                          Contribution
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                          {item.contribution}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                          Outcome
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                          {item.outcome}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule/75 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-rule bg-canvas px-2.5 py-1 text-xs font-medium text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {item.link?.url ? (
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
                      >
                        <span>{item.link.label}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : item.isPlaceholder ? (
                      <span className="font-mono text-[11px] text-ink-subtle">
                        Replace in src/data/profile.ts
                      </span>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
