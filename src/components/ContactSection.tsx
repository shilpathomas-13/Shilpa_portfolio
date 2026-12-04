import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

/**
 * Direct academic and student contact section with honest clipboard/mailto actions.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { email, location, contact } = FACULTY_PROFILE;
  const activeLinks = contact.profileLinks.filter((item) => item.url.trim().length > 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: mailto link remains immediately accessible
    }
  };

  return (
    <section id="contact" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl border border-rule bg-canvas p-6 shadow-editorial sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-6">
                <SectionHeading
                  index="05"
                  eyebrow="Connect"
                  title={contact.heading}
                  description={contact.intro}
                />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-dark"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-terracotta/50 hover:text-terracotta"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-sage" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  {contact.cvDownloadUrl ? (
                    <a
                      href={contact.cvDownloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-terracotta/50"
                    >
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      <span>Download CV</span>
                    </a>
                  ) : null}
                </div>

                {activeLinks.length > 0 ? (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {activeLinks.map((profile) => (
                      <a
                        key={profile.label}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-terracotta/50 hover:text-terracotta"
                      >
                        <span>{profile.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-subtle">
                    Based in {location}. Optional academic links (Google Scholar, ORCID, LinkedIn,
                    GitHub) can be added anytime in <code className="font-mono">src/data/profile.ts</code>.
                  </p>
                )}
              </div>

              <div className="space-y-4 lg:col-span-6">
                {contact.audiences.map((audience) => (
                  <div
                    key={audience.title}
                    className="rounded-2xl border border-rule bg-surface p-5"
                  >
                    <h3 className="font-serif text-lg font-medium text-ink">{audience.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {audience.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
