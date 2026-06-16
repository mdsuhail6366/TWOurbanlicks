import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition/PageTransition';
import LuxuryImage from '../components/Common/LuxuryImage';

const OffersEvents = () => {
  const events = [
    { title: 'Weekend Brunch', desc: 'Experience our signature wood-fired brunch every Saturday and Sunday.', date: 'Every Weekend', img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=800' },
    { title: 'Live Jazz & Cocktails', desc: 'Join us for smooth jazz and smoked cocktails.', date: 'Thursday Nights', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800' },
    { title: 'Romantic Dinner Special', desc: 'A curated 5-course tasting menu for two.', date: 'Valentine\'s Week', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <PageTransition>
      <section className="section-padding" style={{ minHeight: '100vh', paddingTop: '120px' }}>
        <div className="container relative-z">
          <div className="text-center mb-5">
            <h4 className="text-gold uppercase-sub">Happenings</h4>
            <h2 className="heading-lg">Offers & Events</h2>
            <p className="menu-subtitle">Discover what's happening at TWO urban licks.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            {events.map((event, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                key={idx} 
                className="glass-panel"
                style={{ display: 'flex', gap: '2rem', padding: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}
              >
                <div style={{ width: '150px', height: '150px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                  <LuxuryImage src={event.img} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <h4 className="text-gold" style={{ marginBottom: '0.5rem' }}>{event.date}</h4>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{event.title}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default OffersEvents;
