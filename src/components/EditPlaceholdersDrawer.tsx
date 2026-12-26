import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import {
  CONTACT_FIELD_META,
  PORTFOLIO_IDENTITY,
  SELECTED_PROJECTS,
} from '../data/portfolioData';
import type {
  AssetSlotKey,
  ContactInfo,
  CustomAssetsMap,
} from '../types/portfolio';
import { readFileAsOptimizedDataUrl } from '../utils/imageUpload';

interface EditPlaceholdersDrawerProps {
  open: boolean;
  contact: ContactInfo;
  customAssets: CustomAssetsMap;
  onClose: () => void;
  onChangeContact: (field: keyof ContactInfo, value: string) => void;
  onReplaceAsset: (slotKey: AssetSlotKey, dataUrl: string) => void;
  onResetAsset: (slotKey: AssetSlotKey) => void;
  onResetAll: () => void;
}

const ASSET_SLOTS: Array<{ key: AssetSlotKey; label: string }> = [
  { key: 'portrait', label: 'Hero Portrait Placeholder' },
  ...SELECTED_PROJECTS.map((project) => ({
    key: project.imageSlotKey,
    label: `${project.index} · ${project.categoryLabel}`,
  })),
];

export function EditPlaceholdersDrawer({
  open,
  contact,
  customAssets,
  onClose,
  onChangeContact,
  onReplaceAsset,
  onResetAsset,
  onResetAll,
}: EditPlaceholdersDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setUploadError(null);
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleUpload = async (
    slotKey: AssetSlotKey,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      setUploadError(null);
      const dataUrl = await readFileAsOptimizedDataUrl(file);
      onReplaceAsset(slotKey, dataUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to upload image.'
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drawer-title"
      className="screen-only-modal fixed inset-0 z-50 flex justify-end bg-black/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-[480px] flex-col border-l border-[#111111] bg-white">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#e8e8e8] px-6 py-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#555555]">
              {PORTFOLIO_IDENTITY.wordmark} Studio Prep
            </p>
            <h2
              id="customize-drawer-title"
              className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em] text-[#111111]"
            >
              Edit Placeholders
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close placeholder editor"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#e8e8e8] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="text-[13px] leading-[1.6] text-[#555555]">
            Insert your real contact details and original artwork to update both
            the website and the A4 landscape PDF portfolio. Changes are saved
            locally in this browser.
          </p>

          {/* Contact Information Inputs */}
          <div className="mt-8 border-t border-[#111111] pt-6">
            <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]">
              Contact Details
            </h3>
            <div className="mt-4 space-y-5">
              {CONTACT_FIELD_META.map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`contact-input-${field.key}`}
                    className="block text-[12px] font-medium text-[#111111]"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`contact-input-${field.key}`}
                    type="text"
                    value={contact[field.key]}
                    placeholder={field.inputPlaceholder}
                    onChange={(e) => onChangeContact(field.key, e.target.value)}
                    className="mt-1.5 w-full border border-[#e8e8e8] bg-white px-3 py-2.5 text-[14px] text-[#111111] placeholder:text-[#555555]/60 focus:border-[#111111] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Original Asset Replacements */}
          <div className="mt-10 border-t border-[#111111] pt-6">
            <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]">
              Original Visual Assets
            </h3>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#555555]">
              Replace monochrome placeholder plates with your own portrait,
              Baizan Koffie visuals, Kejaksaan documentation, and project files.
            </p>
            {uploadError && (
              <p className="mt-2 text-[12px] text-[#111111] underline">
                {uploadError}
              </p>
            )}

            <ul className="mt-4 divide-y divide-[#e8e8e8] border-y border-[#e8e8e8]">
              {ASSET_SLOTS.map((slot) => {
                const isCustom = Boolean(customAssets[slot.key]);
                return (
                  <li
                    key={slot.key}
                    className="flex items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-[#111111]">
                        {slot.label}
                      </p>
                      <p className="text-[11px] text-[#555555]">
                        {isCustom ? 'Custom image uploaded' : 'Placeholder plate'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <label className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#111111] px-2.5 py-1 text-[11px] font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer">
                        <Upload className="h-3 w-3" aria-hidden="true" />
                        <span>{isCustom ? 'Swap' : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handleUpload(slot.key, e)}
                        />
                      </label>
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => onResetAsset(slot.key)}
                          aria-label={`Reset ${slot.label} to placeholder`}
                          className="inline-flex h-[34px] w-[34px] items-center justify-center border border-[#e8e8e8] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="flex items-center justify-between border-t border-[#e8e8e8] px-6 py-4">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex min-h-[40px] items-center gap-2 text-[12px] font-medium text-[#555555] transition-colors hover:text-[#111111] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset All</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center border border-[#111111] bg-[#111111] px-5 py-2 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
