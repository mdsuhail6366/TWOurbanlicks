import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
         {/* We will update this image src once we have the exact filename */}
         <div className="hero-img"></div>
         <div className="hero-overlay"></div>
         
         {/* Subtle fire particles effect could be added here */}
         <div className="particles">
           {[...Array(20)].map((_, i) => (
             <div key={i} className="particle" style={{
               '--delay': `${Math.random() * 5}s`,
               '--left': `${Math.random() * 100}%`,
               '--duration': `${3 + Math.random() * 4}s`
             }}></div>
           ))}
         </div>
      </div>

      <div className="container hero-content">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="hero-logo-reveal"
        >
          <h1 className="hero-title text-red">
            <span className="text-glow">TWO</span> <br/> urban licks
          </h1>
        </motion.div>
        
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.8 }}
           className="hero-subtitle"
        >
          Where Fire Meets Flavor
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 1.2 }}
           className="hero-cta"
        >
          <Link to="/reservations" className="btn-primary">Reserve a Table</Link>
          <Link to="/order" className="btn-outline">Order Online</Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
