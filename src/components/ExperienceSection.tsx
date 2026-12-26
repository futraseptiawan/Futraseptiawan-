import { useRef, useState } from 'react';
import {
  ExternalLink,
  Link2,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_EXPERIENCE_DESIGN_PLATES,
  PROFESSIONAL_EXPERIENCES,
} from '../data/portfolioData';
import type { ExperienceDesignsMap } from '../types/portfolio';
import { readFileAsOptimizedDataUrl } from '../utils/imageUpload';
import { normalizeExternalUrl } from '../utils/portfolioLogic';
import { AssetImage } from './AssetImage';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  experienceDesigns: ExperienceDesignsMap;
  onUpdateDesignImage: (slotKey: string, dataUrl: string) => void;
  onResetDesignImage: (slotKey: string) => void;
  onSaveDesignLink: (slotKey: string, url: string) => void;
  onClearDesignLink: (slotKey: string) => void;
}

export function ExperienceSection({
  experienceDesigns,
  onUpdateDesignImage,
  onResetDesignImage,
  onSaveDesignLink,
  onClearDesignLink,
}: ExperienceSectionProps) {
  const [editingSlotKey, setEditingSlotKey] = useState<string | null>(null);
  const [linkDraft, setLinkDraft] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const openLinkEditor = (slotKey: string, currentLink: string) => {
    if (editingSlotKey === slotKey) {
      setEditingSlotKey(null);
      setLinkError(null);
      return;
    }
    setEditingSlotKey(slotKey);
    setLinkDraft(currentLink);
    setLinkError(null);
  };

  const handleSaveLink = (event: React.FormEvent, slotKey: string) => {
    event.preventDefault();
    const trimmed = linkDraft.trim();
    if (!trimmed) {
      onClearDesignLink(slotKey);
      setEditingSlotKey(null);
      setLinkError(null);
      return;
    }
    const normalized = normalizeExternalUrl(trimmed);
    if (!normalized) {
      setLinkError('Enter a valid URL (Drive, Instagram, Behance, etc.).');
      return;
    }
    onSaveDesignLink(slotKey, normalized);
    setEditingSlotKey(null);
    setLinkError(null);
  };

  const handleImageChange = async (
    slotKey: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      setUploadErrors((prev) => {
        const next = { ...prev };
        delete next[slotKey];
        return next;
      });
      const dataUrl = await readFileAsOptimizedDataUrl(file);
      onUpdateDesignImage(slotKey, dataUrl);
    } catch (err) {
      setUploadErrors((prev) => ({
        ...prev,
        [slotKey]:
          err instanceof Error ? err.message : 'Unable to load image file.',
      }));
    }
  };

  return (
    <section
      id="experience"
      className="border-b border-[#e8e8e8] bg-white py-20 md:py-28 lg:py-32"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <Reveal className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
              04 · Professional Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-[#111111]"
            >
              Experience
            </h2>
          </div>
          <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[#555555] lg:col-span-5 lg:col-start-8">
            Practical work across commercial café communication and public
            institution social media administration. No dates or metrics are
            fabricated.
          </p>
        </Reveal>
        <Reveal variant="line" className="h-px w-full bg-[#111111]" />

        {/* Distinct Experience Entries */}
        <div className="divide-y divide-[#111111]">
          {PROFESSIONAL_EXPERIENCES.map((exp) => {
            const plates = DEFAULT_EXPERIENCE_DESIGN_PLATES[exp.id] ?? [];

            return (
              <article
                key={exp.id}
                className="grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-12"
              >
                {/* Heading Column */}
                <Reveal index={0} className="lg:col-span-5">
                  <div className="flex flex-col gap-1 font-mono text-[12px] tracking-[0.08em] uppercase text-[#555555] swiss-tabular">
                    <span className="shrink-0">Experience {exp.index}</span>
                    <span>{exp.contextNote}</span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.04] font-bold tracking-[-0.03em] text-[#111111] text-balance">
                    {exp.organization}
                  </h3>

                  <p className="mt-3 text-[16px] font-medium text-[#111111]">
                    Role: {exp.role}
                  </p>
                </Reveal>

                {/* Responsibilities Column */}
                <Reveal
                  index={1}
                  className="border-t border-[#e8e8e8] pt-6 lg:col-span-7 lg:border-t-0 lg:pt-0"
                >
                  <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                    Responsibilities Performed
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-3 border-b border-[#e8e8e8] py-3 text-[14px] leading-[1.5] text-[#111111]"
                      >
                        <span className="font-mono text-[11px] text-[#555555] swiss-tabular">
                          {String(rIdx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {/* 3 Linked Design Results Row (1080x1350 / 4:5 portrait) */}
                {plates.length > 0 && (
                  <div className="border-t border-[#e8e8e8] pt-8 lg:col-span-12">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
                      <span className="swiss-tabular">
                        Design Results · 0{plates.length}
                      </span>
                      <span>1080 × 1350 · Click image to view or link</span>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-10">
                      {plates.map((plate, plateIdx) => {
                        const slotData = experienceDesigns[plate.slotKey];
                        const customImage = slotData?.image;
                        const rawLink = slotData?.link ?? '';
                        const validLink = normalizeExternalUrl(rawLink);
                        const imageSrc = customImage || plate.defaultImage;
                        const isEditing = editingSlotKey === plate.slotKey;
                        const uploadError = uploadErrors[plate.slotKey];

                        return (
                          <Reveal
                            key={plate.slotKey}
                            index={plateIdx}
                            stepMs={80}
                            className="flex flex-col"
                          >
                            <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.06em] uppercase text-[#555555]">
                              <span className="swiss-tabular">
                                Design {plate.index}
                              </span>
                              <span>
                                {customImage ? 'Original' : '1080×1350'}
                              </span>
                            </div>

                            {validLink ? (
                              <a
                                href={validLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${exp.organization} design ${plate.index}`}
                                className="group relative block aspect-[4/5] w-full overflow-hidden border border-[#e8e8e8] bg-[#f7f7f7]"
                              >
                                <AssetImage
                                  src={imageSrc}
                                  alt={plate.alt}
                                  grayscale={!customImage}
                                  containerClassName="h-full w-full"
                                  className="group-hover:scale-[1.02]"
                                />
                                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 bg-[#111111]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase text-white transition-colors group-hover:bg-[#111111]">
                                  <span>Open</span>
                                  <ExternalLink
                                    className="h-2.5 w-2.5"
                                    aria-hidden="true"
                                  />
                                </span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  openLinkEditor(plate.slotKey, rawLink)
                                }
                                aria-label={`Add link for ${exp.organization} design ${plate.index}`}
                                className="group relative block aspect-[4/5] w-full overflow-hidden border border-[#e8e8e8] bg-[#f7f7f7] text-left cursor-pointer"
                              >
                                <AssetImage
                                  src={imageSrc}
                                  alt={plate.alt}
                                  grayscale={!customImage}
                                  containerClassName="h-full w-full"
                                  className="group-hover:scale-[1.02]"
                                />
                                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 bg-white/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase text-[#111111]">
                                  <Link2
                                    className="h-2.5 w-2.5"
                                    aria-hidden="true"
                                  />
                                  <span>Add Link</span>
                                </span>
                              </button>
                            )}

                            {/* Minimal Editorial Action Line */}
                            <div className="mt-3 flex items-center justify-between gap-2 border-b border-[#e8e8e8] pb-2.5">
                              {validLink ? (
                                <a
                                  href={validLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-w-0 items-center gap-1 font-mono text-[11px] tracking-[0.04em] uppercase text-[#111111] transition-opacity hover:opacity-60"
                                >
                                  <span className="truncate">Open Link</span>
                                  <ExternalLink
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openLinkEditor(plate.slotKey, rawLink)
                                  }
                                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.04em] uppercase text-[#555555] transition-colors hover:text-[#111111] cursor-pointer"
                                >
                                  <Link2
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Add Link</span>
                                </button>
                              )}

                              <div className="flex shrink-0 items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openLinkEditor(plate.slotKey, rawLink)
                                  }
                                  aria-label={`Edit link for design ${plate.index}`}
                                  title="Edit link"
                                  className={`inline-flex h-7 w-7 items-center justify-center transition-colors cursor-pointer ${
                                    isEditing
                                      ? 'bg-[#111111] text-white'
                                      : 'text-[#555555] hover:text-[#111111]'
                                  }`}
                                >
                                  <Link2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>

                                <input
                                  ref={(el) => {
                                    fileInputsRef.current[plate.slotKey] = el;
                                  }}
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleImageChange(plate.slotKey, e)
                                  }
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    fileInputsRef.current[
                                      plate.slotKey
                                    ]?.click()
                                  }
                                  aria-label={`Upload image for design ${plate.index}`}
                                  title="Upload image"
                                  className="inline-flex h-7 w-7 items-center justify-center text-[#555555] transition-colors hover:text-[#111111] cursor-pointer"
                                >
                                  <Upload
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>

                                {customImage && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onResetDesignImage(plate.slotKey)
                                    }
                                    aria-label={`Reset image for design ${plate.index}`}
                                    title="Reset image"
                                    className="inline-flex h-7 w-7 items-center justify-center text-[#555555] transition-colors hover:text-[#111111] cursor-pointer"
                                  >
                                    <RotateCcw
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </button>
                                )}
                              </div>
                            </div>

                            {uploadError && (
                              <p className="mt-1.5 text-[11px] text-[#111111] underline">
                                {uploadError}
                              </p>
                            )}

                            {/* Inline Link Form */}
                            {isEditing && (
                              <form
                                onSubmit={(e) =>
                                  handleSaveLink(e, plate.slotKey)
                                }
                                className="mt-2.5 flex flex-col gap-2"
                              >
                                <input
                                  type="text"
                                  value={linkDraft}
                                  onChange={(e) => {
                                    setLinkDraft(e.target.value);
                                    if (linkError) setLinkError(null);
                                  }}
                                  placeholder="https://drive.google.com/..."
                                  aria-label={`Design ${plate.index} URL`}
                                  className="w-full border border-[#111111] bg-white px-2.5 py-1.5 text-[12px] text-[#111111] placeholder:text-[#555555]/60 focus:outline-none"
                                />
                                {linkError && (
                                  <p className="text-[11px] text-[#111111] underline">
                                    {linkError}
                                  </p>
                                )}
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="submit"
                                    className="flex-1 border border-[#111111] bg-[#111111] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-white transition-colors hover:bg-white hover:text-[#111111] cursor-pointer"
                                  >
                                    Save Link
                                  </button>
                                  {validLink && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onClearDesignLink(plate.slotKey);
                                        setLinkDraft('');
                                        setEditingSlotKey(null);
                                      }}
                                      aria-label={`Remove link for design ${plate.index}`}
                                      className="inline-flex h-[29px] w-[29px] items-center justify-center border border-[#e8e8e8] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                                    >
                                      <Trash2
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingSlotKey(null);
                                      setLinkError(null);
                                    }}
                                    className="border border-[#e8e8e8] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </form>
                            )}
                          </Reveal>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
