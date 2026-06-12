import React from 'react';
import { useCart } from '../CartContext';

export const Navbar = ({ currentView, setView }) => {
  const { cartCount, totalPrice, user, isDarkMode, toggleTheme } = useCart();

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: isDarkMode ? '#111827' : '#1a202c', // Darker navy in dark mode
    color: '#fff',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'background-color 0.3s ease'
  };

  const linkStyle = (view) => ({
    color: currentView === view ? '#ecc94b' : '#fff',
    textDecoration: 'none',
    marginRight: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
    borderBottom: currentView === view ? '2px solid #ecc94b' : 'none',
    paddingBottom: '4px',
    transition: 'color 0.2s'
  });

  return (
    <nav style={navStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '24px' }}>🏍️</span>
        <h2 style={{ margin: 0, color: '#ecc94b', letterSpacing: '1px' }}>REV-PARTS</h2>
      </div>
      <div>
        <span onClick={() => setView('home')} style={linkStyle('home')}>Home</span>
        <span onClick={() => setView('products')} style={linkStyle('products')}>Catalog</span>
        <span onClick={() => setView('dashboard')} style={linkStyle('dashboard')}>My Garage</span>
        <span onClick={() => setView('admin')} style={linkStyle('admin')}>Staff Portal</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        {/* Dynamic Light/Dark Mode Switch Button */}
        <button 
          onClick={toggleTheme}
          style={{
            backgroundColor: isDarkMode ? '#ecc94b' : '#4a5568',
            color: isDarkMode ? '#1a202c' : '#fff',
            border: 'none',
            padding: '6px 14px',
            borderRadius: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}
        >
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        <span style={{ fontSize: '14px', color: '#a0aec0' }}>Hello, {user.name}</span>
        
        <div 
          onClick={() => setView('dashboard')}
          style={{ 
            backgroundColor: isDarkMode ? '#374151' : '#2d3748', 
            padding: '8px 15px', 
            borderRadius: '20px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          <span>🛒</span>
          <span style={{ color: '#ecc94b', fontWeight: 'bold' }}>{cartCount} Items</span>
          <span style={{ fontSize: '12px', color: '#cbd5e0' }}>(₹{totalPrice})</span>
        </div>
      </div>
    </nav>
  );
};