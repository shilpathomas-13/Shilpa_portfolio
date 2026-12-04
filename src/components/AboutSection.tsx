import { Compass, GraduationCap, Users } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [GraduationCap, Users, Compass] as const;

/**
 * Editorial biography, student mentorship ethos, and current scholarly interests.
 */
export function AboutSection() {
  const { about } = FACULTY_PROFILE;

  return (
    <section id="about" className="border-b border-rule bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                eyebrow="Teaching Philosophy"
                title="Dedicated to clarity, curiosity, and student support."
              />
              <p className="mt-5 font-serif text-xl italic leading-relaxed text-terracotta">
                “{about.lead}”
              </p>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <Reveal>
              <div className="space-y-4 text-base leading-relaxed text-ink-muted sm:text-[17px]">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="grid gap-4 sm:grid-cols-3">
                {about.mentorshipPillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-rule bg-canvas p-5"
                    >
                      <Icon className="h-5 w-5 text-terracotta" aria-hidden="true" />
                      <h3 className="mt-3 font-serif text-lg font-medium text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="rounded-xl border border-rule bg-stone/65 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-sage">
                  Currently Exploring
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {about.currentlyExploring.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
