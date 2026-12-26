import type { ReactNode } from 'react';
import {
  ABOUT_PARAGRAPHS,
  CONTACT_FIELD_META,
  DEFAULT_EXPERIENCE_DESIGN_PLATES,
  DESIGN_PROCESS,
  EXPERTISE_AREAS,
  PORTFOLIO_IDENTITY,
  PROFESSIONAL_EXPERIENCES,
  SELECTED_PROJECTS,
  SOFTWARE_TOOLS,
} from '../data/portfolioData';
import type {
  ContactInfo,
  CustomAssetsMap,
  ExperienceDesignsMap,
  ProjectLinksMap,
  VideoLinksMap,
} from '../types/portfolio';
import {
  formatEditorialIndex,
  getContactHref,
  normalizeExternalUrl,
  resolveAssetUrl,
  resolveContactValue,
} from '../utils/portfolioLogic';
import { parseVideoUrl } from '../utils/videoHelpers';
import { ExternalLink, Link2 } from 'lucide-react';
import { AssetImage } from './AssetImage';

export const A4_WIDTH = 1122;
export const A4_HEIGHT = 793;
export const TOTAL_PDF_PAGES = 11;

interface PageFrameProps {
  pageNumber: number;
  sectionLabel: string;
  children: ReactNode;
  dark?: boolean;
}

function PageFrame({
  pageNumber,
  sectionLabel,
  children,
  dark = false,
}: PageFrameProps) {
  return (
    <div
      className={`a4-print-page relative flex h-[793px] w-[1122px] flex-col justify-between overflow-hidden p-[48px] ${
        dark ? 'bg-[#111111] text-white' : 'bg-white text-[#111111]'
      }`}
    >
      {/* Top Running Header */}
      <div
        className={`flex items-center justify-between border-b pb-[14px] font-mono text-[10px] tracking-[0.1em] uppercase ${
          dark
            ? 'border-white/25 text-white/75'
            : 'border-[#e8e8e8] text-[#555555]'
        }`}
      >
        <span className="font-display text-[12px] font-extrabold tracking-[-0.03em]">
          {PORTFOLIO_IDENTITY.wordmark}
        </span>
        <span>{sectionLabel}</span>
        <span className="swiss-tabular">
          {formatEditorialIndex(pageNumber)} / {formatEditorialIndex(TOTAL_PDF_PAGES)}
        </span>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col justify-center overflow-hidden py-[28px]">
        {children}
      </div>

      {/* Bottom Running Footer */}
      <div
        className={`flex items-center justify-between border-t pt-[12px] font-mono text-[10px] tracking-[0.06em] uppercase ${
          dark
            ? 'border-white/25 text-white/70'
            : 'border-[#e8e8e8] text-[#555555]'
        }`}
      >
        <span>{PORTFOLIO_IDENTITY.fullName}</span>
        <span>Graphic Designer & Social Media Specialist</span>
        <span className="swiss-tabular">A4 Landscape Portfolio</span>
      </div>
    </div>
  );
}

export interface PdfPageEntry {
  number: number;
  label: string;
  render: () => ReactNode;
}

