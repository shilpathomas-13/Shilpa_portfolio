import { useEffect, useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { FACULTY_PROFILE, NAV_ITEMS } from '../data/profile';

/**
 * Sticky editorial top navigation with accessible mobile drawer and skip-to-content link.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-terracotta focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface focus:shadow-editorial"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? 'border-rule bg-canvas/92 backdrop-blur-md'
            : 'border-transparent bg-canvas/85 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-3 text-ink"
            aria-label={`${FACULTY_PROFILE.name} — Return to top`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface font-serif text-sm font-semibold tracking-tight text-terracotta transition-colors group-hover:border-terracotta/50">
              ST
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-base font-medium leading-tight tracking-tight text-ink">
                {FACULTY_PROFILE.name}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                {FACULTY_PROFILE.designation} · IT
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-terracotta"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${FACULTY_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-terracotta px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-terracotta-dark"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rule bg-surface text-ink transition-colors hover:border-terracotta/40 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-rule bg-surface px-5 py-5 md:hidden"
          >
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-md px-2 py-1.5 text-base font-medium text-ink transition-colors hover:bg-stone hover:text-terracotta"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={`mailto:${FACULTY_PROFILE.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-terracotta px-4 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-terracotta-dark"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{FACULTY_PROFILE.email}</span>
                </a>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
