import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface AssetImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  grayscale?: boolean;
  fallbackTitle?: string;
  objectPositionClass?: string;
  loading?: 'eager' | 'lazy';
  fitMode?: 'cover' | 'contain';
}

export function AssetImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  grayscale = true,
  fallbackTitle = 'Asset Placeholder',
  objectPositionClass = 'object-center',
  loading = 'lazy',
  fitMode = 'cover',
}: AssetImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#f7f7f7] ${containerClassName}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full ${
            fitMode === 'contain' ? 'object-contain' : 'object-cover'
          } ${objectPositionClass} ${
            grayscale ? 'grayscale contrast-[1.06]' : ''
          } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 border border-[#e8e8e8] bg-[#f7f7f7] p-6 text-center text-[#555555]"
        >
          <ImageIcon className="h-6 w-6 stroke-[1.25] text-[#555555]" aria-hidden="true" />
          <span className="font-mono text-xs tracking-wider uppercase text-[#111111]">
            {fallbackTitle}
          </span>
          <span className="max-w-[26ch] text-xs leading-relaxed text-[#555555]">
            Original visual asset unavailable. Supply project file to display.
          </span>
        </div>
      )}
    </div>
  );
}
