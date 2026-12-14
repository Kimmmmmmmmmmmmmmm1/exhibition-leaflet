import { useEffect, useState } from 'react';

export default function ArtworkImage({
  src,
  fallback,
  alt,
  placeholderLabel,
  className = '',
  fadeOnLoad = false,
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [stage, setStage] = useState('primary');
  const [loaded, setLoaded] = useState(!fadeOnLoad);

  useEffect(() => {
    setCurrentSrc(src);
    setStage('primary');
    setLoaded(!fadeOnLoad);
  }, [src, fadeOnLoad]);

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

  return (
    <img
      src={currentSrc}
      alt={alt}
      onLoad={() => setLoaded(true)}
      onError={handleError}
      style={fadeOnLoad ? { opacity: loaded ? 1 : 0 } : undefined}
      className={className}
    />
  );
}
