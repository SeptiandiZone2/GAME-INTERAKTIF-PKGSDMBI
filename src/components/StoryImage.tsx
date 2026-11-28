import { useState } from 'react';

interface StoryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function StoryImage({
  src,
  alt,
  className = '',
  fallbackIcon = '🏝️',
  fallbackLabel,
}: StoryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-emerald-50 to-amber-100 text-slate-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-5xl" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="mt-2 font-display text-base font-semibold text-slate-700">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
