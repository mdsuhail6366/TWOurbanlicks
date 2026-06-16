import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, Phone, Mail, User, AlertCircle, CheckCircle2, Lock } from 'lucide-react';
import './Reservation.css';

// Time parsing helper: Converts "11:30 AM" or "5:00 PM" into minutes since midnight
const parseTime = (timeStr) => {
  if (!timeStr) return 0;
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  if (modifier === 'PM' && hours < 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
};

// Gets current date in Atlanta (Eastern Time) as "YYYY-MM-DD"
const getAtlantaDateString = () => {
  try {
    const options = { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' };
    const formatter = new Intl.DateTimeFormat('en-US', options);
    const parts = formatter.formatToParts(new Date());
    const year = parts.find(p => p.type === 'year').value;
    const month = parts.find(p => p.type === 'month').value;
    const day = parts.find(p => p.type === 'day').value;
    return `${year}-${month}-${day}`;
  } catch (e) {
    return new Date().toISOString().split('T')[0];
  }
};

// Gets current time in Atlanta in minutes since midnight
const getAtlantaCurrentTimeInMinutes = () => {
  try {
    const options = { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hour12: false };
    const formatter = new Intl.DateTimeFormat('en-US', options);
    const timeStr = formatter.format(new Date());
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  } catch (e) {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }
};

// Checks if a specific date and time slot is open based on official operating hours
const checkSlotStatus = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) return { isOpen: false, reason: 'no_date' };

  const parts = dateStr.split('-');
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  const dayOfWeek = dateObj.getDay(); // 0: Sunday, 1: Monday, ..., 6: Saturday
  
  const slotMinutes = parseTime(timeStr);
  const ranges = [];
  
  // Define operating hours ranges (start time, end time in minutes since midnight)
  switch (dayOfWeek) {
    case 1: // Monday
    case 2: // Tuesday
    case 3: // Wednesday
    case 4: // Thursday
      ranges.push({ start: 17 * 60, end: 22 * 60, label: 'Dinner (5:00 PM – 10:00 PM)' });
      break;
    case 5: // Friday
      ranges.push({ start: 17 * 60, end: 23 * 60, label: 'Dinner (5:00 PM – 11:00 PM)' });
      break;
    case 6: // Saturday
      ranges.push({ start: 11 * 60, end: 15 * 60, label: 'Brunch (11:00 AM – 3:00 PM)' });
      ranges.push({ start: 17 * 60, end: 23 * 60, label: 'Dinner (5:00 PM – 11:00 PM)' });
      break;
    case 0: // Sunday
      ranges.push({ start: 11 * 60, end: 15 * 60, label: 'Brunch (11:00 AM – 3:00 PM)' });
      ranges.push({ start: 17 * 60, end: 22 * 60, label: 'Dinner (5:00 PM – 10:00 PM)' });
      break;
    default:
      break;
  }
  
  // Find matching range for this slot
  const matchedRange = ranges.find(r => slotMinutes >= r.start && slotMinutes < r.end);
  
  if (!matchedRange) {
    return { isOpen: false, reason: 'outside_hours', ranges };
  }
  
  // Latest booking is 30 minutes prior to closing time
  const maxBookingTime = matchedRange.end - 30;
  if (slotMinutes > maxBookingTime) {
    return { isOpen: false, reason: 'too_late', ranges };
  }
  
  // Timezone check: If date is today in Atlanta, ensure time is in the future (+30 mins buffer)
  const atlantaToday = getAtlantaDateString();
  if (dateStr === atlantaToday) {
    const atlantaCurrentMinutes = getAtlantaCurrentTimeInMinutes();
    if (slotMinutes <= atlantaCurrentMinutes + 30) {
      return { isOpen: false, reason: 'past_time', ranges };
    }
  }
  
  return { isOpen: true, reason: '', ranges };
};

