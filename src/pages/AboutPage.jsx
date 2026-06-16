import React from 'react';
import About from '../components/About/About';
import PageTransition from '../components/PageTransition/PageTransition';

const AboutPage = () => {
  return (
    <PageTransition>
      <About />
    </PageTransition>
  );
};

export default AboutPage;
