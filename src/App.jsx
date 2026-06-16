import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/Cart/CartDrawer';
import CheckoutModal from './components/Cart/CheckoutModal';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import GalleryPage from './pages/GalleryPage';
import ReservationPage from './pages/ReservationPage';
import OrderOnline from './pages/OrderOnline';
import OffersEvents from './pages/OffersEvents';

function App() {
  const location = useLocation();

  return (
    <CartProvider>
      <Navbar />
      <CartDrawer />
      <CheckoutModal />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reservations" element={<ReservationPage />} />
          <Route path="/order" element={<OrderOnline />} />
          <Route path="/offers" element={<OffersEvents />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </CartProvider>
  );
}

export default App;
