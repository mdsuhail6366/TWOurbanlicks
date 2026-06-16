import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(undefined);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('two_urban_licks_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [orderType, setOrderType] = useState(() => {
    const saved = localStorage.getItem('two_urban_licks_ordertype');
    return saved || 'delivery'; // 'delivery', 'pickup', 'dinein'
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutActive, setCheckoutActive] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('two_urban_licks_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync orderType to localStorage
  useEffect(() => {
    localStorage.setItem('two_urban_licks_ordertype', orderType);
  }, [orderType]);

  // Add item to cart
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      // Parse numeric price from string like "$18"
      const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
      return [...prev, { ...item, numericPrice, quantity: 1 }];
    });
    
    // Automatically open the cart drawer when an item is added for instant feedback
    setIsCartOpen(true);
  };

  // Update quantity (+1 or -1)
  const updateQuantity = (name, delta) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.name === name) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Remove item from cart
  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((item) => item.name !== name));
  };

  // Clear all items
  const clearCart = () => {
    setCart([]);
  };

  // Calculations
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartSubtotal = cart.reduce((sum, item) => {
    const price = item.numericPrice || parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
    return sum + price * item.quantity;
  }, 0);

  const taxRate = 0.089; // 8.9% sales tax (Fulton County / Atlanta, GA)
  const cartTax = cartSubtotal * taxRate;
  
  const deliveryFee = orderType === 'delivery' && cartSubtotal > 0 ? 5.99 : 0.00;
  
  const cartTotal = cartSubtotal + cartTax + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cart,
        orderType,
        setOrderType,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        cartTax,
        deliveryFee,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        checkoutActive,
        setCheckoutActive,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
