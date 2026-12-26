import { ArrowUpRight, ExternalLink, Link2 } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/portfolioData';
import type {
  AssetSlotKey,
  CustomAssetsMap,
  PortfolioProject,
  ProjectCategoryId,
  ProjectLinksMap,
  VideoLinksMap,
} from '../types/portfolio';
import {
  filterProjectsByCategory,
  normalizeExternalUrl,
  resolveAssetUrl,
} from '../utils/portfolioLogic';
import { parseVideoUrl } from '../utils/videoHelpers';
import { AssetImage } from './AssetImage';
import { Reveal } from './Reveal';

const LINKABLE_PROJECT_SLOTS: ReadonlySet<AssetSlotKey> = new Set([
  'project-01',
  'project-02',
  'project-03',
]);

interface SelectedWorksSectionProps {
  projects: PortfolioProject[];
  activeCategory: ProjectCategoryId;
  onCategoryChange: (category: ProjectCategoryId) => void;
  onSelectProject: (projectId: string) => void;
  customAssets: CustomAssetsMap;
  videoLinks: VideoLinksMap;
  projectLinks: ProjectLinksMap;
}

export function SelectedWorksSection({
  projects,
  activeCategory,
  onCategoryChange,
  onSelectProject,
  customAssets,
  videoLinks,
  projectLinks,
}: SelectedWorksSectionProps) {
  const visibleProjects = filterProjectsByCategory(projects, activeCategory);

  return (
    <section
      id="works"
      className="border-b border-[#e8e8e8] bg-white py-20 md:py-28 lg:py-32"
      aria-labelledby="works-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* Heading Row */}
        <Reveal className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
              03 · Selected Works
            </p>
            <h2
              id="works-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-[#111111]"
            >
              Project Archive
            </h2>
          </div>
          <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[#555555] lg:col-span-5 lg:col-start-8">
            Structured across five disciplines. Visual plates currently serve as
            labeled monochrome placeholders until original project files are
            inserted.
          </p>
        </Reveal>

        {/* Interactive Category Filter Bar (functional buttons, sharp Swiss style) */}
        <Reveal variant="line" className="h-px w-full bg-[#111111]" />
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#111111] py-4"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`inline-flex min-h-[38px] items-center gap-2 border-b-2 px-1 py-1 text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[#111111] font-semibold text-[#111111]'
                    : 'border-transparent font-normal text-[#555555] hover:text-[#111111]'
                }`}
              >
                {category.id !== 'all' && (
                  <span className="font-mono text-[11px] swiss-tabular">
                    {category.index}
                  </span>
                )}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div
          data-testid="works-grid"
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12"
        >
          {visibleProjects.map((project, projectIdx) => {
            const media = resolveAssetUrl(
              project.imageSlotKey,
              project.defaultImage,
              customAssets
            );
            const isSingleFiltered = activeCategory !== 'all';

            const isFullWidth = project.gridSpanClass.includes('md:col-span-12');
            const isPortraitPoster = LINKABLE_PROJECT_SLOTS.has(project.imageSlotKey);
            const isPhotoCard = project.categoryId === 'photography-documentation';
            const imageFrameClass = isPortraitPoster
              ? 'aspect-[4/5] w-full border border-[#e8e8e8]'
              : isSingleFiltered
                ? 'aspect-[4/3] w-full border border-[#e8e8e8]'
                : isFullWidth
                  ? 'aspect-[16/10] w-full border border-[#e8e8e8]'
                  : 'aspect-[4/3] w-full border border-[#e8e8e8]';

            const isVideoCard = project.categoryId === 'video-content';
            const savedVideoUrl = videoLinks[project.imageSlotKey] ?? '';
            const parsedVideo = savedVideoUrl ? parseVideoUrl(savedVideoUrl) : null;
            const hasVideoLink = Boolean(parsedVideo && parsedVideo.kind !== 'invalid');

            const isLinkableCard = isPortraitPoster;
            const validProjectLink = isLinkableCard
              ? normalizeExternalUrl(projectLinks[project.imageSlotKey] ?? '')
              : null;

            if (isVideoCard) {
              return (
                <Reveal
                  as="article"
                  key={project.id}
                  immediate={isSingleFiltered}
                  className="md:col-span-12 border-t border-b border-[#111111] py-8 md:py-10"
                >
                  <div className="mb-4 flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.06em] uppercase text-[#555555]">
                    <span className="swiss-tabular truncate">
                      {project.index} · {project.categoryLabel}
                    </span>
                    <span className="shrink-0">
                      {hasVideoLink && parsedVideo
                        ? parsedVideo.platformLabel
                        : 'Video Link'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="text-left transition-opacity duration-150 hover:opacity-70 cursor-pointer"
                      >
                        <h3 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.025em] text-[#111111] md:text-[26px]">
                          {project.title}
                        </h3>
                      </button>
                      <p className="mt-2 max-w-[64ch] text-[14px] leading-[1.6] text-[#555555]">
                        {project.overview}
                      </p>

                      <div className="mt-5">
                        {hasVideoLink && parsedVideo ? (
                          <a
                            href={parsedVideo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-2.5 border border-[#111111] bg-[#111111] px-4 py-2.5 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#111111]"
                          >
                            <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate">{parsedVideo.url}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectProject(project.id)}
                            className="inline-flex items-center gap-2 border border-[#111111] px-4 py-2 text-[12px] font-mono tracking-[0.06em] uppercase text-[#111111] transition-colors duration-150 hover:bg-[#111111] hover:text-white cursor-pointer"
                          >
                            <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Add Video Link</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      aria-label={`Open case study for ${project.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#e8e8e8] text-[#111111] transition-colors duration-150 hover:border-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
                    >
                      <ArrowUpRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    </button>
                  </div>
                </Reveal>
              );
            }

            if (isPhotoCard && !isSingleFiltered) {
              return (
                <Reveal
                  as="article"
                  key={project.id}
                  className="group md:col-span-12 border-t border-[#e8e8e8] pt-10 pb-2"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    aria-label={`Open case study for ${project.title}`}
                    className="grid w-full grid-cols-1 gap-8 text-left lg:grid-cols-12 lg:items-end cursor-pointer"
                  >
                    <div className="lg:col-span-7">
                      <div className="mb-3 flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.06em] uppercase text-[#555555]">
                        <span className="swiss-tabular truncate">
                          {project.index} · {project.categoryLabel}
                        </span>
                        <span className="shrink-0">
                          {media.isCustom ? 'Original Asset' : 'Placeholder Plate'}
                        </span>
                      </div>
                      <AssetImage
                        src={media.src}
                        alt={project.imageAlt}
                        grayscale={!media.isCustom}
                        fallbackTitle={`${project.index} ${project.categoryLabel}`}
                        containerClassName="aspect-[16/10] w-full border border-[#e8e8e8]"
                        className="group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:pb-1">
                      <div>
                        <h3 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.025em] text-[#111111] md:text-[26px]">
                          {project.title}
                        </h3>
                        <p className="mt-3 max-w-[46ch] text-[14px] leading-[1.6] text-[#555555]">
                          {project.overview}
                        </p>
                      </div>
                      <div className="flex items-end justify-between gap-4">
                        <p className="text-[12px] text-[#555555]">
                          {media.isCustom
                            ? 'Previewing uploaded original file.'
                            : project.placeholderNote}
                        </p>
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#e8e8e8] text-[#111111] transition-colors duration-150 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            }

            const cardColSpan = isPortraitPoster
              ? isSingleFiltered
                ? 'md:col-span-6 lg:col-span-5'
                : 'md:col-span-4'
              : isSingleFiltered
                ? 'md:col-span-10 lg:col-span-8'
                : project.gridSpanClass;

            return (
              <Reveal
                as="article"
                key={project.id}
                index={isPortraitPoster && !isSingleFiltered ? projectIdx : 0}
                stepMs={80}
                immediate={isSingleFiltered}
                className={`group flex h-full flex-col border-b border-[#e8e8e8] pb-8 ${cardColSpan}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  aria-label={`Open case study for ${project.title}`}
                  className="flex flex-1 w-full flex-col text-left cursor-pointer"
                >
                  <div className="mb-3 flex w-full items-center justify-between gap-4 text-[11px] font-mono tracking-[0.06em] uppercase text-[#555555]">
                    <span className="swiss-tabular truncate">
                      {project.index} · {project.categoryLabel}
                    </span>
                    <span className="shrink-0">
                      {isPortraitPoster
                        ? '1080×1350'
                        : media.isCustom
                          ? 'Original Asset'
                          : 'Placeholder Plate'}
                    </span>
                  </div>

                  <div className="relative w-full">
                    <AssetImage
                      src={media.src}
                      alt={project.imageAlt}
                      grayscale={!media.isCustom}
                      fallbackTitle={`${project.index} ${project.categoryLabel}`}
                      containerClassName={imageFrameClass}
                      className="group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[20px] leading-[1.18] font-bold tracking-[-0.025em] text-[#111111] md:text-[22px]">
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.58] text-[#555555]">
                        {project.overview}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                  <div className="min-w-0">
                    {isLinkableCard &&
                      (validProjectLink ? (
                        <a
                          href={validProjectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] max-w-full items-center gap-1.5 border-b border-[#111111] py-1 font-mono text-[11px] tracking-[0.06em] uppercase text-[#111111] transition-opacity duration-150 hover:opacity-60"
                        >
                          <span className="truncate">View Original</span>
                          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectProject(project.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-[#555555]/40 py-1 font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555] transition-colors duration-150 hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                        >
                          <Link2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Add Original Link</span>
                        </button>
                      ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    aria-label={`Open details for ${project.title}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#e8e8e8] text-[#111111] transition-colors duration-150 hover:border-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
