import { ArrowDownRight } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import type { CustomAssetsMap } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/portfolioLogic';
import { AssetImage } from './AssetImage';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  customAssets: CustomAssetsMap;
  onOpenPdf: () => void;
}

export function HeroSection({ customAssets, onOpenPdf }: HeroSectionProps) {
  const portrait = resolveAssetUrl(
    'portrait',
    PORTFOLIO_IDENTITY.portraitDefaultImage,
    customAssets
  );

  return (
    <section
      id="top"
      className="border-b border-[#e8e8e8] bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* Asymmetric Swiss Split Hero */}
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Typographic Composition */}
          <div className="flex flex-col justify-between py-12 md:py-16 lg:col-span-8 lg:border-r lg:border-[#e8e8e8] lg:py-20 lg:pr-12">
            <div>
              <div className="hero-enter flex flex-wrap items-center justify-between gap-4 border-b border-[#e8e8e8] pb-5">
                <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555]">
                  {PORTFOLIO_IDENTITY.fullName}
                </p>
                <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555]">
                  Personal Creative Portfolio · {PORTFOLIO_IDENTITY.locationLabel}
                </p>
              </div>

              <h1
                id="hero-heading"
                style={{ animationDelay: '70ms' }}
                className="hero-enter mt-10 font-display font-bold tracking-[-0.045em] text-[#111111]"
              >
                <span className="block text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.88] text-balance">
                  {PORTFOLIO_IDENTITY.wordmark}
                </span>
                <span className="mt-6 block text-[clamp(1.75rem,3.6vw,3.35rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
                  {PORTFOLIO_IDENTITY.roleLineOne}
                  <br />
                  {PORTFOLIO_IDENTITY.roleLineTwo}
                </span>
              </h1>
            </div>

            <div
              style={{ animationDelay: '150ms' }}
              className="hero-enter mt-12 grid grid-cols-1 gap-8 border-t border-[#e8e8e8] pt-8 md:grid-cols-12 md:items-end lg:mt-16"
            >
              <div className="md:col-span-7">
                <p className="max-w-[34ch] text-[18px] leading-[1.45] font-normal text-[#111111] md:text-[21px]">
                  “{PORTFOLIO_IDENTITY.tagline}”
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
                <a
                  href="#works"
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#111111] pb-1 text-[13px] font-semibold tracking-[0.02em] text-[#111111] whitespace-nowrap transition-opacity duration-150 hover:opacity-65"
                >
                  <span>Selected Works</span>
                  <ArrowDownRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenPdf}
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#e8e8e8] px-4 py-2 text-[13px] font-medium text-[#111111] whitespace-nowrap transition-colors duration-150 hover:border-[#111111] cursor-pointer"
                >
                  View A4 Edition
                </button>
              </div>
            </div>
          </div>

          {/* Right Monochrome Portrait Placeholder */}
          <div
            style={{ animationDelay: '110ms' }}
            className="hero-enter flex flex-col justify-between border-t border-[#e8e8e8] py-10 lg:col-span-4 lg:border-t-0 lg:py-20 lg:pl-10"
          >
            <div className="flex flex-1 flex-col">
              <div className="mb-3 flex items-center justify-between text-[11px] font-mono tracking-[0.06em] uppercase text-[#555555]">
                <span>Portrait</span>
                <span className="swiss-tabular">Fig. 01</span>
              </div>
              <AssetImage
                src={portrait.src}
                alt={PORTFOLIO_IDENTITY.portraitAlt}
                loading="eager"
                grayscale={!portrait.isCustom}
                fallbackTitle="Portrait Placeholder"
                objectPositionClass="object-top"
                containerClassName="aspect-[3/4] w-full flex-1 lg:aspect-auto lg:min-h-[380px] border border-[#e8e8e8]"
              />
            </div>
          </div>
        </div>

        {/* Full-width bottom strip for supporting competencies (outside hero split column) */}
        <Reveal
          variant="fade"
          className="grid grid-cols-1 gap-4 border-t border-[#e8e8e8] py-5 md:grid-cols-12 md:items-center"
        >
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555] md:col-span-3">
            Supporting Competencies
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#111111] md:col-span-9">
            {PORTFOLIO_IDENTITY.supportingCompetencies.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                {idx < PORTFOLIO_IDENTITY.supportingCompetencies.length - 1 && (
                  <span aria-hidden="true" className="text-[#555555]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
