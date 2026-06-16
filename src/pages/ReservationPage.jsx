import React from 'react';
import Reservation from '../components/Reservation/Reservation';
import PageTransition from '../components/PageTransition/PageTransition';

const ReservationPage = () => {
  return (
    <PageTransition>
      <Reservation />
    </PageTransition>
  );
};

export default ReservationPage;
