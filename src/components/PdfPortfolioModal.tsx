import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Printer,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  ContactInfo,
  CustomAssetsMap,
  ExperienceDesignsMap,
  ProjectLinksMap,
  VideoLinksMap,
} from '../types/portfolio';
import { clampPageIndex, formatEditorialIndex } from '../utils/portfolioLogic';
import {
  A4_HEIGHT,
  A4_WIDTH,
  buildPdfPages,
  TOTAL_PDF_PAGES,
} from './PdfPortfolioPages';

interface ScaledPdfThumbProps {
  active: boolean;
  children: ReactNode;
}

function ScaledPdfThumb({ active, children }: ScaledPdfThumbProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [thumbScale, setThumbScale] = useState(0.28);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setThumbScale(width / A4_WIDTH);
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden border bg-white transition-colors ${
        active ? 'border-white' : 'border-white/20 group-hover:border-white'
      }`}
      style={{ aspectRatio: '297 / 210' }}
    >
      <div
        className="pointer-events-none origin-top-left"
        style={{
          width: `${A4_WIDTH}px`,
          height: `${A4_HEIGHT}px`,
          transform: `scale(${thumbScale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

interface PdfPortfolioModalProps {
  open: boolean;
  contact: ContactInfo;
  customAssets: CustomAssetsMap;
  videoLinks: VideoLinksMap;
  projectLinks: ProjectLinksMap;
  experienceDesigns: ExperienceDesignsMap;
  onClose: () => void;
  onOpenCustomize: () => void;
}

export function PdfPortfolioModal({
  open,
  contact,
  customAssets,
  videoLinks,
  projectLinks,
  experienceDesigns,
  onClose,
  onOpenCustomize,
}: PdfPortfolioModalProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');
  const [scale, setScale] = useState(0.75);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const pages = useMemo(
    () =>
      buildPdfPages(
        contact,
        customAssets,
        videoLinks,
        projectLinks,
        experienceDesigns
      ),
    [contact, customAssets, videoLinks, projectLinks, experienceDesigns]
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (viewMode === 'single' && event.key === 'ArrowRight') {
        setPageIndex((curr) => clampPageIndex(curr + 1, TOTAL_PDF_PAGES));
      } else if (viewMode === 'single' && event.key === 'ArrowLeft') {
        setPageIndex((curr) => clampPageIndex(curr - 1, TOTAL_PDF_PAGES));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, viewMode]);

  useEffect(() => {
    if (!open || viewMode !== 'single') return;

    const updateScale = () => {
      const el = stageRef.current;
      if (!el) return;
      const availableW = Math.max(280, el.clientWidth - 32);
      const availableH = Math.max(200, el.clientHeight - 32);
      const nextScale = Math.min(availableW / A4_WIDTH, availableH / A4_HEIGHT, 1);
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (stageRef.current) {
      observer.observe(stageRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [open, viewMode]);

  if (!open) return null;

  const activePage = pages[clampPageIndex(pageIndex, pages.length)];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A4 Landscape PDF Portfolio Preview"
      className="screen-only-modal fixed inset-0 z-50 flex flex-col bg-[#111111] text-white"
    >
      {/* Top Viewer Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-4 py-3 md:px-8">
        <div className="flex items-center gap-4">
          <span className="font-display text-[15px] font-bold tracking-[-0.03em]">
            FUTRA.
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.06em] uppercase text-white/70 sm:inline">
            A4 Landscape · 297 × 210 mm
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-white swiss-tabular">
            {formatEditorialIndex(pageIndex + 1)} /{' '}
            {formatEditorialIndex(pages.length)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === 'single' ? 'grid' : 'single'))
            }
            className="inline-flex min-h-[38px] items-center gap-2 border border-white/25 px-3 py-1.5 text-[12px] text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{viewMode === 'single' ? 'All Pages' : 'Single Page'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex min-h-[38px] items-center gap-2 border border-white/25 px-3 py-1.5 text-[12px] text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Edit Placeholders</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[38px] items-center gap-2 border border-white bg-white px-4 py-1.5 text-[12px] font-medium text-[#111111] whitespace-nowrap transition-colors hover:bg-[#e8e8e8] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close PDF portfolio viewer"
            className="inline-flex h-[38px] w-[38px] items-center justify-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Viewer Canvas */}
      {viewMode === 'single' ? (
        <>
          <div
            ref={stageRef}
            className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#1a1a1a] p-4"
          >
            <div
              className="relative shrink-0 shadow-2xl"
              style={{
                width: `${A4_WIDTH * scale}px`,
                height: `${A4_HEIGHT * scale}px`,
              }}
            >
              <div
                style={{
                  width: `${A4_WIDTH}px`,
                  height: `${A4_HEIGHT}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              >
                {activePage.render()}
              </div>
            </div>
          </div>

          {/* Bottom Page Navigation Bar */}
          <div className="flex items-center justify-between border-t border-white/15 px-4 py-3 md:px-8">
            <button
              type="button"
              onClick={() =>
                setPageIndex((curr) => clampPageIndex(curr - 1, pages.length))
              }
              disabled={pageIndex === 0}
              className="inline-flex min-h-[40px] items-center gap-2 border border-white/25 px-4 py-1.5 text-[12px] text-white transition-colors hover:border-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="hidden items-center gap-1 md:flex">
              {pages.map((p, idx) => (
                <button
                  key={p.number}
                  type="button"
                  onClick={() => setPageIndex(idx)}
                  aria-label={`Go to page ${p.number}: ${p.label}`}
                  className={`h-8 min-w-[32px] px-2 font-mono text-[11px] swiss-tabular transition-colors cursor-pointer ${
                    idx === pageIndex
                      ? 'bg-white font-semibold text-[#111111]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {formatEditorialIndex(p.number)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setPageIndex((curr) => clampPageIndex(curr + 1, pages.length))
              }
              disabled={pageIndex === pages.length - 1}
              className="inline-flex min-h-[40px] items-center gap-2 border border-white/25 px-4 py-1.5 text-[12px] text-white transition-colors hover:border-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto bg-[#1a1a1a] p-6 md:p-10">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p, idx) => (
              <button
                key={p.number}
                type="button"
                onClick={() => {
                  setPageIndex(idx);
                  setViewMode('single');
                }}
                className="group flex flex-col items-start text-left cursor-pointer"
              >
                <ScaledPdfThumb active={idx === pageIndex}>
                  {p.render()}
                </ScaledPdfThumb>
                <div className="mt-2.5 flex w-full items-center justify-between font-mono text-[11px] text-white/80">
                  <span className="truncate">{p.label}</span>
                  <span className="swiss-tabular">
                    {formatEditorialIndex(p.number)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
