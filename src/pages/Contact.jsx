import React from 'react';
import PageTransition from '../components/PageTransition/PageTransition';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <PageTransition>
      <section className="section-padding" style={{ minHeight: '100vh', paddingTop: '120px' }}>
        <div className="container relative-z">
          <div className="text-center mb-5">
            <h4 className="text-gold uppercase-sub">Get In Touch</h4>
            <h2 className="heading-lg">Contact Us</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Send a Message</h3>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <input type="text" placeholder="Your Name" style={{ padding: '1rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }} />
                <input type="email" placeholder="Your Email" style={{ padding: '1rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }} />
                <textarea placeholder="Your Message" rows="5" style={{ padding: '1rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }}></textarea>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </div>

            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <MapPin style={{ color: 'var(--accent-gold)' }} />
                  <div>
                    <h4 style={{ marginBottom: '0.5rem' }}>Location</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>820 Ralph McGill Blvd NE<br/>Atlanta, GA 30306</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Phone style={{ color: 'var(--accent-gold)' }} />
                  <div>
                    <h4 style={{ marginBottom: '0.5rem' }}>Phone</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>(404) 522-4622</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Clock style={{ color: 'var(--accent-gold)' }} />
                  <div>
                    <h4 style={{ marginBottom: '0.5rem' }}>Hours</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      Mon - Thu: 5:00 PM - 10:00 PM<br/>
                      Fri - Sat: 5:00 PM - 11:00 PM<br/>
                      Sun: 11:00 AM - 3:00 PM, 5:00 PM - 10:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
