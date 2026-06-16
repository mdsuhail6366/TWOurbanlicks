import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import LuxuryImage from '../Common/LuxuryImage';
import './Gallery.css';

const Gallery = () => {
  const images = [
    { src: '/images/luxury_seafood_1779180028248.png', alt: 'Luxury Seafood' },
    { src: '/images/interior_dining_1779180009586.png', alt: 'Interior Dining' },
    { src: '/images/premium_steak_1779179964359.png', alt: 'Premium Steak' },
    { src: '/images/luxury_cocktail_1779179984484.png', alt: 'Luxury Cocktail' },
    { src: '/images/hero_ambiance_1779179945196.png', alt: 'Restaurant Ambiance' }
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className="gallery section-padding" id="gallery">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="text-red uppercase-sub">Visual Experience</h4>
          <h2 className="heading-lg">Our Gallery</h2>
        </div>

        <div className="masonry-grid">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              className={`gallery-item item-${idx}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedImg(img.src)}
            >
              <LuxuryImage src={img.src} alt={img.alt} />
              <div className="gallery-overlay">
                <span>View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setSelectedImg(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedImg(null)}>
              <X size={32} color="#f5f5f5" />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImg} 
              alt="Enlarged gallery item" 
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
