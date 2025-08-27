import React from 'react';

const SplineEmbed = ({ url, fallbackContent = "Interactive 3D Satellite Model Loading..." }) => {
  // For demonstration, we'll show a placeholder with CSS animation
  // In a real project, you would embed the actual Spline viewer
  // using: https://app.spline.design/library -> Export -> React
  
  return (
    <div className="spline-container w-full h-full relative overflow-hidden bg-gradient-to-br from-blue-900 to-black">
      {/* Placeholder for Spline embed - In production, replace with actual Spline viewer */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="satellite-animation mb-4">
            {/* CSS-animated satellite placeholder */}
            <div className="relative w-32 h-32 mx-auto">
              {/* Satellite body */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-12 bg-gray-300 rounded"></div>
              
              {/* Solar panels */}
              <div className="absolute top-1/2 left-2 transform -translate-y-1/2 w-6 h-16 bg-blue-400 rounded animate-pulse"></div>
              <div className="absolute top-1/2 right-2 transform -translate-y-1/2 w-6 h-16 bg-blue-400 rounded animate-pulse"></div>
              
              {/* Antenna */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-white rounded"></div>
              
              {/* Orbit ring */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white rounded-full opacity-30 animate-spin"></div>
            </div>
          </div>
          
          <p className="text-gray-300 text-sm mt-4">
            {fallbackContent}
          </p>
          
          {/* Instructions for embedding real Spline */}
          <div className="mt-6 text-xs text-gray-500 max-w-md mx-auto">
            <p className="mb-2">To embed your Spline 3D model:</p>
            <ol className="text-left list-decimal list-inside space-y-1">
              <li>Create your 3D model in Spline (spline.design)</li>
              <li>Export as React component</li>
              <li>Replace this placeholder with the Spline component</li>
              <li>Or use iframe embed with your published Spline URL</li>
            </ol>
          </div>
        </div>
      </div>
      
      {/* Particle effect background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${2 + Math.random() * 3}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      {/* CSS Animations */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        .satellite-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

// Alternative iframe-based Spline embed (comment out the above and use this for real Spline projects)
export const SplineIframeEmbed = ({ splineUrl, width = "100%", height = "100%" }) => {
  return (
    <iframe
      src={splineUrl}
      width={width}
      height={height}
      frameBorder="0"
      className="w-full h-full rounded-lg"
      title="Spline 3D Scene"
      allowFullScreen
    />
  );
};

export default SplineEmbed;
