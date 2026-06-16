import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition/PageTransition';
import { categories, menuItems } from '../data/menuData';
import { useCart } from '../context/CartContext';
import LuxuryImage from '../components/Common/LuxuryImage';
import './OrderOnline.css';

const OrderOnline = () => {
  const [activeCategory, setActiveCategory] = useState('STARTERS');
  const [addedItemName, setAddedItemName] = useState(null);
  const { addToCart, cartCount, setIsCartOpen, cartTotal } = useCart();

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItemName(item.name);
    // Transient button feedback
    setTimeout(() => {
      setAddedItemName(null);
    }, 1200);
  };

  return (
    <PageTransition>
      <section className="order-online-section section-padding">
        {/* Ambient Floating Particle Backgrounds */}
        <div className="ambient-particles">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>

        <div className="container relative-z">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-5"
          >
            <h4 className="text-gold uppercase-sub">Delivery & Pickup</h4>
            <h2 className="heading-lg">Order Online</h2>
            <p className="menu-subtitle">Enjoy premium USA fine dining in the comfort of your home.</p>
          </motion.div>

          {/* Categories Tab Bar */}
          <div className="menu-categories-wrapper">
            <div className="menu-categories">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div 
                      layoutId="activeCategoryUnderline" 
                      className="category-active-line"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Food Menu Items Grid */}
          <div className="menu-grid">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: 0.4 }}
                className="menu-items-container"
              >
                {menuItems[activeCategory].map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.4 }}
                    key={item.name} 
                    className="menu-item-card glass-panel"
                  >
                    <div className="menu-img-wrapper">
                      <LuxuryImage src={item.img} alt={item.name} className="menu-item-img" />
                      <div className="menu-img-overlay"></div>
                      <span className="menu-item-price-tag text-gold">{item.price}</span>
                    </div>
                    
                    <div className="menu-item-content">
                      <div className="menu-item-header">
                        <h3 className="menu-item-name">{item.name}</h3>
                      </div>
                      <div className="menu-item-divider"></div>
                      <p className="menu-item-desc">{item.desc}</p>
                      
                      <button 
                        className={`btn-primary btn-add-cart ${addedItemName === item.name ? 'btn-added' : ''}`}
                        onClick={() => handleAddToCart(item)}
                        style={{ width: '100%', marginTop: '1.25rem' }}
                        disabled={addedItemName === item.name}
                      >
                        {addedItemName === item.name ? (
                          <motion.span
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            className="btn-added-content"
                          >
                            Added to Cart ✓
                          </motion.span>
                        ) : (
                          'Add to Cart'
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Floating Sticky Cart Button (UberEats/DoorDash premium experience) */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCartOpen(true)}
            className="floating-cart-btn pulse-glow-cart"
            aria-label="View shopping cart"
          >
            <div className="floating-cart-left">
              <div className="floating-cart-badge">{cartCount}</div>
              <ShoppingBag size={20} />
              <span>View Cart</span>
            </div>
            <div className="floating-cart-right">
              <span>${cartTotal.toFixed(2)}</span>
              <ArrowRight size={16} />
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default OrderOnline;
