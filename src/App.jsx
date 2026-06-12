import React, { useState } from 'react';
import { CartProvider, useCart } from './CartContext'; 
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';

function MainAppLayout() {
  const [view, setView] = useState('home');
  const { isDarkMode } = useCart(); // Access theme to switch app colors dynamically

  const renderView = () => {
    switch (view) {
      case 'home': return <Home setView={setView} />;
      case 'products': return <Products />;
      case 'dashboard': return <Dashboard />;
      case 'admin': return <Admin />;
      default: return <Home setView={setView} />;
    }
  };

  return (
    <div style={{ 
      fontFamily: '"Segoe UI", Roboto, sans-serif', 
      backgroundColor: isDarkMode ? '#1f2937' : '#f7fafc', // Changes main background body color
      color: isDarkMode ? '#f9fafb' : '#2d3748',          // Changes main text color
      minHeight: '100vh', 
      transition: 'all 0.3s ease'
    }}>
      <Navbar currentView={view} setView={setView} />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {renderView()}
      </main>

      <footer style={{ 
        backgroundColor: isDarkMode ? '#111827' : '#1a202c', 
        color: '#a0aec0', 
        padding: '20px', 
        textAlign: 'center', 
        marginTop: '40px', 
        fontSize: '14px', 
        borderTop: '4px solid #ecc94b',
        transition: 'background-color 0.3s ease'
      }}>
        © {new Date().getFullYear()} REV-PARTS | Automotive Infrastructure Dashboard Portal.
      </footer>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <MainAppLayout />
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;