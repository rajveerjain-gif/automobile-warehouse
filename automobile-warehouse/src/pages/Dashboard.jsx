import React from 'react';
import { useCart } from '../CartContext';
import { CheckoutForm } from '../components/CheckoutForm';

export const Dashboard = () => {
  const { cart, removeFromCart, totalPrice, clearCart } = useCart();

  return (
    <div style={{ padding: '30px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
      <div>
        <h2 style={{ color: '#2d3748', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>My Active Assembly Rig (Cart)</h2>
        {cart.length === 0 ? (
          <div style={{ padding: '40px', backgroundColor: '#edf2f7', borderRadius: '8px', textAlign: 'center', color: '#4a5568' }}>
            <p style={{ fontSize: '18px', margin: 0 }}>No items assigned to custom assembly yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontSize: '30px' }}>{item.icon}</span>
                  <div>
                    <h4 style={{ margin: 0, color: '#2d3748' }}>{item.name}</h4>
                    <small style={{ color: '#718096' }}>Configured for: {item.bike}</small>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <span style={{ fontWeight: 'bold' }}>{item.qty} units</span>
                  <span style={{ color: '#2b6cb0', fontWeight: 'bold' }}>₹{item.price * item.qty}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    style={{ backgroundColor: 'transparent', border: 'none', color: '#e53e3e', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Scrap ❌
                  </button>
                </div>
              </div>
            ))}
            <button 
              onClick={clearCart}
              style={{ alignSelf: 'flex-start', padding: '8px 16px', backgroundColor: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Clear Entire Rig Configuration
            </button>
          </div>
        )}
      </div>

      <div>
        <h2 style={{ color: '#2d3748', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Summary</h2>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span>Subtotal Components:</span>
            <span style={{ fontWeight: 'bold' }}>₹{totalPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span>Logistics Dispatch Fee:</span>
            <span style={{ color: '#38a169', fontWeight: 'bold' }}>FREE</span>
          </div>
          <hr style={{ border: '0', borderTop: '1px solid #e2e8f0', margin: '15px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold', color: '#2d3748' }}>
            <span>Total Weight Cost:</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>

        {cart.length > 0 && <CheckoutForm onClearCart={clearCart} />}
      </div>
    </div>
  );
};