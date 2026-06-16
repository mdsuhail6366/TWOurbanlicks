import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, ShoppingBag, Truck, Store, Utensils, CheckCircle, ArrowRight, Loader } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CheckoutModal.css';

const CheckoutModal = () => {
  const {
    cart,
    orderType,
    cartSubtotal,
    cartTax,
    deliveryFee,
    cartTotal,
    checkoutActive,
    setCheckoutActive,
    clearCart,
  } = useCart();

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Delivery Fields
  const [address, setAddress] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [suite, setSuite] = useState('');

  // Card Fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'digital', 'cash'
  const [digitalProvider, setDigitalProvider] = useState(''); // 'apple', 'google'

  // UX Status
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [isFlipped, setIsFlipped] = useState(false); // For CVV focus card flip

  // Field Formatter Helpers
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (value.length > 2) {
      value = `${value.substring(0, 2)}/${value.substring(2)}`;
    }
    setCardExpiry(value);
  };

  const handleCVVChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 4);
    setCardCVV(value);
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Valid Email is required';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) tempErrors.phone = 'Valid 10-digit Phone Number is required';

    if (orderType === 'delivery') {
      if (!address.trim()) tempErrors.address = 'Delivery Address is required';
      if (!zipCode.trim() || zipCode.replace(/\D/g, '').length !== 5) tempErrors.zipCode = '5-digit ZIP code is required';
    }

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length !== 16) tempErrors.cardNumber = 'Valid 16-digit Card Number is required';
      if (!cardName.trim()) tempErrors.cardName = 'Cardholder Name is required';
      if (cardExpiry.length !== 5) tempErrors.cardExpiry = 'Valid Expiry (MM/YY) is required';
      if (cardCVV.length < 3) tempErrors.cardCVV = 'CVV is required';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    triggerOrderSimulation();
  };

  const handleDigitalPayment = (provider) => {
    // Digital payment bypasses card validation but validates customer/delivery info
    const tempErrors = {};
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Valid Email is required';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) tempErrors.phone = 'Valid Phone is required';

    if (orderType === 'delivery') {
      if (!address.trim()) tempErrors.address = 'Delivery Address is required';
      if (!zipCode.trim() || zipCode.replace(/\D/g, '').length !== 5) tempErrors.zipCode = '5-digit ZIP is required';
    }

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length > 0) return;

    setDigitalProvider(provider);
    setPaymentMethod('digital');
    triggerOrderSimulation();
  };

  const triggerOrderSimulation = () => {
    setLoading(true);
    // Simulate premium payment processing gateway
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // Let success screen render before clearing cart
      setTimeout(() => {
        clearCart();
      }, 500);
    }, 2500);
  };

  const handleCloseSuccess = () => {
    setSuccess(false);
    setCheckoutActive(false);
  };

  if (!checkoutActive) return null;

  return (
    <AnimatePresence>
      <div className="checkout-overlay">
        {/* Fullscreen Backdrop Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="checkout-backdrop"
          onClick={() => !loading && !success && setCheckoutActive(false)}
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="checkout-modal glass-panel"
        >
          {/* Close button */}
          {!loading && !success && (
            <button className="checkout-close-btn" onClick={() => setCheckoutActive(false)}>
              <X size={20} />
            </button>
          )}

          {/* Render Success State */}
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="checkout-success-view"
            >
              {/* CSS Particle Confetti */}
              <div className="confetti-container">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className={`confetti-particle p-${i}`}
                    style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      backgroundColor: i % 2 === 0 ? 'var(--accent-gold)' : 'var(--accent-red)',
                    }}
                  />
                ))}
              </div>

              <div className="success-icon-wrapper">
                <CheckCircle size={64} className="text-gold stroke-glow" />
              </div>
              <h2 className="success-heading text-gold">Order Placed Successfully!</h2>
              <p className="success-subtext">
                Thank you for dining with TWO urban licks. We've sent a receipt and live tracking updates to <strong>{email}</strong>.
              </p>

              <div className="success-receipt glass-panel">
                <div className="receipt-header">
                  <h4 className="text-gold">TWO urban licks</h4>
                  <span>Order #TUL-{Math.floor(1000 + Math.random() * 9000)}</span>
                </div>

                <div className="receipt-details">
                  <div className="receipt-row">
                    <span>Order Type:</span>
                    <strong className="text-capitalize">
                      {orderType === 'dinein' ? 'Dine-In Preorder' : orderType}
                    </strong>
                  </div>
                  <div className="receipt-row">
                    <span>Customer:</span>
                    <strong>{fullName}</strong>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="receipt-row">
                      <span>Delivery Address:</span>
                      <strong>{address}, Suite {suite || 'N/A'}, {zipCode}</strong>
                    </div>
                  )}
                  <div className="receipt-row">
                    <span>Payment Method:</span>
                    <strong className="text-uppercase">
                      {paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'digital' ? `${digitalProvider} Pay` : 'Cash on arrival'}
                    </strong>
                  </div>
                </div>

                <div className="receipt-divider" />

                <div className="receipt-items">
                  {cart.map((item) => (
                    <div key={item.name} className="receipt-item-row">
                      <span>{item.quantity}x {item.name}</span>
                      <span>${(item.numericPrice * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="receipt-divider" />

                <div className="receipt-totals">
                  <div className="receipt-row-sm">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="receipt-row-sm">
                    <span>Sales Tax (8.9%)</span>
                    <span>${cartTax.toFixed(2)}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="receipt-row-sm">
                      <span>Delivery Fee</span>
                      <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="receipt-row-sm grand-total-row text-gold">
                    <span>Total Charged</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="success-timer-bubble glass-panel">
                {orderType === 'delivery' ? (
                  <p>🛵 Estimated Delivery Time: <strong>35 - 45 mins</strong></p>
                ) : orderType === 'pickup' ? (
                  <p>🥡 Estimated Pickup Time: <strong>20 - 25 mins</strong></p>
                ) : (
                  <p>🍽️ Dine-in Table Preorder Confirmed! Ready when you arrive.</p>
                )}
              </div>

              <button onClick={handleCloseSuccess} className="btn-primary btn-done">
                Back to Home <ArrowRight size={16} />
              </button>
            </motion.div>
          ) : loading ? (
            /* Render Loading Processing State */
            <div className="checkout-loading-view">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                className="loading-spinner-wrapper"
              >
                <Loader size={64} className="text-gold" />
              </motion.div>
              <h3 className="loading-heading">Authorizing Transaction...</h3>
              <p className="loading-subtext">
                Securely connecting to premium payment gateways. Please do not close or refresh this page.
              </p>
            </div>
          ) : (
            /* Main Checkout Form */
            <div className="checkout-form-grid">
              <div className="checkout-left-column">
                <h3 className="section-title text-gold">Secure Checkout</h3>
                
                <form onSubmit={handleSubmit} className="checkout-form">
                  {/* Step 1: Customer Details */}
                  <div className="form-section">
                    <h4 className="form-section-title">1. Guest Contact Information</h4>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={errors.fullName ? 'error' : ''}
                      />
                      {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                      </div>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          placeholder="(404) 555-0199"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={errors.phone ? 'error' : ''}
                        />
                        {errors.phone && <span className="error-text">{errors.phone}</span>}
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Delivery Details (Conditional) */}
                  {orderType === 'delivery' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="form-section"
                    >
                      <h4 className="form-section-title">2. Delivery Address Details</h4>
                      <div className="form-group">
                        <label>Street Address</label>
                        <input
                          type="text"
                          placeholder="820 Ralph McGill Blvd NE"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className={errors.address ? 'error' : ''}
                        />
                        {errors.address && <span className="error-text">{errors.address}</span>}
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Apartment/Suite/Room</label>
                          <input
                            type="text"
                            placeholder="Apt 4B"
                            value={suite}
                            onChange={(e) => setSuite(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label>ZIP Code</label>
                          <input
                            type="text"
                            placeholder="30306"
                            value={zipCode}
                            onChange={(e) => setZipCode(e.target.value)}
                            className={errors.zipCode ? 'error' : ''}
                          />
                          {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Payment Section */}
                  <div className="form-section">
                    <h4 className="form-section-title">
                      {orderType === 'delivery' ? '3.' : '2.'} Select Payment Method
                    </h4>

                    {/* Express Digital Payments */}
                    <div className="express-payments">
                      <button
                        type="button"
                        onClick={() => handleDigitalPayment('Apple')}
                        className="express-btn apple-pay"
                      >
                         Pay
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDigitalPayment('Google')}
                        className="express-btn google-pay"
                      >
                        <span className="g-pay-text">Google Pay</span>
                      </button>
                    </div>

                    <div className="payment-divider">
                      <span>or pay with credit card / cash</span>
                    </div>

                    {/* Tabs */}
                    <div className="payment-tabs">
                      <button
                        type="button"
                        className={`payment-tab-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                        onClick={() => setPaymentMethod('card')}
                      >
                        <CreditCard size={16} /> Credit Card
                      </button>
                      <button
                        type="button"
                        className={`payment-tab-btn ${paymentMethod === 'cash' ? 'active' : ''}`}
                        onClick={() => setPaymentMethod('cash')}
                      >
                        💵 Cash on arrival
                      </button>
                    </div>

                    {/* Card Form */}
                    {paymentMethod === 'card' && (
                      <div className="card-fields-container">
                        <div className="form-group">
                          <label>Card Number</label>
                          <input
                            type="text"
                            placeholder="4111 2222 3333 4444"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            className={errors.cardNumber ? 'error' : ''}
                          />
                          {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                        </div>

                        <div className="form-group">
                          <label>Cardholder Name</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className={errors.cardName ? 'error' : ''}
                          />
                          {errors.cardName && <span className="error-text">{errors.cardName}</span>}
                        </div>

                        <div className="form-row">
                          <div className="form-group">
                            <label>Expiry Date</label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              className={errors.cardExpiry ? 'error' : ''}
                            />
                            {errors.cardExpiry && <span className="error-text">{errors.cardExpiry}</span>}
                          </div>
                          <div className="form-group">
                            <label>CVV / CVC</label>
                            <input
                              type="password"
                              placeholder="***"
                              value={cardCVV}
                              onChange={handleCVVChange}
                              onFocus={() => setIsFlipped(true)}
                              onBlur={() => setIsFlipped(false)}
                              className={errors.cardCVV ? 'error' : ''}
                            />
                            {errors.cardCVV && <span className="error-text">{errors.cardCVV}</span>}
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'cash' && (
                      <div className="cash-payment-info glass-panel">
                        <p>
                          {orderType === 'delivery'
                            ? '💰 Cash on Delivery: Please prepare exact change for our courier upon arrival.'
                            : orderType === 'pickup'
                            ? '💰 Pay at Counter: You will pay inside the restaurant upon picking up your order.'
                            : '💰 Dine-in Pay: You can pay your server at your table using cash or card.'}
                        </p>
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn-primary btn-submit-order" style={{ width: '100%' }}>
                    {paymentMethod === 'card'
                      ? `Place Order $${cartTotal.toFixed(2)}`
                      : paymentMethod === 'cash'
                      ? `Place Cash Order $${cartTotal.toFixed(2)}`
                      : 'Place Order'}
                  </button>
                </form>
              </div>

              {/* Right Column: Sticky Live Credit Card Mirror & Order Review */}
              <div className="checkout-right-column">
                {/* Credit Card Mockup Container */}
                {paymentMethod === 'card' && (
                  <div className="credit-card-mockup-wrapper">
                    <div className={`credit-card-inner ${isFlipped ? 'flipped' : ''}`}>
                      {/* Card Front */}
                      <div className="credit-card-front glass-panel">
                        <div className="cc-bg-glow" />
                        <div className="card-top">
                          <span className="card-logo">Visa</span>
                          <div className="card-chip" />
                        </div>
                        <div className="card-number">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </div>
                        <div className="card-bottom">
                          <div className="card-holder">
                            <span className="card-label">Card Holder</span>
                            <div className="card-value">{cardName.toUpperCase() || 'YOUR NAME'}</div>
                          </div>
                          <div className="card-expires">
                            <span className="card-label">Expires</span>
                            <div className="card-value">{cardExpiry || 'MM/YY'}</div>
                          </div>
                        </div>
                      </div>

                      {/* Card Back */}
                      <div className="credit-card-back glass-panel">
                        <div className="card-stripe" />
                        <div className="card-signature-cvv">
                          <div className="card-signature" />
                          <div className="card-cvv-box">{cardCVV || '•••'}</div>
                        </div>
                        <span className="card-back-text">Authorized Signature Required</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Order Review panel */}
                <div className="checkout-order-review glass-panel">
                  <h4 className="review-title text-gold">Order Review</h4>
                  <div className="review-order-type">
                    {orderType === 'delivery' ? (
                      <p><Truck size={14} className="text-gold" /> Delivery Order</p>
                    ) : orderType === 'pickup' ? (
                      <p><Store size={14} className="text-gold" /> Pickup Order</p>
                    ) : (
                      <p><Utensils size={14} className="text-gold" /> Dine-In Preorder</p>
                    )}
                  </div>

                  <div className="review-items-container">
                    {cart.map((item) => (
                      <div key={item.name} className="review-item-row">
                        <div className="item-name-qty">
                          <span className="item-qty">{item.quantity}x</span>
                          <span className="item-name">{item.name}</span>
                        </div>
                        <span className="item-total-price">
                          ${(item.numericPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="review-divider" />

                  <div className="review-totals">
                    <div className="review-row">
                      <span>Subtotal</span>
                      <span>${cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="review-row">
                      <span>Tax (8.9%)</span>
                      <span>${cartTax.toFixed(2)}</span>
                    </div>
                    {orderType === 'delivery' && (
                      <div className="review-row">
                        <span>Delivery Fee</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="review-row grand-total text-gold">
                      <span>Grand Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CheckoutModal;
