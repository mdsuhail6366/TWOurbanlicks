import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Order Online', path: '/order' },
    { name: 'Offers', path: '/offers' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo text-gold">TWO urban licks</Link>
        
        <div className="desktop-links">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path} 
              className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
              end={link.path === '/'}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button 
            className="nav-cart-btn" 
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart drawer"
          >
            <ShoppingBag color="#cfaa6b" size={20} />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                key={cartCount} // Re-animate badge whenever count changes
                className="nav-cart-badge"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X color="#cfaa6b" /> : <Menu color="#cfaa6b" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu glass-panel"
          >
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => isActive ? "mobile-link active-link" : "mobile-link"}
                onClick={() => setIsOpen(false)}
                end={link.path === '/'}
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
