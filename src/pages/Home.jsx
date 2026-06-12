import React from 'react';

export const Home = ({ setView }) => {
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center', backgroundColor: '#f7fafc', minHeight: '80vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', color: '#1a202c', marginBottom: '20px' }}>
          High Performance <span style={{ color: '#3182ce' }}>2-Wheeler</span> Spare Components
        </h1>
        <p style={{ fontSize: '18px', color: '#4a5568', lineHeight: '1.6', marginBottom: '30px' }}>
          Industrial-grade gearboxes, precise breaking kits, and electronic ignition clusters for sportbikes, cruisers, and commuter setups.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <button 
            onClick={() => setView('products')} 
            style={{ padding: '15px 30px', backgroundColor: '#ecc94b', color: '#1a202c', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Explore Catalog 🛠️
          </button>
          <button 
            onClick={() => setView('dashboard')} 
            style={{ padding: '15px 30px', backgroundColor: '#1a202c', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            View Active Rig
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '60px' }}>
          <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3>⚡ Rapid Dispatch</h3>
            <p style={{ color: '#718096' }}>All parts are shipped via express channels directly to your workshop hub.</p>
          </div>
          <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3>🛡️ Verified Stock</h3>
            <p style={{ color: '#718096' }}>OEM specs certified by master mechanics for absolute configuration compatibility.</p>
          </div>
          <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3>🔒 Safe Execution</h3>
            <p style={{ color: '#718096' }}>State persistence layer matches your orders perfectly with no session drops.</p>
          </div>
        </div>
      </div>
    </div>
  );
};