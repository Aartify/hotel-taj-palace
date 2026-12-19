import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  cursorLabel?: string;
  priority?: boolean;
  caption?: string;
  captionClassName?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = 'w-full h-full',
  containerClassName = '',
  objectPosition = 'object-center',
  cursorLabel = 'EXPLORE',
  priority = false,
  caption,
  captionClassName = 'font-label text-label-lg uppercase text-gold-ink mt-3',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={containerClassName}>
      <div
        className="overflow-hidden bg-light-surface-container relative"
        data-cursor-label={cursorLabel}
      >
        {hasError ? (
          <div
            role="img"
            aria-label={alt}
            className={`${className} bg-deep-lake-blue/90 border border-champagne-gold/30 flex flex-col items-center justify-center p-8 text-center text-ivory-marble`}
          >
            <span className="font-label text-label-sm uppercase text-champagne-gold tracking-[0.2em]">
              Taj Lake Palace · Udaipur
            </span>
            <span className="font-display text-headline-sm mt-2 text-ivory-marble/90">
              {alt}
            </span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setHasError(true)}
            className={`${className} object-cover ${objectPosition} transition-transform duration-image-scale ease-image-scale hover:scale-105 will-change-transform`}
          />
        )}
      </div>
      {caption ? <figcaption className={captionClassName}>{caption}</figcaption> : null}
    </figure>
  );
};
