import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('twoWheelerCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Theme state synced with LocalStorage Cache
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('revPartsTheme');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const [user, setUser] = useState({ name: "Rider", role: "customer" });

  useEffect(() => {
    localStorage.setItem('twoWheelerCart', JSON.stringify(cart));
  }, [cart]);

  // Keep theme preference saved even if the page refreshes
  useEffect(() => {
    localStorage.setItem('revPartsTheme', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find(i => i.id === item.id);
      if (existing) {
        return prevCart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.qty), 0);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, clearCart, cartCount, totalPrice, user, setUser,
      isDarkMode, toggleTheme 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);