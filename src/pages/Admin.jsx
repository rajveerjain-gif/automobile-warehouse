import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

// Protected Route Component Simulator
export const Admin = () => {
  const { user, setUser } = useCart();
  const [triggerCrash, setTriggerCrash] = useState(false);

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev.role === 'admin' ? 'customer' : 'admin'
    }));
  };

  // Test block simulating a production system crash for the Error Boundary requirement
  if (triggerCrash) {
    throw new Error("System Crash Event triggered by simulated faulty core logic unit.");
  }

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ color: '#2d3748', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
        Protected Corporate System Gateway
      </h2>

      <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#edf2f7', borderRadius: '6px' }}>
        <p>This portal matches the <strong>SPA Protected Routing</strong> rule. Access parameters require an active <code>admin</code> access role flag.</p>
        <button 
          onClick={toggleRole}
          style={{ padding: '10px 20px', backgroundColor: '#3182ce', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Toggle Authentication Token Role (Current: {user.role})
        </button>
      </div>

      {user.role === 'admin' ? (
        <div style={{ backgroundColor: '#fff', border: '1px solid #ecc94b', borderRadius: '8px', padding: '20px', marginTop: '20px' }}>
          <h3 style={{ color: '#b7791f', marginTop: 0 }}>⚙️ Management Node Active</h3>
          <p>Global system variables and component item distribution streams operational.</p>
          
          <div style={{ border: '1px dashed #e53e3e', padding: '15px', borderRadius: '6px', marginTop: '30px' }}>
            <h4 style={{ color: '#e53e3e', marginTop: 0 }}>System Resilience Lab Testing Zone</h4>
            <p style={{ fontSize: '14px' }}>Pressing this button intentionally forces a React crash loop to demonstrate the <strong>Error Boundary & Fallback Component</strong> implementation.</p>
            <button 
              onClick={() => setTriggerCrash(true)}
              style={{ padding: '8px 16px', backgroundColor: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Simulate Core Engine Failure
            </button>
          </div>
        </div>
      ) : (
        <div style={{ backgroundColor: '#fff5f5', border: '1px solid #feb2b2', borderRadius: '8px', padding: '30px', textAlign: 'center', color: '#c53030', marginTop: '20px' }}>
          <h3>🛑 ACCESS RESTRICTED - 403 INTEL FORBIDDEN</h3>
          <p>Your current user access signature lacks active admin validation scope values.</p>
        </div>
      )}
    </div>
  );
};