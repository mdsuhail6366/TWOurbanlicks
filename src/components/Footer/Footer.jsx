import React from 'react';
import { MapPin, Phone, Clock, Globe, Mail, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        
        <div className="footer-col">
          <h3 className="footer-logo text-gold">TWO urban licks</h3>
          <p className="footer-desc">
            Atlanta's premier wood-fired dining experience. Bold flavors, iconic atmosphere, and unforgettable moments.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon"><Globe size={20} /></a>
            <a href="#" className="social-icon"><MessageCircle size={20} /></a>
            <a href="#" className="social-icon"><Mail size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Contact</h4>
          <ul className="footer-links">
            <li>
              <MapPin size={18} className="text-red" />
              <span>820 Ralph McGill Blvd NE<br/>Atlanta, GA 30306</span>
            </li>
            <li>
              <Phone size={18} className="text-red" />
              <span>+1 404-522-4622</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Hours</h4>
          <ul className="footer-links hours-list">
            <li><span>Mon:</span> 5 PM – 10 PM</li>
            <li><span>Tue-Thu:</span> 5 PM – 10 PM</li>
            <li><span>Fri:</span> 5 PM – 11 PM</li>
            <li><span>Sat-Sun:</span> 11 AM – 3 PM & 5 PM – 11 PM</li>
          </ul>
        </div>

      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TWO urban licks. All Rights Reserved. Premium Fine Dining in Atlanta.</p>
      </div>
    </footer>
  );
};

export default Footer;
