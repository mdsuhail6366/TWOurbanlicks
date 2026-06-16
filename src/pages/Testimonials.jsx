import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition/PageTransition';

const Testimonials = () => {
  const reviews = [
    { name: 'Sarah Jenkins', rating: 5, text: 'Absolutely phenomenal. The wood-fired salmon was the best I\'ve ever had. The ambiance is unmatched.' },
    { name: 'Michael Chen', rating: 5, text: 'A true luxury dining experience in Atlanta. The smoked old fashioned is a must-try.' },
    { name: 'Emily & David', rating: 5, text: 'We celebrated our anniversary here and they made it so special. Beautiful decor and impeccable service.' }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <PageTransition>
      <section className="section-padding" style={{ minHeight: '100vh', paddingTop: '120px', display: 'flex', alignItems: 'center' }}>
        <div className="container relative-z">
          <div className="text-center mb-5">
            <h4 className="text-gold uppercase-sub">Guest Experiences</h4>
            <h2 className="heading-lg">Testimonials</h2>
          </div>

          <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="glass-panel"
                style={{ padding: '3rem', textAlign: 'center' }}
              >
                <div style={{ color: 'var(--accent-gold)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                  {'★'.repeat(reviews[currentIndex].rating)}
                </div>
                <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.8' }}>
                  "{reviews[currentIndex].text}"
                </p>
                <h4 style={{ color: 'var(--text-primary)' }}>- {reviews[currentIndex].name}</h4>
              </motion.div>
            </AnimatePresence>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
              <button onClick={prevReview} className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Prev</button>
              <button onClick={nextReview} className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Next</button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Testimonials;
