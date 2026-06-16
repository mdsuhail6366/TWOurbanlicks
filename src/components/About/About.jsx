import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="container about-container">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="about-text"
        >
          <h4 className="text-red uppercase-sub">The Experience</h4>
          <h2 className="heading-lg">Atlanta's Iconic Fine Dining Experience</h2>
          <p>
            Immerse yourself in a luxurious atmosphere where culinary art meets open-fire mastery. 
            At TWO urban licks, we ignite the senses with bold flavors, an award-winning wine program, 
            and a mesmerizing ambiance that defines Atlanta's dining culture.
          </p>
          <p>
            Whether it's a romantic evening, a family gathering, or a premium celebration, our 
            wood-fired signature dishes and ambient live blues ensure an unforgettable evening.
          </p>
          <button className="btn-outline" style={{ marginTop: '2rem' }}>Discover More</button>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="about-image-wrapper"
        >
          <div className="about-image glass-panel">
            {/* Image to be inserted via CSS or inline style */}
          </div>
          <div className="about-decoration border-gold"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
