import React from 'react';

const CesiumGlobe = () => {
  return (
    <div 
      style={{ 
        width: '100%', 
        height: '100%', 
        backgroundColor: '#1a1a2e', 
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '16px'
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '24px', marginBottom: '12px' }}>🌍</div>
        <div>3D Globe Visualization</div>
        <div style={{ fontSize: '14px', opacity: 0.7, marginTop: '8px' }}>
          Interactive Earth view with satellite tracking
        </div>
      </div>
    </div>
  );
};

export default CesiumGlobe;
