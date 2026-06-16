import React from 'react';
import Gallery from '../components/Gallery/Gallery';
import PageTransition from '../components/PageTransition/PageTransition';

const GalleryPage = () => {
  return (
    <PageTransition>
      <Gallery />
    </PageTransition>
  );
};

export default GalleryPage;
