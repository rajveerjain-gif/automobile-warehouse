import React from 'react';
import { useCart } from '../CartContext';
import { PartCard } from '../components/PartCard';

export const Products = () => {
  const { addToCart, isDarkMode } = useCart();

  // Expanded database mapping exactly 15 inventory components
  const warehouseInventory = [
    // --- DH/Sprocket & Chain Systems ---
    { id: 1, name: 'Rolon Brass Chain Sprocket Kit (X-Pulse 200 4V)', category: 'Drivetrain', price: 2850, bike: 'Hero X-Pulse 200', icon: '⚙️' },
    { id: 2, name: 'Rolon Induction-Hardened Sprocket Kit (Duke 200)', category: 'Drivetrain', price: 3400, bike: 'KTM Duke 200', icon: '⛓️' },
    { id: 3, name: 'Rolon High-Tensile Twin-Cylinder Chain Kit', category: 'Drivetrain', price: 6200, bike: 'RE Continental GT 650', icon: '⚙️' },
    { id: 4, name: 'Alloy Steel Heavy-Duty Sprocket Assembly', category: 'Drivetrain', price: 2950, bike: 'Bajaj Pulsar RS 200', icon: '⛓️' },
    { id: 5, name: 'Rolon Premium Lustrous Golden Brass Chain Kit', category: 'Drivetrain', price: 3150, bike: 'KTM Duke 125', icon: '✨' },
    
    // --- Commuter & Touring Drivetrains ---
    { id: 6, name: 'Heavy Duty 126-Link Commuter Sprocket Setup', category: 'Drivetrain', price: 1850, bike: 'Honda Unicorn', icon: '⚙️' },
    { id: 7, name: 'Surface-Protected Precision Chain Assembly', category: 'Drivetrain', price: 3200, bike: 'KTM Duke 250 / 390', icon: '⛓️' },
    { id: 8, name: 'Factory Spec Core Alignment Sprocket Set', category: 'Drivetrain', price: 4100, bike: 'Jawa Perak 334cc', icon: '⚙️' },
    
    // --- Yamaha FZ Specialized Spares ---
    { id: 9, name: 'Chromoly Steel Double Disc Chain Sprocket Kit', category: 'Drivetrain', price: 2650, bike: 'Yamaha FZ-S V2 / V3', icon: '⛓️' },
    { id: 10, name: 'Zinc-Nickel Anti-Rust Coated Chain Kit', category: 'Drivetrain', price: 2200, bike: 'Yamaha FZ V2 150cc', icon: '⚙️' },
    
    // --- Braking, Filtration & Suspension Core Elements ---
    { id: 11, name: 'Ceramic Composition High-Bite Brake Pads', category: 'Braking', price: 1100, bike: 'Universal Performance Calipers', icon: '🛑' },
    { id: 12, name: 'Multi-Layered High-Flow Pleated Air Filter', category: 'Filtration', price: 950, bike: 'KTM RC / Duke Series', icon: '🌪️' },
    { id: 13, name: 'Reinforced Wet-Clutch Performance Friction Plates', category: 'Engine Tech', price: 1750, bike: 'Royal Enfield Classic 350', icon: '🔄' },
    { id: 14, name: 'Heavy-Duty Insulated Wiring Harness Loom Assembly', category: 'Electrical', price: 2100, bike: 'Yamaha R15 V3 / V4', icon: '⚡' },
    { id: 15, name: 'Nitrogen Gas-Charged Adjustable Rear Monoshock', category: 'Suspension', price: 4800, bike: 'TVs Apache RTR 200 4V', icon: '🚀' }
  ];

  return (
    <div style={{ padding: '10px 0', transition: 'color 0.3s' }}>
      {/* Dynamic Header Section */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: isDarkMode ? '2px solid #374151' : '2px solid #e2e8f0', 
        paddingBottom: '15px', 
        marginBottom: '25px' 
      }}>
        <div>
          <h2 style={{ margin: 0, color: isDarkMode ? '#ecc94b' : '#1a202c' }}>Automobile Warehouse Catalog</h2>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: isDarkMode ? '#9ca3af' : '#718096' }}>
            Displaying all 15 components verified for active terminal deployment.
          </p>
        </div>
        <span style={{ 
          fontSize: '12px', 
          backgroundColor: isDarkMode ? '#1e3a8a' : '#ebf8ff', 
          color: isDarkMode ? '#60a5fa' : '#2b6cb0', 
          padding: '6px 12px', 
          borderRadius: '6px',
          fontWeight: 'bold' 
        }}>
          SYSTEM STATE: OPERATIONAL ✅
        </span>
      </div>

      {/* Responsive Grid Setup */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '25px' 
      }}>
        {warehouseInventory.map((item) => (
          <PartCard 
            key={item.id} 
            part={item} 
            onAdd={addToCart} 
          />
        ))}
      </div>
    </div>
  );
};