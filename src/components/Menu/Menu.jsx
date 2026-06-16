import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Menu.css';
import { categories, menuItems } from '../../data/menuData';
import LuxuryImage from '../Common/LuxuryImage';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('STARTERS');

  return (
    <section className="menu section-padding" id="menu">
      {/* Ambient floating particles */}
      <div className="ambient-particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`}></div>
        ))}
      </div>

      <div className="container relative-z">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h4 className="text-gold uppercase-sub">Culinary Excellence</h4>
          <h2 className="heading-lg">Our Premium Menu</h2>
          <p className="menu-subtitle">An immersive journey through modern fine dining</p>
        </motion.div>

        <div className="menu-categories-wrapper">
          <div className="menu-categories">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="menu-items-container"
            >
              {menuItems[activeCategory].map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  key={idx} 
                  className="menu-item-card glass-panel"
                >
                  <div className="menu-img-wrapper">
                    <LuxuryImage src={item.img} alt={item.name} className="menu-item-img" />
                    <div className="menu-img-overlay"></div>
                  </div>
                  <div className="menu-item-content">
                    <div className="menu-item-header">
                      <h3 className="menu-item-name">{item.name}</h3>
                      <span className="menu-item-price text-gold">{item.price}</span>
                    </div>
                    <div className="menu-item-divider"></div>
                    <p className="menu-item-desc">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Menu;
