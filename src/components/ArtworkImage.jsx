import { useEffect, useRef, useState } from 'react';

export default function ArtworkImage({
  src,
  fallback,
  alt,
  placeholderLabel,
  className = '',
  fadeOnLoad = false,
  blurUp = true,
  lazy = false,
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [stage, setStage] = useState('primary');
  const [loaded, setLoaded] = useState(!fadeOnLoad && !blurUp);
  const imgRef = useRef(null);

  useEffect(() => {
    setCurrentSrc(src);
    setStage('primary');
    setLoaded(!fadeOnLoad && !blurUp);
  }, [src, fadeOnLoad, blurUp]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  const handleError = () => {
    if (stage === 'primary' && fallback) {
      setStage('fallback');
      setCurrentSrc(fallback);
    } else if (stage !== 'placeholder') {
      setStage('placeholder');
      setCurrentSrc(
        `https://placehold.co/600x600/1D2D44/FFFFFF?text=${encodeURIComponent(
          placeholderLabel || alt || 'Artwork'
        )}`
      );
      setLoaded(true);
    }
  };

  const transitionStyle = blurUp
    ? {
        filter: loaded ? 'blur(0px)' : 'blur(12px)',
        transform: loaded ? 'scale(1)' : 'scale(1.04)',
        opacity: loaded ? 1 : fadeOnLoad ? 0 : 0.72,
        transition: 'filter 480ms ease-out, transform 480ms ease-out, opacity 360ms ease-out',
      }
    : fadeOnLoad
      ? { opacity: loaded ? 1 : 0 }
      : undefined;

  return (
    <img
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={handleError}
      style={transitionStyle}
      className={className}
    />
  );
}
