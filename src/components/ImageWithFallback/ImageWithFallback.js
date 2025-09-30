import React, { useState } from 'react';

/**
 * Composant pour afficher une image avec fallback automatique
 * Évite les sauts d'image lors du chargement
 */
const ImageWithFallback = ({ 
  src, 
  fallbackSrc = '/assets/product.png', 
  alt = 'Image', 
  className = '',
  style = {},
  width,
  height,
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError && imgSrc !== fallbackSrc) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  const handleLoad = () => {
    setHasError(false);
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      onError={handleError}
      onLoad={handleLoad}
      {...props}
    />
  );
};

export default ImageWithFallback;