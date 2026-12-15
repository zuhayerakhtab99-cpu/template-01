import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ImageSlotProps {
  image: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  children?: ReactNode;
}

export function ImageSlot({
  image,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  children,
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [image]);

  return (
    <div className={`ph ${loaded ? 'is-loaded' : ''} ${className}`.trim()}>
      <div className="ph-tint" aria-hidden="true">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 8h16M4 16h16M8 4v16M16 4v16" />
        </svg>
      </div>
      {!failed && (
        <img
          ref={imgRef}
          src={`/images/${image}`}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          className={`${loaded ? 'is-visible' : ''} ${imgClassName}`.trim()}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {children}
    </div>
  );
}