// Preset time slots
const ALL_LUNCH_SLOTS = ['11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM'];
const ALL_DINNER_SLOTS = ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM'];
const MIDDAY_GAP_SLOTS = ['3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'];

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', guests: '2', date: '', time: ''
  });
  const [warningMessage, setWarningMessage] = useState('');
  const [successData, setSuccessData] = useState(null);
  
  // Timezone-safe today limit
  const today = getAtlantaDateString();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      
      // Clear time selection and warning if date changes
      if (name === 'date') {
        updated.time = '';
        setWarningMessage('');
      }
      return updated;
    });
  };

  const handleSlotSelect = (slotTime) => {
    setFormData((prev) => ({ ...prev, time: slotTime }));
    
    // Check if slot is open
    const status = checkSlotStatus(formData.date, slotTime);
    if (!status.isOpen) {
      if (status.reason === 'past_time') {
        setWarningMessage('Reservations are only available for future time slots today.');
      } else {
        setWarningMessage('Reservations are only available during restaurant operating hours.');
      }
    } else {
      setWarningMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.time) {
      setWarningMessage('Please select a dining time slot.');
      return;
    }

    const status = checkSlotStatus(formData.date, formData.time);
    if (!status.isOpen) {
      if (status.reason === 'past_time') {
        setWarningMessage('Reservations are only available for future time slots today.');
      } else {
        setWarningMessage('Reservations are only available during restaurant operating hours.');
      }
      return;
    }

    // Show success details
    setSuccessData({
      name: formData.name,
      guests: formData.guests,
      date: formData.date,
      time: formData.time
    });

    // Reset Form
    setFormData({
      name: '', email: '', phone: '', guests: '2', date: '', time: ''
    });
    setWarningMessage('');
  };

  // Determine if a slot is open (for disabling / styling)
  const isSlotEnabled = (slot) => {
    if (!formData.date) return false;
    return checkSlotStatus(formData.date, slot).isOpen;
  };

  // Helper for date text formatting
  const formatDateText = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="reservation section-padding" id="reservations">
      <div className="reservation-bg"></div>
      <div className="container relative-z">
        
        <AnimatePresence mode="wait">
          {!successData ? (
            <motion.div 
              key="booking-form"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="booking-layout-wrapper"
            >
              {/* Left Column: Official Operating Hours panel */}
              <div className="hours-reference-panel glass-panel">
                <div className="hours-glow-effect"></div>
                <h3 className="panel-title text-gold">Dining Hours</h3>
                <p className="panel-subtitle">Plan your wood-fired gastronomic journey</p>
                
                <div className="hours-list">
                  <div className="hours-row">
                    <span className="day-name">Tuesday – Thursday</span>
                    <span className="hours-time">5:00 PM – 10:00 PM</span>
                  </div>
                  <div className="hours-row">
                    <span className="day-name">Friday</span>
                    <span className="hours-time">5:00 PM – 11:00 PM</span>
                  </div>
                  <div className="hours-row weekend-split">
                    <span className="day-name">Saturday</span>
                    <div className="split-times">
                      <span>11:00 AM – 3:00 PM <em className="text-gold">(Brunch)</em></span>
                      <span>5:00 PM – 11:00 PM <em className="text-gold">(Dinner)</em></span>
                    </div>
                  </div>
                  <div className="hours-row weekend-split">
                    <span className="day-name">Sunday</span>
                    <div className="split-times">
                      <span>11:00 AM – 3:00 PM <em className="text-gold">(Brunch)</em></span>
                      <span>5:00 PM – 10:00 PM <em className="text-gold">(Dinner)</em></span>
                    </div>
                  </div>
                  <div className="hours-row">
                    <span className="day-name">Monday</span>
                    <span className="hours-time">5:00 PM – 10:00 PM</span>
                  </div>
                </div>

                <div className="hours-note">
                  <p>* Latest reservation slot is 30 minutes prior to closing time.</p>
                  <p>* Operating hours are calibrated to Atlanta, GA local time (EST).</p>
                </div>
              </div>

              {/* Right Column: Premium Booking Form */}
              <div className="reservation-form-wrapper glass-panel">
                <div className="form-glow-effect"></div>
                <div className="text-center mb-4">
                  <h4 className="text-gold uppercase-sub">Book Your Experience</h4>
                  <h2 className="heading-md">Reserve a Table</h2>
                </div>

                <form className="reservation-form" onSubmit={handleSubmit}>
                  <div className="form-group icon-input">
                    <User size={18} className="input-icon text-gold" />
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="Full Name" 
                      value={formData.name}
                      required 
                      onChange={handleChange} 
                    />
                  </div>
                  
                  <div className="form-group icon-input">
                    <Mail size={18} className="input-icon text-gold" />
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Email Address" 
                      value={formData.email}
                      required 
                      onChange={handleChange} 
                    />
                  </div>

                  <div className="form-group icon-input">
                    <Phone size={18} className="input-icon text-gold" />
                    <input 
                      type="tel" 
                      name="phone" 
                      placeholder="Phone Number" 
                      value={formData.phone}
                      required 
                      onChange={handleChange} 
                    />
                  </div>

                  <div className="form-group icon-input">
                    <Users size={18} className="input-icon text-gold" />
                    <select 
                      name="guests" 
                      value={formData.guests}
                      onChange={handleChange} 
                      required
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5 People</option>
                      <option value="6">6 People</option>
                      <option value="8">8 People</option>
                      <option value="10">10+ Guests</option>
                    </select>
                  </div>

                  <div className="form-group icon-input form-group-full">
                    <Calendar size={18} className="input-icon text-gold" />
                    <input 
                      type="date" 
                      name="date" 
                      value={formData.date}
                      required 
                      onChange={handleChange} 
                      min={today} 
                      className="luxury-date-picker"
                    />
                  </div>

                  {/* Dynamic Time Slot Selector */}
                  <div className="time-selector-section form-group-full">
                    <label className="luxury-label-light">
                      <Clock size={16} className="text-gold" />
                      <span>Select Preferred Time Slot</span>
                    </label>

                    {!formData.date ? (
                      <p className="slot-helper-text">Please select a reservation date to view available dining times.</p>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="slots-grid-container"
                      >
                        {/* Brunch / Lunch Section (Only Saturday and Sunday have Brunch/Lunch) */}
                        {['0', '6'].includes(String(new Date(formData.date.split('-')[0], formData.date.split('-')[1] - 1, formData.date.split('-')[2]).getDay())) && (
                          <div className="slot-category-wrapper">
                            <h5 className="slot-category-title">Brunch / Lunch</h5>
                            <div className="slots-grid">
                              {ALL_LUNCH_SLOTS.map((slot) => {
                                const enabled = isSlotEnabled(slot);
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    className={`slot-pill ${formData.time === slot ? 'active' : ''} ${!enabled ? 'disabled' : ''}`}
                                    onClick={() => handleSlotSelect(slot)}
                                  >
                                    {!enabled && <Lock size={12} className="lock-icon" />}
                                    <span>{slot}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Mid-day Closed Gap Slots (Disabled visual indicators) */}
                        <div className="slot-category-wrapper">
                          <h5 className="slot-category-title">Afternoon Closed Hours</h5>
                          <div className="slots-grid">
                            {MIDDAY_GAP_SLOTS.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                className={`slot-pill disabled ${formData.time === slot ? 'active' : ''}`}
                                onClick={() => handleSlotSelect(slot)}
                              >
                                <Lock size={12} className="lock-icon" />
                                <span>{slot}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Dinner Section (Available every operating day) */}
                        <div className="slot-category-wrapper">
                          <h5 className="slot-category-title">Dinner Service</h5>
                          <div className="slots-grid">
                            {ALL_DINNER_SLOTS.map((slot) => {
                              const enabled = isSlotEnabled(slot);
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  className={`slot-pill ${formData.time === slot ? 'active' : ''} ${!enabled ? 'disabled' : ''}`}
                                  onClick={() => handleSlotSelect(slot)}
                                >
                                  {!enabled && <Lock size={12} className="lock-icon" />}
                                  <span>{slot}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Warning Overlay Banner */}
                  <AnimatePresence>
                    {warningMessage && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="luxury-warning-banner form-group-full"
                      >
                        <AlertCircle size={18} className="warning-icon" />
                        <span>{warningMessage}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="form-submit">
                    <button 
                      type="submit" 
                      className={`btn-primary w-100 ${warningMessage ? 'btn-disabled' : ''}`}
                      disabled={!!warningMessage}
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            /* Premium Success Panel */
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 120, damping: 15 }}
              className="luxury-success-panel glass-panel text-center"
            >
              <div className="success-icon-wrapper">
                <CheckCircle2 size={64} className="text-gold success-icon-glow" />
              </div>
              <h2 className="heading-md success-heading">Reservation Confirmed</h2>
              <p className="success-tagline">A table has been curated for you at TWO urban licks</p>
              
              <div className="success-details-card">
                <div className="detail-item">
                  <span className="detail-label">Guest Name</span>
                  <span className="detail-val">{successData.name}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Party Size</span>
                  <span className="detail-val">{successData.guests} {parseInt(successData.guests) === 1 ? 'Guest' : 'Guests'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Date</span>
                  <span className="detail-val">{formatDateText(successData.date)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Preferred Time</span>
                  <span className="detail-val">{successData.time}</span>
                </div>
              </div>

              <p className="success-footer-text">
                A confirmation summary has been dispatched to your email. We look forward to welcoming you for an exceptional wood-fired experience.
              </p>

              <button 
                type="button" 
                className="btn-primary btn-success-close"
                onClick={() => setSuccessData(null)}
              >
                Make Another Booking
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Reservation;