export function buildPdfPages(
  contact: ContactInfo,
  customAssets: CustomAssetsMap,
  videoLinks: VideoLinksMap = {},
  projectLinks: ProjectLinksMap = {},
  experienceDesigns: ExperienceDesignsMap = {}
): PdfPageEntry[] {
  const portrait = resolveAssetUrl(
    'portrait',
    PORTFOLIO_IDENTITY.portraitDefaultImage,
    customAssets
  );
  const primaryTool = SOFTWARE_TOOLS.find((t) => t.tier === 'primary');
  const supportingTools = SOFTWARE_TOOLS.filter((t) => t.tier === 'supporting');

  const pages: PdfPageEntry[] = [
    // Page 01: Cover (matches web HeroSection 1-to-1)
    {
      number: 1,
      label: 'Cover',
      render: () => (
        <PageFrame pageNumber={1} sectionLabel="Personal Creative Portfolio">
          <div className="flex h-full flex-col justify-between">
            <div className="grid flex-1 min-h-0 grid-cols-12 gap-[40px]">
              <div className="col-span-8 flex flex-col justify-between border-r border-[#e8e8e8] pr-[40px]">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#555555]">
                    {PORTFOLIO_IDENTITY.fullName} · {PORTFOLIO_IDENTITY.locationLabel}
                  </p>
                  <h1 className="mt-[24px] font-display text-[112px] leading-[0.84] font-extrabold tracking-[-0.05em] text-[#111111]">
                    {PORTFOLIO_IDENTITY.wordmark}
                  </h1>
                  <p className="mt-[28px] font-display text-[42px] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111]">
                    {PORTFOLIO_IDENTITY.roleLineOne}
                    <br />
                    {PORTFOLIO_IDENTITY.roleLineTwo}
                  </p>
                </div>
                <div className="border-t border-[#111111] pt-[18px]">
                  <p className="max-w-[42ch] text-[19px] leading-[1.45] text-[#111111]">
                    “{PORTFOLIO_IDENTITY.tagline}”
                  </p>
                </div>
              </div>
              <div className="col-span-4 flex flex-col justify-between min-h-0">
                <div className="mb-[10px] flex items-center justify-between font-mono text-[10px] tracking-[0.08em] uppercase text-[#555555]">
                  <span>Portrait</span>
                  <span className="swiss-tabular">Fig. 01</span>
                </div>
                <AssetImage
                  src={portrait.src}
                  alt={PORTFOLIO_IDENTITY.portraitAlt}
                  grayscale={!portrait.isCustom}
                  objectPositionClass="object-top"
                  containerClassName="flex-1 min-h-0 w-full border border-[#e8e8e8]"
                />
              </div>
            </div>

            {/* Bottom Supporting Competencies strip matching web Hero */}
            <div className="mt-[20px] grid grid-cols-12 items-center border-t border-[#e8e8e8] pt-[14px]">
              <p className="col-span-3 font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#555555]">
                Supporting Competencies
              </p>
              <div className="col-span-9 flex flex-wrap items-center gap-x-[14px] text-[12px] text-[#111111]">
                {PORTFOLIO_IDENTITY.supportingCompetencies.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-[14px]">
                    <span>{item}</span>
                    {idx < PORTFOLIO_IDENTITY.supportingCompetencies.length - 1 && (
                      <span aria-hidden="true" className="text-[#555555]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </PageFrame>
      ),
    },

    // Page 02: About Me (matches web AboutSection)
    {
      number: 2,
      label: '01 · Profile & Biography',
      render: () => (
        <PageFrame pageNumber={2} sectionLabel="01 · About Me">
          <div className="grid h-full grid-cols-12 gap-[48px] items-start">
            <div className="col-span-4 flex h-full flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#555555]">
                  01 · About Me
                </p>
                <h2 className="mt-[16px] font-display text-[44px] leading-[1.0] font-bold tracking-[-0.035em] text-[#111111]">
                  Clarity before decoration.
                </h2>
                <p className="mt-[20px] text-[13px] leading-[1.6] text-[#555555]">
                  {PORTFOLIO_IDENTITY.fullName}
                  <br />
                  Graphic Designer & Social Media Specialist
                </p>
              </div>
              <div className="border-t border-[#e8e8e8] pt-[18px]">
                <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#555555]">
                  Supporting Competencies
                </p>
                <ul className="mt-[10px] space-y-[6px] text-[12.5px] text-[#111111]">
                  {PORTFOLIO_IDENTITY.supportingCompetencies.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#e8e8e8] pb-[5px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-8 flex h-full flex-col justify-between border-l border-[#e8e8e8] pl-[48px]">
              <div className="my-auto max-w-[60ch] space-y-[22px]">
                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'text-[23px] leading-[1.5] text-[#111111]'
                        : 'text-[16px] leading-[1.7] text-[#555555]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-[20px] border-t border-[#e8e8e8] pt-[18px]">
                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#555555]">
                    Primary Focus
                  </p>
                  <p className="mt-[6px] text-[12.5px] font-medium text-[#111111]">
                    Graphic Design & Social Media Specialist
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#555555]">
                    Production Support
                  </p>
                  <p className="mt-[6px] text-[12.5px] font-medium text-[#111111]">
                    Photo, Video & Basic Editing
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#555555]">
                    Approach
                  </p>
                  <p className="mt-[6px] text-[12.5px] font-medium text-[#111111]">
                    Purposeful visual communication
                  </p>
                </div>
              </div>
            </div>
          </div>
        </PageFrame>
      ),
    },

    // Page 03: Areas of Expertise & Software Stack (balanced proportions, zero bottom clipping)
    {
      number: 3,
      label: '02 · Expertise & Tools',
      render: () => (
        <PageFrame pageNumber={3} sectionLabel="02 · Expertise & Software">
          <div className="flex h-full flex-col justify-between gap-[18px]">
            <div className="grid grid-cols-3 gap-[24px] border-b border-[#111111] pb-[18px]">
              {EXPERTISE_AREAS.map((area) => (
                <div
                  key={area.letter}
                  className="flex flex-col border-t border-[#111111] pt-[12px]"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[42px] leading-[0.85] font-bold tracking-[-0.04em]">
                      {area.letter}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#555555]">
                      {area.emphasis}
                    </span>
                  </div>
                  <h3 className="mt-[10px] font-display text-[19px] leading-[1.1] font-bold tracking-[-0.02em]">
                    {area.title}
                  </h3>
                  <ul className="mt-[10px] grid grid-cols-1 gap-[2px] text-[11px] leading-[1.35]">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="border-b border-[#e8e8e8] py-[3px] text-[#111111]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-12 gap-[20px]">
              {primaryTool && (
                <div className="col-span-5 flex flex-col justify-between bg-[#111111] p-[20px] text-white">
                  <p className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-white/75">
                    {primaryTool.scope}
                  </p>
                  <p className="font-display text-[40px] leading-none font-extrabold tracking-[-0.04em]">
                    {primaryTool.name}
                  </p>
                  <p className="text-[11.5px] leading-[1.48] text-white/80">
                    {primaryTool.description}
                  </p>
                </div>
              )}
              <div className="col-span-7 grid grid-cols-3 gap-[14px]">
                {supportingTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex flex-col justify-between border border-[#e8e8e8] p-[14px]"
                  >
                    <div>
                      <p className="font-mono text-[8.5px] leading-[1.35] tracking-[0.06em] uppercase text-[#555555]">
                        {tool.scope}
                      </p>
                      <h4 className="mt-[8px] font-display text-[17px] leading-[1.1] font-bold tracking-[-0.02em] text-[#111111]">
                        {tool.name}
                      </h4>
                    </div>
                    <p className="mt-[10px] text-[10.5px] leading-[1.45] text-[#555555]">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageFrame>
      ),
    },
  ];

  // Pages 04 & 05: Distinct Professional Experiences (5/7 split + 3 linked 4:5 design results)
  PROFESSIONAL_EXPERIENCES.forEach((exp, idx) => {
    const plates = DEFAULT_EXPERIENCE_DESIGN_PLATES[exp.id] ?? [];
    pages.push({
      number: 4 + idx,
      label: `03 · Experience ${exp.index}`,
      render: () => (
        <PageFrame
          pageNumber={4 + idx}
          sectionLabel={`03 · Professional Experience ${exp.index}`}
        >
          <div className="flex h-full flex-col justify-between">
            {/* Top 5/7 Typographic Split matching web ExperienceSection */}
            <div className="grid grid-cols-12 gap-[36px] items-start border-b border-[#e8e8e8] pb-[20px]">
              <div className="col-span-5">
                <div className="flex flex-col gap-[3px] font-mono text-[10px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
                  <span>Experience {exp.index}</span>
                  <span>{exp.contextNote}</span>
                </div>
                <h2 className="mt-[12px] font-display text-[36px] leading-[1.03] font-bold tracking-[-0.03em] text-[#111111]">
                  {exp.organization}
                </h2>
                <p className="mt-[10px] text-[14px] font-medium text-[#111111]">
                  Role: {exp.role}
                </p>
              </div>

              <div className="col-span-7 border-l border-[#e8e8e8] pl-[32px]">
                <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#555555]">
                  Responsibilities Performed
                </p>
                <ul className="mt-[10px] grid grid-cols-2 gap-x-[24px] gap-y-[0px]">
                  {exp.responsibilities.map((item, rIdx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-[8px] border-b border-[#e8e8e8] py-[5px] text-[11.5px] leading-[1.35] text-[#111111]"
                    >
                      <span className="font-mono text-[9px] text-[#555555] swiss-tabular">
                        {formatEditorialIndex(rIdx + 1)}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom 3 Linked Design Results Row (1080x1350 / 4:5 portrait) */}
            <div className="pt-[18px]">
              <div className="mb-[10px] flex items-center justify-between font-mono text-[10px] tracking-[0.08em] uppercase text-[#555555]">
                <span className="swiss-tabular">
                  Design Results · 0{plates.length}
                </span>
                <span>1080 × 1350 · 4:5 Portrait</span>
              </div>

              <div className="grid grid-cols-3 gap-[28px]">
                {plates.map((plate) => {
                  const slotData = experienceDesigns[plate.slotKey];
                  const customImage = slotData?.image;
                  const validLink = normalizeExternalUrl(slotData?.link ?? '');
                  const imageSrc = customImage || plate.defaultImage;

                  return (
                    <div key={plate.slotKey} className="flex flex-col">
                      <div className="mx-auto mb-[6px] flex w-full max-w-[235px] items-center justify-between font-mono text-[9px] tracking-[0.06em] uppercase text-[#555555]">
                        <span className="swiss-tabular">
                          Design {plate.index}
                        </span>
                        <span>{customImage ? 'Original' : '1080×1350'}</span>
                      </div>
                      <div className="mx-auto aspect-[4/5] w-full max-w-[235px] overflow-hidden border border-[#e8e8e8] bg-[#f7f7f7]">
                        <AssetImage
                          src={imageSrc}
                          alt={plate.alt}
                          grayscale={!customImage}
                          containerClassName="h-full w-full"
                        />
                      </div>
                      <div className="mx-auto mt-[8px] flex w-full max-w-[235px] items-center justify-between border-b border-[#e8e8e8] pb-[4px] font-mono text-[9px] tracking-[0.05em] uppercase">
                        {validLink ? (
                          <a
                            href={validLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-[4px] text-[#111111] underline"
                          >
                            <span className="truncate">Open Original</span>
                            <ExternalLink
                              className="h-[10px] w-[10px] shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <span className="text-[#555555]">
                            Link pending
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </PageFrame>
      ),
    });
  });

  // Pages 06 - 10: One dedicated spread per Selected Work category
  const portraitProjectSlots = new Set(['project-01', 'project-02', 'project-03']);

  SELECTED_PROJECTS.forEach((project, idx) => {
    const media = resolveAssetUrl(
      project.imageSlotKey,
      project.defaultImage,
      customAssets
    );
    const isVideo = project.categoryId === 'video-content';
    const isPortraitPoster = portraitProjectSlots.has(project.imageSlotKey);
    const rawVideoUrl = videoLinks[project.imageSlotKey] ?? '';
    const parsedVideo = rawVideoUrl ? parseVideoUrl(rawVideoUrl) : null;
    const validVideo =
      parsedVideo && parsedVideo.kind !== 'invalid' ? parsedVideo : null;
    const validProjectLink = !isVideo
      ? normalizeExternalUrl(projectLinks[project.imageSlotKey] ?? '')
      : null;

    // Page 10: Video Content — link-only editorial spread matching web portfolio
    if (isVideo) {
      pages.push({
        number: 6 + idx,
        label: `04 · Work ${project.index}`,
        render: () => (
          <PageFrame
            pageNumber={6 + idx}
            sectionLabel={`04 · Selected Works / ${project.categoryLabel}`}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="border-b border-[#111111] pb-[28px]">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.1em] uppercase text-[#555555]">
                  <span className="swiss-tabular">
                    Project {project.index} · {project.categoryLabel}
                  </span>
                  <span>
                    {validVideo ? validVideo.platformLabel : 'Video Link Only'}
                  </span>
                </div>
                <h2 className="mt-[18px] font-display text-[52px] leading-[0.98] font-bold tracking-[-0.035em] text-[#111111]">
                  {project.title}
                </h2>
                <p className="mt-[16px] max-w-[68ch] text-[17px] leading-[1.6] text-[#555555]">
                  {project.overview}
                </p>

                <div className="mt-[24px]">
                  {validVideo ? (
                    <a
                      href={validVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-[10px] border border-[#111111] bg-[#111111] px-[20px] py-[12px] text-[13px] font-medium text-white"
                    >
                      <Link2
                        className="h-[14px] w-[14px] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">{validVideo.url}</span>
                      <ExternalLink
                        className="h-[14px] w-[14px] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-[10px] border border-[#e8e8e8] px-[18px] py-[11px] font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555]">
                      <Link2
                        className="h-[13px] w-[13px] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Video link will be inserted here</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-12 gap-[36px] pt-[28px]">
                <dl className="col-span-7 grid grid-cols-2 gap-x-[28px] gap-y-[20px] text-[13px]">
                  <div className="border-t border-[#e8e8e8] pt-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      Objective
                    </dt>
                    <dd className="mt-[6px] leading-[1.55] text-[#111111]">
                      {project.objective}
                    </dd>
                  </div>
                  <div className="border-t border-[#e8e8e8] pt-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      Creative Approach
                    </dt>
                    <dd className="mt-[6px] leading-[1.55] text-[#555555]">
                      {project.creativeApproach}
                    </dd>
                  </div>
                  <div className="col-span-2 border-t border-[#e8e8e8] pt-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      My Role
                    </dt>
                    <dd className="mt-[6px] leading-[1.55] text-[#111111]">
                      {project.role}
                    </dd>
                  </div>
                </dl>

                <div className="col-span-5 border-l border-[#e8e8e8] pl-[32px]">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                    Final Deliverables
                  </p>
                  <ul className="mt-[12px] divide-y divide-[#e8e8e8] border-y border-[#e8e8e8] text-[13px] text-[#111111]">
                    {project.deliverables.map((item, dIdx) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-[10px] py-[10px]"
                      >
                        <span className="font-mono text-[10px] text-[#555555] swiss-tabular">
                          0{dIdx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </PageFrame>
        ),
      });
      return;
    }

    // Pages 06-08: 1080×1350 (4:5 portrait) framed cleanly beside case study copy
    if (isPortraitPoster) {
      pages.push({
        number: 6 + idx,
        label: `04 · Work ${project.index}`,
        render: () => (
          <PageFrame
            pageNumber={6 + idx}
            sectionLabel={`04 · Selected Works / ${project.categoryLabel}`}
          >
            <div className="grid h-full grid-cols-12 gap-[40px] items-stretch">
              <div className="col-span-5 flex flex-col justify-between">
                <div className="mx-auto flex w-full max-w-[400px] flex-1 items-center justify-center bg-[#f7f7f7] p-[16px] border border-[#e8e8e8]">
                  <div className="aspect-[4/5] w-full overflow-hidden border border-[#e8e8e8] bg-white">
                    <AssetImage
                      src={media.src}
                      alt={project.imageAlt}
                      grayscale={!media.isCustom}
                      containerClassName="h-full w-full"
                    />
                  </div>
                </div>
                <div className="mx-auto mt-[10px] flex w-full max-w-[400px] items-center justify-between gap-[12px] font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#555555]">
                  {validProjectLink ? (
                    <a
                      href={validProjectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-w-0 items-center gap-[4px] text-[#111111] underline"
                    >
                      <span className="truncate">
                        View Original: {validProjectLink}
                      </span>
                      <ExternalLink
                        className="h-[10px] w-[10px] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span className="truncate">1080 × 1350 · 4:5 Portrait</span>
                  )}
                  <span className="shrink-0">
                    {media.isCustom ? 'Original' : 'Placeholder'}
                  </span>
                </div>
              </div>

              <div className="col-span-7 flex flex-col justify-between border-l border-[#e8e8e8] pl-[40px]">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#555555] swiss-tabular">
                    Project {project.index} · {project.categoryLabel}
                  </p>
                  <h2 className="mt-[12px] font-display text-[36px] leading-[1.06] font-bold tracking-[-0.03em] text-[#111111]">
                    {project.title}
                  </h2>
                </div>

                <dl className="divide-y divide-[#e8e8e8] border-y border-[#e8e8e8] text-[12.5px]">
                  <div className="py-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      Project Overview
                    </dt>
                    <dd className="mt-[5px] leading-[1.55] text-[#111111]">
                      {project.overview}
                    </dd>
                  </div>
                  <div className="py-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      Objective
                    </dt>
                    <dd className="mt-[5px] leading-[1.55] text-[#555555]">
                      {project.objective}
                    </dd>
                  </div>
                  <div className="py-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      My Role
                    </dt>
                    <dd className="mt-[5px] leading-[1.55] text-[#111111]">
                      {project.role}
                    </dd>
                  </div>
                  <div className="py-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      Creative Approach
                    </dt>
                    <dd className="mt-[5px] leading-[1.55] text-[#555555]">
                      {project.creativeApproach}
                    </dd>
                  </div>
                  <div className="py-[12px]">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                      Final Deliverables
                    </dt>
                    <dd className="mt-[6px] space-y-[4px] text-[#111111]">
                      {project.deliverables.map((item, dIdx) => (
                        <div key={item} className="flex items-baseline gap-[8px]">
                          <span className="font-mono text-[9px] text-[#555555] swiss-tabular">
                            0{dIdx + 1}
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </PageFrame>
        ),
      });
      return;
    }

    // Page 09: Photography & Documentation — horizontal 16:10 editorial showcase
    pages.push({
      number: 6 + idx,
      label: `04 · Work ${project.index}`,
      render: () => (
        <PageFrame
          pageNumber={6 + idx}
          sectionLabel={`04 · Selected Works / ${project.categoryLabel}`}
        >
          <div className="grid h-full grid-cols-12 gap-[36px] items-stretch">
            <div className="col-span-7 flex flex-col justify-between">
              <div className="flex flex-1 items-center">
                <div className="aspect-[16/10] w-full overflow-hidden border border-[#e8e8e8]">
                  <AssetImage
                    src={media.src}
                    alt={project.imageAlt}
                    grayscale={!media.isCustom}
                    containerClassName="h-full w-full"
                  />
                </div>
              </div>
              <div className="mt-[10px] flex items-center justify-between gap-[16px] font-mono text-[10px] uppercase tracking-[0.06em] text-[#555555]">
                <span className="truncate">{project.sourceContext}</span>
                <span className="shrink-0">
                  {media.isCustom ? 'Original Asset' : 'Placeholder Plate'}
                </span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between border-l border-[#e8e8e8] pl-[36px]">
              <div>
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#555555] swiss-tabular">
                  Project {project.index} · {project.categoryLabel}
                </p>
                <h2 className="mt-[12px] font-display text-[30px] leading-[1.08] font-bold tracking-[-0.03em] text-[#111111]">
                  {project.title}
                </h2>
              </div>

              <dl className="divide-y divide-[#e8e8e8] border-y border-[#e8e8e8] text-[12px]">
                <div className="py-[10px]">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                    Project Overview
                  </dt>
                  <dd className="mt-[4px] leading-[1.55] text-[#111111]">
                    {project.overview}
                  </dd>
                </div>
                <div className="py-[10px]">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                    Objective
                  </dt>
                  <dd className="mt-[4px] leading-[1.55] text-[#555555]">
                    {project.objective}
                  </dd>
                </div>
                <div className="py-[10px]">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                    My Role
                  </dt>
                  <dd className="mt-[4px] leading-[1.55] text-[#111111]">
                    {project.role}
                  </dd>
                </div>
                <div className="py-[10px]">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                    Creative Approach
                  </dt>
                  <dd className="mt-[4px] leading-[1.55] text-[#555555]">
                    {project.creativeApproach}
                  </dd>
                </div>
                <div className="py-[10px]">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#555555]">
                    Final Deliverables
                  </dt>
                  <dd className="mt-[5px] space-y-[3px] text-[#111111]">
                    {project.deliverables.map((item, dIdx) => (
                      <div key={item} className="flex items-baseline gap-[8px]">
                        <span className="font-mono text-[9px] text-[#555555] swiss-tabular">
                          0{dIdx + 1}
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </PageFrame>
      ),
    });
  });

  // Page 11: Design Process & Closing Contact
  pages.push({
    number: 11,
    label: '05 · Process & Contact',
    render: () => (
      <PageFrame pageNumber={11} sectionLabel="05 · Process & Closing" dark>
        <div className="flex h-full flex-col justify-between">
          {/* Top 4-Step Process */}
          <div className="grid grid-cols-4 gap-[24px] border-b border-white/25 pb-[32px]">
            {DESIGN_PROCESS.map((step) => (
              <div key={step.index} className="flex flex-col">
                <span className="font-display text-[44px] leading-none font-bold tracking-[-0.04em] text-white swiss-tabular">
                  {step.index}
                </span>
                <h3 className="mt-[14px] font-display text-[20px] font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-[8px] text-[12px] leading-[1.55] text-white/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Contact Statement */}
          <div className="grid grid-cols-12 gap-[40px] pt-[36px] items-end">
            <div className="col-span-7">
              <h2 className="font-display text-[68px] leading-[0.94] font-bold tracking-[-0.04em] text-white whitespace-pre-line">
                {PORTFOLIO_IDENTITY.closingHeadline}
              </h2>
              <p className="mt-[28px] text-[18px] font-medium text-white">
                {PORTFOLIO_IDENTITY.fullName}
              </p>
              <p className="mt-[6px] font-mono text-[11px] uppercase tracking-[0.08em] text-white/70">
                {PORTFOLIO_IDENTITY.closingMotto}
              </p>
            </div>

            <div className="col-span-5 border-l border-white/25 pl-[36px]">
              <dl className="divide-y divide-white/20 border-y border-white/20">
                {CONTACT_FIELD_META.map((field) => {
                  const resolved = resolveContactValue(
                    contact[field.key],
                    field.placeholderDisplay
                  );
                  const href = getContactHref(field.key, contact[field.key]);
                  return (
                    <div key={field.key} className="py-[12px]">
                      <dt className="font-mono text-[9px] tracking-[0.08em] uppercase text-white/60">
                        {field.label}
                      </dt>
                      <dd className="mt-[4px] text-[14px]">
                        {href ? (
                          <a
                            href={href}
                            target={field.key === 'email' ? undefined : '_blank'}
                            rel={
                              field.key === 'email'
                                ? undefined
                                : 'noopener noreferrer'
                            }
                            className="font-medium text-white underline decoration-white/30 underline-offset-4"
                          >
                            {resolved.value}
                          </a>
                        ) : (
                          <span
                            className={
                              resolved.isPlaceholder
                                ? 'text-white/60'
                                : 'font-medium text-white'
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
            </div>
          </div>
        </div>
      </PageFrame>
    ),
  });

  return pages;
}
