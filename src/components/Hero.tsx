import { ArrowDownRight, BookOpen, Mail, MapPin } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/profile';

/**
 * First-screen editorial hero: clear positioning, human portrait, and dual CTAs.
 */
export function Hero() {
  const { hero, portrait, name, department, location, email, highlights } = FACULTY_PROFILE;

  return (
    <section id="top" className="relative overflow-hidden border-b border-rule bg-canvas pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial column */}
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-rule bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted shadow-subtle">
              <span className="h-2 w-2 rounded-full bg-sage" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
            </div>

            <div className="space-y-5">
              <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
                {hero.headline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {hero.positioning}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-surface shadow-subtle transition-all hover:bg-terracotta-dark"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{hero.primaryCta}</span>
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-terracotta/50 hover:text-terracotta"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-ink-subtle">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{location}</span>
              </span>
              <span aria-hidden="true" className="hidden text-rule sm:inline">
                |
              </span>
              <span>{department}</span>
            </div>
          </div>

          {/* Right portrait monograph card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-2xl border border-rule bg-surface p-4 shadow-editorial sm:p-5">
              <div className="relative overflow-hidden rounded-xl border border-rule/80 bg-gradient-to-b from-stone/70 via-stone/35 to-canvas">
                <img
                  src={portrait.src}
                  alt={portrait.alt}
                  width={540}
                  height={620}
                  className="aspect-[5/6] w-full object-cover object-top mix-blend-multiply"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-3 border-t border-rule pt-4">
                <div>
                  <p className="font-serif text-lg font-medium text-ink">{name}</p>
                  <p className="text-xs text-ink-muted">M.Tech in Network Engineering (IT)</p>
                </div>
                <span className="rounded-md bg-sage-soft px-2.5 py-1 font-mono text-[11px] font-medium text-sage">
                  Faculty Profile
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Grounded factual overview strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-rule bg-surface/90 p-5 transition-colors hover:border-terracotta/35"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
