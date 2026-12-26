import { FileText, SlidersHorizontal } from 'lucide-react';
import { CONTACT_FIELD_META, PORTFOLIO_IDENTITY } from '../data/portfolioData';
import type { ContactInfo } from '../types/portfolio';
import { getContactHref, resolveContactValue } from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  contact: ContactInfo;
  onOpenPdf: () => void;
  onOpenCustomize: () => void;
}

export function ContactSection({
  contact,
  onOpenPdf,
  onOpenCustomize,
}: ContactSectionProps) {
  return (
    <footer
      id="contact"
      className="bg-white pt-20 pb-12 md:pt-28 md:pb-16 lg:pt-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#111111] pb-16 lg:grid-cols-12">
          {/* Left Closing Statement */}
          <Reveal index={0} className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
                07 · Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.95] font-bold tracking-[-0.04em] text-[#111111] whitespace-pre-line text-balance"
              >
                {PORTFOLIO_IDENTITY.closingHeadline}
              </h2>
              <p className="mt-8 text-[18px] font-medium text-[#111111]">
                {PORTFOLIO_IDENTITY.fullName}
              </p>
              <p className="mt-1 text-[14px] text-[#555555]">
                Graphic Designer & Social Media Specialist
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenPdf}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#111111] bg-[#111111] px-5 py-2.5 text-[13px] font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-white hover:text-[#111111] cursor-pointer"
              >
                <FileText className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                <span>Open PDF Portfolio (A4)</span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomize}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#e8e8e8] px-5 py-2.5 text-[13px] font-medium text-[#111111] whitespace-nowrap transition-colors duration-150 hover:border-[#111111] cursor-pointer"
              >
                <SlidersHorizontal
                  className="h-4 w-4 stroke-[1.75]"
                  aria-hidden="true"
                />
                <span>Edit Placeholders</span>
              </button>
            </div>
          </Reveal>

          {/* Right Contact Placeholder Directory */}
          <Reveal
            index={1}
            className="lg:col-span-5 lg:border-l lg:border-[#e8e8e8] lg:pl-12"
          >
            <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
              Direct Channels
            </p>
            <dl className="mt-4 divide-y divide-[#e8e8e8] border-y border-[#e8e8e8]">
              {CONTACT_FIELD_META.map((field) => {
                const resolved = resolveContactValue(
                  contact[field.key],
                  field.placeholderDisplay
                );
                const href = getContactHref(field.key, contact[field.key]);

                return (
                  <div key={field.key} className="py-5">
                    <dt className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555]">
                      {field.label}
                    </dt>
                    <dd className="mt-1.5 text-[15px]">
                      {href ? (
                        <a
                          href={href}
                          target={field.key === 'email' ? undefined : '_blank'}
                          rel={
                            field.key === 'email'
                              ? undefined
                              : 'noopener noreferrer'
                          }
                          className="font-medium text-[#111111] underline decoration-[#e8e8e8] underline-offset-4 transition-colors hover:decoration-[#111111] break-all"
                        >
                          {resolved.value}
                        </a>
                      ) : (
                        <span
                          className={
                            resolved.isPlaceholder
                              ? 'text-[#555555]'
                              : 'font-medium text-[#111111]'
                          }
                        >
                          {resolved.value}
                        </span>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
            {CONTACT_FIELD_META.some(
              (field) => contact[field.key].trim().length === 0
            ) && (
              <p className="mt-4 text-[12px] leading-relaxed text-[#555555]">
                Missing fields intentionally remain as placeholders until filled
                by the designer via Edit Placeholders.
              </p>
            )}
          </Reveal>
        </div>

        {/* Minimal Editorial Footer Line */}
        <Reveal
          variant="fade"
          className="flex flex-col justify-between gap-4 pt-8 text-[12px] text-[#555555] sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display font-bold tracking-[-0.03em] text-[#111111]">
              {PORTFOLIO_IDENTITY.wordmark}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_IDENTITY.closingMotto}</span>
          </div>
          <a
            href="#top"
            className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111] transition-opacity hover:opacity-65 whitespace-nowrap"
          >
            Back to top ↑
          </a>
        </Reveal>
      </div>
    </footer>
  );
}
