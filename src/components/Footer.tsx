import { ArrowUp } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/profile';

/**
 * Calm editorial footer with location and back-to-top anchor.
 */
export function Footer() {
  return (
    <footer className="border-t border-rule bg-canvas py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-ink-subtle sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-1">
          <p className="font-medium text-ink">
            {FACULTY_PROFILE.name} · {FACULTY_PROFILE.designation}, {FACULTY_PROFILE.department}
          </p>
          <p>{FACULTY_PROFILE.location}</p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-3.5 py-1.5 font-medium text-ink-muted transition-colors hover:border-terracotta/50 hover:text-terracotta"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
