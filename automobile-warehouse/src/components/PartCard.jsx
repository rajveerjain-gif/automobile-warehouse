import React, { useState } from 'react';

export const PartCard = ({ part, onAdd }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: isHovered ? '0 10px 15px rgba(0,0,0,0.15)' : '0 4px 6px rgba(0,0,0,0.05)',
    transform: isHovered ? 'translateY(-5px)' : 'none',
    transition: 'all 0.3s ease',
    border: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '320px'
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        <div style={{ fontSize: '40px', marginBottom: '10px', textAlign: 'center' }}>{part.icon}</div>
        <h3 style={{ margin: '0 0 10px 0', color: '#2d3748' }}>{part.name}</h3>
        <p style={{ margin: '0 0 10px 0', color: '#718096', fontSize: '14px' }}>Fits: {part.bike}</p>
        <span style={{ inlineBlock: 'true', padding: '3px 8px', backgroundColor: '#edf2f7', borderRadius: '4px', fontSize: '12px', color: '#4a5568' }}>
          {part.category}
        </span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#2b6cb0' }}>₹{part.price}</span>
        <button 
          onClick={() => onAdd(part)}
          style={{
            backgroundColor: isHovered ? '#ecc94b' : '#1a202c',
            color: isHovered ? '#1a202c' : '#fff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};