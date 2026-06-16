import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Store, Utensils } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartDrawer.css';

const CartDrawer = () => {
  const {
    cart,
    orderType,
    setOrderType,
    updateQuantity,
    removeFromCart,
    cartCount,
    cartSubtotal,
    cartTax,
    deliveryFee,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    setCheckoutActive,
  } = useCart();

  const navigate = useNavigate();
  const drawerRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCartOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setCheckoutActive(true);
  };

  const handleBrowseClick = () => {
    setIsCartOpen(false);
    navigate('/order');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="cart-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="cart-drawer glass-panel"
            aria-modal="true"
            role="dialog"
          >
            {/* Header */}
            <div className="cart-header">
              <div className="cart-header-title">
                <ShoppingBag className="text-gold" size={24} />
                <h3>Your Order</h3>
                <span className="cart-badge-count">{cartCount}</span>
              </div>
              <button
                className="cart-close-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Order Type Toggle */}
            <div className="cart-order-type-container">
              <button
                className={`order-type-tab ${orderType === 'delivery' ? 'active' : ''}`}
                onClick={() => setOrderType('delivery')}
              >
                <Truck size={16} />
                <span>Delivery</span>
              </button>
              <button
                className={`order-type-tab ${orderType === 'pickup' ? 'active' : ''}`}
                onClick={() => setOrderType('pickup')}
              >
                <Store size={16} />
                <span>Pickup</span>
              </button>
              <button
                className={`order-type-tab ${orderType === 'dinein' ? 'active' : ''}`}
                onClick={() => setOrderType('dinein')}
              >
                <Utensils size={16} />
                <span>Dine-In</span>
              </button>
            </div>

            {/* Main Content Area */}
            <div className="cart-body">
              {cart.length === 0 ? (
                <div className="cart-empty-state">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="empty-icon-wrapper"
                  >
                    <ShoppingBag size={48} className="text-muted" />
                  </motion.div>
                  <h4>Your cart is empty</h4>
                  <p>Add premium dishes to start your culinary journey.</p>
                  <button onClick={handleBrowseClick} className="btn-outline btn-browse-menu">
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cart.map((item, idx) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      key={item.name}
                      className="cart-item-card glass-panel"
                    >
                      <div className="cart-item-img-container">
                        <img src={item.img} alt={item.name} className="cart-item-img" />
                      </div>
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">{item.name}</h4>
                        <span className="cart-item-unit-price text-gold">{item.price}</span>
                        
                        {/* Quantity Controls */}
                        <div className="cart-item-actions">
                          <div className="qty-controls">
                            <button
                              onClick={() => updateQuantity(item.name, -1)}
                              className="qty-btn"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="qty-value">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.name, 1)}
                              className="qty-btn"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeFromCart(item.name)}
                            className="cart-remove-btn"
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="cart-item-total-price">
                        ${(item.numericPrice * item.quantity).toFixed(2)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary Section */}
            {cart.length > 0 && (
              <div className="cart-footer glass-panel">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Sales Tax (8.9%)</span>
                  <span>${cartTax.toFixed(2)}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="cart-summary-row">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="cart-summary-divider" />
                <div className="cart-summary-row total-row">
                  <span>Grand Total</span>
                  <span className="text-gold">${cartTotal.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  className="btn-primary btn-checkout"
                  style={{ width: '100%', marginTop: '1.5rem' }}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
