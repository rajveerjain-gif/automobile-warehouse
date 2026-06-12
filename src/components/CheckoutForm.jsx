import React, { useState, useRef } from 'react';

export const CheckoutForm = ({ onClearCart }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', bikeModel: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const termsRef = useRef();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Mechanic/Customer name is required.";
    if (!formData.phone.match(/^\d{10}$/)) tempErrors.phone = "Provide a valid 10-digit delivery routing number.";
    if (!formData.bikeModel.trim()) tempErrors.bikeModel = "Target bike architecture specification is required.";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateForm();
    const isTermsAccepted = termsRef.current.checked;

    if (isValid && isTermsAccepted) {
      setSubmitted(true);
      // Delayed reset so the student/professor can read the success text first!
      setTimeout(() => {
        onClearCart();
      }, 4000);
    } else if (!isTermsAccepted) {
      setErrors(prev => ({ ...prev, terms: "You must accept garage structural liability regulations." }));
    }
  };

  if (submitted) {
    return (
      <div style={{ backgroundColor: '#c6f6d5', color: '#22543d', padding: '25px', borderRadius: '8px', textAlign: 'center', border: '2px solid #38a169', marginTop: '10px' }}>
        <h3 style={{ margin: '0 0 10px 0' }}>🔧 Order Placed Successfully!</h3>
        <p style={{ margin: 0, fontSize: '14px' }}>Your 2-wheeler spare parts order has been processed. Dispatching items from inventory warehouse soon...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ backgroundColor: '#f7fafc', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
      <h3 style={{ marginTop: 0, color: '#2d3748' }}>Instant Checkout Routing</h3>
      
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Name</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleInputChange}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
        />
        {errors.name && <span style={{ color: '#e53e3e', fontSize: '12px' }}>{errors.name}</span>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Phone Number</label>
        <input 
          type="text" 
          name="phone" 
          value={formData.phone} 
          onChange={handleInputChange}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
        />
        {errors.phone && <span style={{ color: '#e53e3e', fontSize: '12px' }}>{errors.phone}</span>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Your 2-Wheeler Model</label>
        <input 
          type="text" 
          name="bikeModel" 
          value={formData.bikeModel} 
          onChange={handleInputChange}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
        />
        {errors.bikeModel && <span style={{ color: '#e53e3e', fontSize: '12px' }}>{errors.bikeModel}</span>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input type="checkbox" ref={termsRef} />
          <span style={{ fontSize: '13px' }}>I verify compatibility of chosen components.</span>
        </label>
        {errors.terms && <span style={{ display: 'block', color: '#e53e3e', fontSize: '12px' }}>{errors.terms}</span>}
      </div>

      <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#3182ce', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
        Deploy Fleet Order
      </button>
    </form>
  );
};