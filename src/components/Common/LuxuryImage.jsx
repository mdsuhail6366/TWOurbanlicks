import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './LuxuryImage.css';

// Stunning, universally fits-any-dish luxury wood-fired plating photo as fallback
const LUXURY_FALLBACK_IMAGE = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800";

const LuxuryImage = ({ src, alt, className = '', style = {} }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  // If the src prop changes externally, reset states
  useEffect(() => {
    setImgSrc(src);
    setIsLoading(true);
    setHasError(false);
  }, [src]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    setImgSrc(LUXURY_FALLBACK_IMAGE);
  };

  return (
    <div className={`luxury-image-container ${className}`} style={style}>
      {/* Premium Skeleton Loading Shimmer */}
      {isLoading && <div className="luxury-image-shimmer" />}

      {/* Actual Image Element with Elegant Framer Motion Transition */}
      <motion.img
        src={imgSrc}
        alt={alt || "TWO urban licks Gastronomy"}
        className="luxury-image-el"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onLoad={handleLoad}
        onError={handleError}
      />

      {/* Discretely inform the patron of signature dish fallback if error occurred */}
      {hasError && (
        <span className="luxury-image-fallback-badge">
          Signature Dish
        </span>
      )}
    </div>
  );
};

export default LuxuryImage;
