interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

/**
 * Editorial section header with monospace index, terracotta eyebrow, and serif display title.
 */
export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-terracotta/45" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-base leading-relaxed text-ink-muted">{description}</p>
      ) : null}
    </div>
  );
}
