import React from 'react';
import Menu from '../components/Menu/Menu';
import PageTransition from '../components/PageTransition/PageTransition';

const MenuPage = () => {
  return (
    <PageTransition>
      <Menu />
    </PageTransition>
  );
};

export default MenuPage;
