import { Briefcase, Building2, GraduationCap } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

/**
 * Chronological faculty service history, industry background, and academic qualifications.
 */
export function ExperienceSection() {
  const { serviceSummary, experience, education } = FACULTY_PROFILE;

  return (
    <section id="experience" className="border-b border-rule bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left sticky column: summary & education */}
          <div className="space-y-8 lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow="Service & Education"
              title="Academic journey and industry roots."
            />

            <Reveal>
              <div className="rounded-2xl border border-rule bg-surface p-6 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta">
                    Teaching Service
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {serviceSummary.teachingTotal}
                  </p>
                </div>
                <div className="border-t border-rule pt-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage">
                    Industry Experience
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {serviceSummary.industryTotal}
                  </p>
                </div>
                <p className="border-t border-rule pt-3.5 text-xs leading-relaxed text-ink-muted">
                  {serviceSummary.appointmentNote}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-subtle">
                  <GraduationCap className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>Academic Qualifications</span>
                </h3>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-rule bg-surface p-5"
                    >
                      <p className="font-serif text-lg font-medium text-ink">{edu.degree}</p>
                      <p className="mt-0.5 text-xs font-medium text-terracotta">{edu.field}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{edu.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: timeline */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-5 border-l border-rule pl-6 sm:pl-8">
              {experience.map((entry, idx) => {
                const isAcademic = entry.type === 'Academic';
                return (
                  <li key={`${entry.organization}-${entry.period}`} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-canvas sm:-left-[39px] ${
                        isAcademic ? 'bg-terracotta' : 'bg-sage'
                      }`}
                    />
                    <Reveal delayMs={idx * 60}>
                      <div className="rounded-2xl border border-rule bg-surface p-5 shadow-subtle sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                              isAcademic
                                ? 'bg-terracotta-soft text-terracotta-dark'
                                : 'bg-sage-soft text-sage'
                            }`}
                          >
                            {isAcademic ? (
                              <Building2 className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Briefcase className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{entry.type}</span>
                          </span>
                          <span className="font-mono text-xs text-ink-subtle">{entry.period}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-ink-muted">
                          {entry.organization}
                        </p>
                        <p className="mt-2 font-mono text-xs text-ink-subtle">
                          Duration: {entry.duration}
                        </p>
                        {entry.notes ? (
                          <p className="mt-2.5 border-t border-rule/80 pt-2.5 text-sm leading-relaxed text-ink-muted">
                            {entry.notes}
                          </p>
                        ) : null}
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
