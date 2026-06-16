import React from 'react';
import Hero from '../components/Hero/Hero';
import GuestReviews from '../components/Reviews/GuestReviews';
import PageTransition from '../components/PageTransition/PageTransition';

const Home = () => {
  return (
    <PageTransition>
      <Hero />
      <GuestReviews />
    </PageTransition>
  );
};

export default Home;
