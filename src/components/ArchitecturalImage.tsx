import { useState } from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#E7E6E0] text-[#52565E] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-50"
        >
          <rect x="6" y="10" width="36" height="28" stroke="currentColor" strokeWidth="1.25" />
          <line x1="6" y1="28" x2="42" y2="28" stroke="currentColor" strokeWidth="1.25" />
          <line x1="18" y1="10" x2="18" y2="38" stroke="currentColor" strokeWidth="1.25" />
          <path d="M18 28L30 16L42 28" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="text-xs font-medium tracking-wide text-center px-4">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
