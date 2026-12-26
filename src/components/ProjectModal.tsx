import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Link2,
  Maximize2,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  AssetSlotKey,
  CustomAssetsMap,
  PortfolioProject,
  ProjectLinksMap,
  VideoLinksMap,
} from '../types/portfolio';
import { readFileAsOptimizedDataUrl } from '../utils/imageUpload';
import { normalizeExternalUrl, resolveAssetUrl } from '../utils/portfolioLogic';
import { AssetImage } from './AssetImage';
import { VideoMediaSlot } from './VideoMediaSlot';

const LINKABLE_PROJECT_SLOTS: ReadonlySet<AssetSlotKey> = new Set([
  'project-01',
  'project-02',
  'project-03',
]);

export interface SessionVideoEntry {
  url: string;
  name: string;
}

interface ProjectModalProps {
  project: PortfolioProject | null;
  totalProjects: number;
  customAssets: CustomAssetsMap;
  videoLinks: VideoLinksMap;
  projectLinks: ProjectLinksMap;
  sessionVideos: Partial<Record<AssetSlotKey, SessionVideoEntry>>;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onReplaceAsset: (slotKey: AssetSlotKey, dataUrl: string) => void;
  onResetAsset: (slotKey: AssetSlotKey) => void;
  onSaveVideoUrl: (slotKey: AssetSlotKey, url: string) => void;
  onClearVideoUrl: (slotKey: AssetSlotKey) => void;
  onSaveProjectLink: (slotKey: AssetSlotKey, url: string) => void;
  onClearProjectLink: (slotKey: AssetSlotKey) => void;
  onUploadLocalVideo: (slotKey: AssetSlotKey, file: File) => void;
  onClearLocalVideo: (slotKey: AssetSlotKey) => void;
}

