import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Send, MessageSquare } from 'lucide-react';
import './GuestReviews.css';

const defaultReviews = [
  {
    name: 'Eleanor Sterling',
    role: 'Atlanta Food Critic',
    rating: 5,
    date: 'May 12, 2026',
    text: "The legendary Salmon Chips are a masterclass in culinary balance. Combined with the incredible atmosphere and the live wood-fired kitchen theater, TWO urban licks remains our absolute favorite in Atlanta. Impeccable wood-fired dishes!",
    initials: 'ES'
  },
  {
    name: 'Julian Montgomery',
    role: 'Premium Gastronomy Connoisseur',
    rating: 5,
    date: 'April 28, 2026',
    text: "The Bronzed Scallops over creamy gouda grits in a rich smoked tomato broth were absolute perfection. We paired our meal with an outstanding Cabernet from their iconic 26-foot wine-on-tap barrel wall. The industrial chic ambiance is unparalleled.",
    initials: 'JM'
  },
  {
    name: 'Dr. Sophia Vance',
    role: 'Regular Patron & Culinary Enthusiast',
    rating: 5,
    date: 'May 18, 2026',
    text: "I’ve dined all over the world, but the Confit Turkey Wings and Brisket Empanadas here are legendary. The duck fat marinade makes the wings melt in your mouth. Exceptional service, gorgeous courtyard, and a highly curated dining experience.",
    initials: 'SV'
  },
  {
    name: 'Marcus & Celeste Thorne',
    role: 'VIP Members',
    rating: 5,
    date: 'May 05, 2026',
    text: "Dining on the BeltLine patio at sunset is pure magic. The rotisserie wood-fired chicken is juicy, smokey, and packed with flavor. The staff made our wedding anniversary extremely special. Truly a premium establishment!",
    initials: 'MT'
  }
];

const initialComments = [
  {
    id: 2,
    name: 'Claire Beauchamp',
    email: 'claireb@gmail.com',
    comment: 'Their patio is unmatched on a warm spring evening. Salmon Chips are a must-order every single time!',
    date: 'May 20, 2026, 11:15 AM',
    rating: 5,
    initials: 'CB'
  },
  {
    id: 1,
    name: 'Harrison Reed',
    email: 'harrison.r@outlook.com',
    comment: 'Absolutely love the wood-fired flavor profile here. The Smoked Old Fashioned is the best in town. Highly recommended!',
    date: 'May 19, 2026, 08:30 PM',
    rating: 5,
    initials: 'HR'
  }
];

