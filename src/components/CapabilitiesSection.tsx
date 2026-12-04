import { FACULTY_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

/**
 * Capability domains grouped cleanly without arbitrary percentage meters.
 */
export function CapabilitiesSection() {
  const { capabilitiesIntro, capabilities } = FACULTY_PROFILE;

  return (
    <section id="skills" className="border-b border-rule bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Capabilities & Focus"
          title="Core academic & engineering domains."
          description={capabilitiesIntro}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {capabilities.map((group, idx) => (
            <Reveal key={group.index} delayMs={idx * 60}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-rule bg-canvas p-6 sm:p-7">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs text-terracotta">{group.index}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{group.summary}</p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-rule pt-5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-rule bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