export function ProjectModal({
  project,
  totalProjects,
  customAssets,
  videoLinks,
  projectLinks,
  sessionVideos,
  onClose,
  onNavigate,
  onReplaceAsset,
  onResetAsset,
  onSaveVideoUrl,
  onClearVideoUrl,
  onSaveProjectLink,
  onClearProjectLink,
  onUploadLocalVideo,
  onClearLocalVideo,
}: ProjectModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [expanded, setExpanded] = useState(false);
  const [linkDraft, setLinkDraft] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);

  const savedProjectLink = project
    ? (projectLinks[project.imageSlotKey] ?? '')
    : '';

  useEffect(() => {
    if (!project) return;
    setUploadError(null);
    setExpanded(false);
    setLinkDraft(savedProjectLink);
    setLinkError(null);
    closeButtonRef.current?.focus();
  }, [project, savedProjectLink]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (expanded) {
          setExpanded(false);
        } else {
          onClose();
        }
      } else if (!expanded && event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (!expanded && event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, expanded, onClose, onNavigate]);

  if (!project) return null;

  const media = resolveAssetUrl(
    project.imageSlotKey,
    project.defaultImage,
    customAssets
  );
  const supportsOriginalLink = LINKABLE_PROJECT_SLOTS.has(project.imageSlotKey);
  const validProjectLink = supportsOriginalLink
    ? normalizeExternalUrl(savedProjectLink)
    : null;

  const handleSaveOriginalLink = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = linkDraft.trim();
    if (!trimmed) {
      setLinkError(null);
      onClearProjectLink(project.imageSlotKey);
      return;
    }
    const normalized = normalizeExternalUrl(trimmed);
    if (!normalized) {
      setLinkError(
        'Enter a valid link (e.g. Google Drive, Behance, Instagram, Canva, or website URL).'
      );
      return;
    }
    setLinkError(null);
    onSaveProjectLink(project.imageSlotKey, normalized);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      setUploadError(null);
      const dataUrl = await readFileAsOptimizedDataUrl(file);
      onReplaceAsset(project.imageSlotKey, dataUrl);
      setFitMode('contain');
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to load image file.'
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="screen-only-modal fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-[1160px] flex-col overflow-hidden border border-[#111111] bg-white">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#e8e8e8] px-6 py-4 md:px-8">
          <div className="flex items-center gap-3 font-mono text-[12px] tracking-[0.06em] uppercase text-[#555555] swiss-tabular">
            <span>
              {project.index} / {String(totalProjects).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.categoryLabel}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#e8e8e8] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto px-6 py-8 md:px-10 md:py-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Media Column (Video Player/Link Slot OR Swiss Gallery Image) */}
            {project.categoryId === 'video-content' ? (
              <VideoMediaSlot
                project={project}
                thumbnailSrc={media.src}
                isCustomThumbnail={media.isCustom}
                savedVideoUrl={videoLinks[project.imageSlotKey] ?? ''}
                sessionVideoUrl={sessionVideos[project.imageSlotKey]?.url ?? null}
                sessionVideoName={
                  sessionVideos[project.imageSlotKey]?.name ?? null
                }
                onSaveVideoUrl={onSaveVideoUrl}
                onClearVideoUrl={onClearVideoUrl}
                onUploadLocalVideo={onUploadLocalVideo}
                onClearLocalVideo={onClearLocalVideo}
                onReplaceThumbnail={onReplaceAsset}
                onResetThumbnail={onResetAsset}
              />
            ) : (
            <div className="lg:col-span-6 lg:sticky lg:top-0">
              <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                <span className="swiss-tabular truncate">
                  Plate {project.index} · {media.isCustom ? 'Original Artwork' : 'Placeholder'}
                </span>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setFitMode((curr) => (curr === 'cover' ? 'contain' : 'cover'))
                    }
                    className="transition-colors hover:text-[#111111] cursor-pointer"
                  >
                    {fitMode === 'cover' ? 'Fit Full' : 'Fill Frame'}
                  </button>
                  <span aria-hidden="true" className="text-[#e8e8e8]">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    aria-label="Expand image preview"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#111111] cursor-pointer"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Expand</span>
                  </button>
                </div>
              </div>

              {/* Gallery Mat Container */}
              <div className="group relative border border-[#e8e8e8] bg-[#f7f7f7] p-3 md:p-4">
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  aria-label={`Inspect ${project.title} image at full size`}
                  className="block w-full cursor-zoom-in text-left"
                >
                  <AssetImage
                    src={media.src}
                    alt={project.imageAlt}
                    grayscale={!media.isCustom}
                    fitMode={fitMode}
                    fallbackTitle={project.title}
                    containerClassName={
                      supportsOriginalLink
                        ? 'aspect-[4/5] w-full max-w-[380px] mx-auto border border-[#e8e8e8] bg-white'
                        : 'aspect-[4/3] w-full border border-[#e8e8e8] bg-white'
                    }
                    className="contrast-[1.08] group-hover:scale-[1.02]"
                  />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#e8e8e8] pb-4">
                <p className="max-w-[36ch] text-[12px] leading-relaxed text-[#555555]">
                  {media.isCustom
                    ? 'Displaying uploaded original project image (saved locally in this browser).'
                    : project.placeholderNote}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-2 border border-[#111111] px-3 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{media.isCustom ? 'Swap Image' : 'Replace Plate'}</span>
                  </button>
                  {media.isCustom && (
                    <button
                      type="button"
                      onClick={() => {
                        onResetAsset(project.imageSlotKey);
                        setFitMode('cover');
                      }}
                      aria-label="Restore placeholder image"
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#e8e8e8] px-3 py-1.5 text-[12px] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
              {uploadError && (
                <p className="mt-2 text-[12px] text-[#111111] underline">
                  {uploadError}
                </p>
              )}

              {supportsOriginalLink && (
                <form
                  onSubmit={handleSaveOriginalLink}
                  className="mt-4 border-b border-[#e8e8e8] pb-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`project-link-${project.id}`}
                      className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555]"
                    >
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Original Work Link</span>
                    </label>
                    {validProjectLink && (
                      <a
                        href={validProjectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tracking-[0.06em] uppercase text-[#111111] underline transition-opacity hover:opacity-65"
                      >
                        <span>Open Original</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <input
                      id={`project-link-${project.id}`}
                      type="text"
                      value={linkDraft}
                      onChange={(e) => {
                        setLinkDraft(e.target.value);
                        if (linkError) setLinkError(null);
                      }}
                      placeholder="https://drive.google.com/... or https://instagram.com/..."
                      className="min-w-0 flex-1 border border-[#e8e8e8] bg-white px-3 py-2 text-[13px] text-[#111111] placeholder:text-[#555555]/60 focus:border-[#111111] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center border border-[#111111] bg-[#111111] px-4 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#111111] cursor-pointer"
                    >
                      Save Link
                    </button>
                    {validProjectLink && (
                      <button
                        type="button"
                        onClick={() => {
                          onClearProjectLink(project.imageSlotKey);
                          setLinkDraft('');
                          setLinkError(null);
                        }}
                        aria-label="Remove original work link"
                        className="inline-flex min-h-[38px] w-[38px] shrink-0 items-center justify-center border border-[#e8e8e8] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {linkError && (
                    <p className="mt-1.5 text-[12px] text-[#111111] underline">
                      {linkError}
                    </p>
                  )}
                  <p className="mt-2 text-[12px] leading-relaxed text-[#555555]">
                    {validProjectLink
                      ? 'Saved locally in this browser. Visitors can click View Original on the card, here, and in the A4 PDF.'
                      : 'Add a link (Google Drive, Instagram, Behance, Canva, etc.) so visitors can view the original work directly.'}
                  </p>
                </form>
              )}

              <p className="mt-4 font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555]">
                {project.sourceContext}
              </p>
            </div>
            )}

            {/* Right Structured Case Study Brief */}
            <div className="lg:col-span-6">
              <h2
                id="project-modal-title"
                className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#111111] text-balance"
              >
                {project.title}
              </h2>

              <dl className="mt-8 divide-y divide-[#e8e8e8] border-y border-[#e8e8e8]">
                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                    Project Overview
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.65] text-[#111111]">
                    {project.overview}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                    Objective
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.65] text-[#555555]">
                    {project.objective}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                    My Role
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.65] text-[#111111]">
                    {project.role}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                    Creative Approach
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.65] text-[#555555]">
                    {project.creativeApproach}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                    Final Deliverables
                  </dt>
                  <dd className="mt-2">
                    <ul className="space-y-1.5 text-[14px] text-[#111111]">
                      {project.deliverables.map((item, idx) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span className="font-mono text-[11px] text-[#555555] swiss-tabular">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Modal Footer Traversal */}
        <div className="flex items-center justify-between border-t border-[#e8e8e8] bg-white px-6 py-4 md:px-8">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[13px] font-medium text-[#111111] transition-opacity hover:opacity-65 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span>Previous Project</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[13px] font-medium text-[#111111] transition-opacity hover:opacity-65 cursor-pointer"
          >
            <span>Next Project</span>
            <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox View for Inspecting Artwork */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen preview: ${project.title}`}
          className="fixed inset-0 z-[60] flex flex-col bg-[#111111]/95 p-4 md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setExpanded(false);
            }
          }}
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4 text-white">
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/80">
              <span>Plate {project.index}</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>{project.title}</span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close fullscreen preview"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111111] cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex flex-1 items-center justify-center overflow-hidden py-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setExpanded(false);
              }
            }}
          >
            <img
              src={media.src}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className={`max-h-full max-w-full border border-white/15 bg-white object-contain ${
                !media.isCustom ? 'grayscale contrast-[1.08]' : ''
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