const GuestReviews = () => {
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [comments, setComments] = useState([]);
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  // Load comments from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('two_urban_clicks_comments');
    if (saved) {
      try {
        setComments(JSON.parse(saved));
      } catch (e) {
        setComments(initialComments);
      }
    } else {
      setComments(initialComments);
      localStorage.setItem('two_urban_clicks_comments', JSON.stringify(initialComments));
    }
  }, []);

  // Auto cycle reviews
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentReviewIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentReviewIndex((prev) => (prev - 1 + defaultReviews.length) % defaultReviews.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentReviewIndex((prev) => (prev + 1) % defaultReviews.length);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !commentText.trim()) return;

    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    };
    const formattedDate = new Date().toLocaleDateString('en-US', options);

    // Compute initials from name
    const nameParts = name.trim().split(/\s+/);
    const initials = nameParts.length > 1
      ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
      : nameParts[0][0] ? nameParts[0][0].toUpperCase() : 'G';

    const newComment = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      comment: commentText.trim(),
      date: formattedDate,
      rating: rating,
      initials: initials
    };

    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    localStorage.setItem('two_urban_clicks_comments', JSON.stringify(updatedComments));

    // Clear inputs
    setName('');
    setEmail('');
    setCommentText('');
    setRating(5);
    setHoverRating(0);

    // Success message
    setSubmittedMessage('Thank you! Your feedback has been published.');
    setTimeout(() => {
      setSubmittedMessage('');
    }, 4000);
  };

  // Motion variants for slider transitions
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 200, damping: 25 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 200, damping: 25 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 }
      }
    })
  };

  // Motion variants for list of comments loading
  const listContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    },
    exit: { 
      opacity: 0, 
      y: -30, 
      scale: 0.95,
      transition: {
        duration: 0.3
      }
    }
  };

  const currentReview = defaultReviews[currentReviewIndex];

  return (
    <section className="guest-reviews-section section-padding" id="reviews">
      <div className="container relative-z">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h4 className="text-gold uppercase-sub">What Our Patrons Say</h4>
          <h2 className="heading-lg">Guest Reviews</h2>
          <p className="reviews-subtitle">Real dining experiences from Atlanta's premier wood-fired destination</p>
        </motion.div>

        {/* Carousel Slider */}
        <div className="reviews-slider-container">
          <div className="review-card-wrapper">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={currentReviewIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="glass-review-card"
              >
                <div className="review-header">
                  <div className="review-stars">
                    {[...Array(currentReview.rating)].map((_, i) => (
                      <Star key={i} size={18} className="star-icon" />
                    ))}
                  </div>
                  <span className="review-date">{currentReview.date}</span>
                </div>

                <blockquote className="review-body">
                  "{currentReview.text}"
                </blockquote>

                <div className="review-author">
                  <div className="author-avatar">
                    {currentReview.initials}
                  </div>
                  <div className="author-info">
                    <h4>{currentReview.name}</h4>
                    <p>{currentReview.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Navigation */}
          <div className="slider-controls">
            <button 
              onClick={handlePrev} 
              className="slider-btn" 
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="slider-dots">
              {defaultReviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentReviewIndex ? 1 : -1);
                    setCurrentReviewIndex(i);
                  }}
                  className={`slider-dot ${i === currentReviewIndex ? 'active' : ''}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={handleNext} 
              className="slider-btn" 
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="comment-divider"></div>

        {/* Leave a Comment & List Section */}
        <div className="comments-container">
          
          <div className="comment-form-wrapper">
            <h3 className="comment-form-title">Leave a Comment</h3>
            <p className="comment-form-subtitle">Share your culinary moments or ask our team a question</p>
            
            <form onSubmit={handleFormSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name-input" className="luxury-label">Name</label>
                  <input
                    id="name-input"
                    type="text"
                    className="luxury-input"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email-input" className="luxury-label">Email Address</label>
                  <input
                    id="email-input"
                    type="email"
                    className="luxury-input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                {/* 5-Star Selection Widget */}
                <div className="form-group form-group-full">
                  <label className="luxury-label">Your Rating</label>
                  <div className="star-rating-selector">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isHighlighted = hoverRating >= starValue || (!hoverRating && rating >= starValue);
                      return (
                        <motion.button
                          key={starValue}
                          type="button"
                          className={`star-select-btn ${isHighlighted ? 'active' : ''}`}
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(0)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          transition={{ duration: 0.15 }}
                          aria-label={`Rate ${starValue} Stars`}
                        >
                          <Star 
                            size={28} 
                            className={`star-select-icon ${isHighlighted ? 'filled' : 'empty'}`} 
                          />
                        </motion.button>
                      );
                    })}
                    <span className="rating-explanation">
                      {(() => {
                        const activeRating = hoverRating || rating;
                        if (activeRating === 5) return 'Exquisite (5 / 5)';
                        if (activeRating === 4) return 'Excellent (4 / 5)';
                        if (activeRating === 3) return 'Very Good (3 / 5)';
                        if (activeRating === 2) return 'Good (2 / 5)';
                        if (activeRating === 1) return 'Fair (1 / 5)';
                        return 'Select a Rating';
                      })()}
                    </span>
                  </div>
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="comment-input" className="luxury-label">Your Comment</label>
                  <textarea
                    id="comment-input"
                    className="luxury-textarea"
                    placeholder="Describe your dining experience..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="btn-submit-wrapper">
                <button type="submit" className="btn-submit">
                  <span>Submit Comment</span>
                  <Send size={16} />
                </button>
              </div>
            </form>

            <AnimatePresence>
              {submittedMessage && (
                <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className="glass-panel"
                   style={{
                     position: 'absolute',
                     bottom: '20px',
                     left: '50%',
                     transform: 'translateX(-50%)',
                     background: 'rgba(207, 170, 107, 0.15)',
                     border: '1px solid var(--accent-gold)',
                     color: 'var(--accent-gold)',
                     padding: '0.75rem 1.5rem',
                     borderRadius: '8px',
                     textAlign: 'center',
                     fontWeight: '500',
                     boxShadow: '0 5px 15px rgba(0,0,0,0.4)',
                     zIndex: 10
                   }}
                >
                  {submittedMessage}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submitted Comments List (Redesigned with Premium Glassmorphism Testimonial Cards) */}
          <div className="submitted-comments-section">
            <h4 className="section-subtitle">
              <MessageSquare size={20} className="text-gold" />
              <span>Guest Board</span>
              <span className="comments-count-badge">{comments.length}</span>
            </h4>

            <motion.div 
              className="comments-list"
              variants={listContainerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
            >
              <AnimatePresence initial={false}>
                {[...comments].sort((a, b) => b.id - a.id).map((c) => {
                  const nameParts = c.name.trim().split(/\s+/);
                  const initials = c.initials || (nameParts.length > 1
                    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
                    : nameParts[0] && nameParts[0][0] ? nameParts[0][0].toUpperCase() : 'G');
                  const commentRating = c.rating || 5;

                  return (
                    <motion.div
                      key={c.id}
                      variants={itemVariants}
                      layout
                      exit="exit"
                      className="comment-card-luxury"
                    >
                      <div className="comment-card-header">
                        <div className="comment-card-author">
                          <div className="comment-card-avatar">
                            {initials}
                          </div>
                          <div className="comment-card-author-info">
                            <h4 className="comment-author-name">{c.name}</h4>
                            <div className="comment-card-stars">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  size={14} 
                                  className={`comment-star-icon ${i < commentRating ? 'filled' : 'empty'}`} 
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="comment-card-date">{c.date}</span>
                      </div>
                      <div className="comment-card-body">
                        <p className="comment-card-text">"{c.comment}"</p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {comments.length === 0 && (
                <p className="text-center" style={{ color: 'var(--text-muted)', fontStyle: 'italic', margin: '2rem 0' }}>
                  No comments yet. Be the first to share your thoughts!
                </p>
              )}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default GuestReviews;
