import { useState } from 'react';

interface Props {
  name: string;
  alt: string;
  className?: string;
  /** Rendered width hint so the browser picks the smallest adequate file. */
  sizes?: string;
  eager?: boolean;
}

/** Fills its (aspect-ratio controlled) parent, shimmering until the image arrives. */
export function SmartImage({ name, alt, className = '', sizes = '(min-width: 768px) 25vw, 50vw', eager }: Props) {
  const [loaded, setLoaded] = useState<string | null>(null);
  const ready = loaded === name;

  return (
    <span className={`block h-full w-full ${ready ? '' : 'skeleton-shimmer'}`}>
      <img
        key={name}
        src={`/images/${name}-960.webp`}
        srcSet={`/images/${name}-480.webp 480w, /images/${name}-960.webp 960w`}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        ref={(img) => { if (img?.complete) setLoaded(name); }}
        onLoad={() => setLoaded(name)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-image-zoom ease-image-zoom ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </span>
  );
}
