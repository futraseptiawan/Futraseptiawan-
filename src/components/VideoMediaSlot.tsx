import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Image as ImageIcon,
  Link2,
  Play,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type { AssetSlotKey, PortfolioProject } from '../types/portfolio';
import { readFileAsOptimizedDataUrl } from '../utils/imageUpload';
import { parseVideoUrl } from '../utils/videoHelpers';
import { AssetImage } from './AssetImage';

interface VideoMediaSlotProps {
  project: PortfolioProject;
  thumbnailSrc: string;
  isCustomThumbnail: boolean;
  savedVideoUrl: string;
  sessionVideoUrl: string | null;
  sessionVideoName: string | null;
  onSaveVideoUrl: (slotKey: AssetSlotKey, url: string) => void;
  onClearVideoUrl: (slotKey: AssetSlotKey) => void;
  onUploadLocalVideo: (slotKey: AssetSlotKey, file: File) => void;
  onClearLocalVideo: (slotKey: AssetSlotKey) => void;
  onReplaceThumbnail: (slotKey: AssetSlotKey, dataUrl: string) => void;
  onResetThumbnail: (slotKey: AssetSlotKey) => void;
}

export function VideoMediaSlot({
  project,
  thumbnailSrc,
  isCustomThumbnail,
  savedVideoUrl,
  sessionVideoUrl,
  sessionVideoName,
  onSaveVideoUrl,
  onClearVideoUrl,
  onUploadLocalVideo,
  onClearLocalVideo,
  onReplaceThumbnail,
  onResetThumbnail,
}: VideoMediaSlotProps) {
  const [linkDraft, setLinkDraft] = useState(savedVideoUrl);
  const [linkError, setLinkError] = useState<string | null>(null);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [playingEmbed, setPlayingEmbed] = useState(false);

  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const thumbInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setLinkDraft(savedVideoUrl);
    setLinkError(null);
    setMediaError(null);
    setPlayingEmbed(false);
  }, [project.id, savedVideoUrl]);

  const parsed = savedVideoUrl ? parseVideoUrl(savedVideoUrl) : null;
  const hasValidLink = Boolean(parsed && parsed.kind !== 'invalid');
  const effectiveThumbnail =
    !isCustomThumbnail && parsed?.autoThumbnailUrl
      ? parsed.autoThumbnailUrl
      : thumbnailSrc;

  const isDirectLink = parsed?.kind === 'direct';
  const isEmbeddable = parsed?.kind === 'youtube' || parsed?.kind === 'vimeo';

  const handleSaveLink = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = linkDraft.trim();
    if (!trimmed) {
      setLinkError(null);
      onClearVideoUrl(project.imageSlotKey);
      return;
    }
    const check = parseVideoUrl(trimmed);
    if (check.kind === 'invalid') {
      setLinkError(
        'Enter a valid video link (YouTube, Vimeo, Instagram Reel, TikTok, Drive, or .mp4).'
      );
      return;
    }
    setLinkError(null);
    setPlayingEmbed(false);
    onSaveVideoUrl(project.imageSlotKey, check.url);
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setMediaError('Please select a valid video file (.mp4, .webm, or .mov).');
      return;
    }
    setMediaError(null);
    setPlayingEmbed(false);
    onUploadLocalVideo(project.imageSlotKey, file);
  };

  const handleThumbChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setMediaError(null);
      const dataUrl = await readFileAsOptimizedDataUrl(file);
      onReplaceThumbnail(project.imageSlotKey, dataUrl);
    } catch (err) {
      setMediaError(
        err instanceof Error ? err.message : 'Unable to load thumbnail image.'
      );
    }
  };

  const statusLabel = sessionVideoUrl
    ? 'Local Video Preview'
    : hasValidLink && parsed
      ? parsed.platformLabel
      : 'Video Placeholder';

  return (
    <div className="lg:col-span-6 lg:sticky lg:top-0">
      <div className="mb-2.5 flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
        <span className="swiss-tabular truncate">
          Plate {project.index} · {statusLabel}
        </span>
        {hasValidLink && parsed && (
          <a
            href={parsed.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-[#111111] transition-opacity hover:opacity-65"
          >
            <span>Open Link</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Gallery Mat Video Stage */}
      <div className="border border-[#e8e8e8] bg-[#f7f7f7] p-3 md:p-4">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#e8e8e8] bg-[#111111]">
          {sessionVideoUrl ? (
            <video
              key={sessionVideoUrl}
              src={sessionVideoUrl}
              poster={effectiveThumbnail}
              controls
              playsInline
              className="h-full w-full bg-[#111111] object-contain"
            />
          ) : isDirectLink && parsed ? (
            <video
              key={parsed.url}
              src={parsed.url}
              poster={effectiveThumbnail}
              controls
              playsInline
              className="h-full w-full bg-[#111111] object-contain"
            />
          ) : isEmbeddable && playingEmbed && parsed?.embedUrl ? (
            <iframe
              src={`${parsed.embedUrl}&autoplay=1`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <div className="group relative h-full w-full">
              <AssetImage
                src={effectiveThumbnail}
                alt={project.imageAlt}
                grayscale={!isCustomThumbnail && !parsed?.autoThumbnailUrl}
                fallbackTitle="Video Thumbnail"
                containerClassName="h-full w-full bg-[#111111]"
                className="group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-white">
                {isEmbeddable ? (
                  <button
                    type="button"
                    onClick={() => setPlayingEmbed(true)}
                    aria-label={`Play ${parsed?.platformLabel} video`}
                    className="inline-flex h-14 w-14 items-center justify-center border border-white bg-[#111111]/85 text-white transition-colors hover:bg-white hover:text-[#111111] cursor-pointer"
                  >
                    <Play className="h-5 w-5 fill-current pl-0.5" aria-hidden="true" />
                  </button>
                ) : hasValidLink && parsed ? (
                  <a
                    href={parsed.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch video on ${parsed.platformLabel}`}
                    className="inline-flex h-14 w-14 items-center justify-center border border-white bg-[#111111]/85 text-white transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    <Play className="h-5 w-5 fill-current pl-0.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    aria-label="Upload video file"
                    className="inline-flex h-14 w-14 items-center justify-center border border-white/80 bg-[#111111]/75 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111111] cursor-pointer"
                  >
                    <Play className="h-5 w-5 fill-current pl-0.5" aria-hidden="true" />
                  </button>
                )}

                <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-white">
                  {sessionVideoUrl
                    ? 'Playing local upload'
                    : hasValidLink && parsed
                      ? isEmbeddable
                        ? `Play ${parsed.platformLabel}`
                        : `Watch on ${parsed.platformLabel} ↗`
                      : 'Add Video Link or Upload Clip'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video Link Form */}
      <form
        onSubmit={handleSaveLink}
        className="mt-4 border-b border-[#e8e8e8] pb-4"
      >
        <label
          htmlFor={`video-link-${project.id}`}
          className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#555555]"
        >
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Video Link (YouTube, Vimeo, IG Reel, TikTok, Drive, .mp4)</span>
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id={`video-link-${project.id}`}
            type="text"
            value={linkDraft}
            onChange={(e) => {
              setLinkDraft(e.target.value);
              if (linkError) setLinkError(null);
            }}
            placeholder="https://youtube.com/watch?v=... or https://instagram.com/reel/..."
            className="min-w-0 flex-1 border border-[#e8e8e8] bg-white px-3 py-2 text-[13px] text-[#111111] placeholder:text-[#555555]/60 focus:border-[#111111] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center border border-[#111111] bg-[#111111] px-4 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            Save Link
          </button>
        </div>
        {linkError && (
          <p className="mt-1.5 text-[12px] text-[#111111] underline">
            {linkError}
          </p>
        )}
      </form>

      {/* Local Video Upload & Custom Thumbnail Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-b border-[#e8e8e8] pb-4">
        <input
          ref={videoInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime,video/*"
          className="hidden"
          onChange={handleVideoFileChange}
        />
        <button
          type="button"
          onClick={() => videoInputRef.current?.click()}
          className="inline-flex min-h-[38px] items-center gap-2 border border-[#111111] px-3 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{sessionVideoUrl ? 'Swap Video' : 'Upload Video'}</span>
        </button>

        <input
          ref={thumbInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleThumbChange}
        />
        <button
          type="button"
          onClick={() => thumbInputRef.current?.click()}
          className="inline-flex min-h-[38px] items-center gap-2 border border-[#e8e8e8] px-3 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#111111] cursor-pointer"
        >
          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isCustomThumbnail ? 'Swap Thumbnail' : 'Set Thumbnail'}</span>
        </button>

        {(sessionVideoUrl || hasValidLink) && (
          <button
            type="button"
            onClick={() => {
              if (sessionVideoUrl) {
                onClearLocalVideo(project.imageSlotKey);
              }
              if (hasValidLink) {
                onClearVideoUrl(project.imageSlotKey);
                setLinkDraft('');
              }
              setPlayingEmbed(false);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#e8e8e8] px-3 py-1.5 text-[12px] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove Video</span>
          </button>
        )}

        {isCustomThumbnail && (
          <button
            type="button"
            onClick={() => onResetThumbnail(project.imageSlotKey)}
            aria-label="Reset video thumbnail"
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#e8e8e8] px-3 py-1.5 text-[12px] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Thumb</span>
          </button>
        )}
      </div>

      {mediaError && (
        <p className="mt-2 text-[12px] text-[#111111] underline">
          {mediaError}
        </p>
      )}

      <p className="mt-3 text-[12px] leading-relaxed text-[#555555]">
        {sessionVideoUrl
          ? `Playing local file "${sessionVideoName ?? 'uploaded video'}" (this session only). Add a video link above so it stays saved after reload and appears in your A4 PDF.`
          : hasValidLink
            ? 'Video link saved locally in this browser and referenced on page 10 of the A4 PDF portfolio.'
            : 'Paste a video link (saved in this browser & A4 PDF) or upload an .mp4/.webm/.mov clip to preview right here.'}
      </p>
    </div>
  );
}
