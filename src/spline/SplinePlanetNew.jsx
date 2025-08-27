import React, { useState, useEffect } from 'react';
import { Loader, AlertCircle, Maximize2, RotateCcw } from 'lucide-react';

// Spline planet URLs mapping
const PLANET_MODELS = {
  sun: 'https://app.spline.design/community/file/64dbb202-f0a9-4c72-87a2-7b205ce4c8f3',
  mercury: 'https://app.spline.design/community/file/38e04064-f09b-4d1e-b006-2ec9cddf02a5',
  venus: 'https://app.spline.design/community/file/e6300972-f4a8-4d23-86a2-953ad3810044',
  earth: 'https://app.spline.design/community/file/6ce0b8f7-face-404d-8490-72a8570a88dc',
  mars: 'https://app.spline.design/community/file/40643f3f-ecd5-4387-9bd6-95bc0299e39e',
  jupiter: 'https://app.spline.design/community/file/06c4b6e0-8e60-43c1-8327-346efa6559b2',
  saturn: 'https://app.spline.design/community/file/f4fc839f-5cd8-491d-ac3a-5bb17defeea5',
  uranus: 'https://app.spline.design/community/file/bf1c301a-7620-4b6b-8096-9391e209ce10',
  neptune: 'https://app.spline.design/community/file/5cb7d0df-09d1-4841-93e5-0c398ccd7e65',
  moon: 'https://app.spline.design/community/file/eae3928d-bf04-4ed9-861c-6564d28cb7fd'
};

const SplinePlanet = ({ 
  planet, 
  className = "",
  showControls = true,
  showInfo = true 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const modelUrl = PLANET_MODELS[planet.toLowerCase()];

  useEffect(() => {
    if (!modelUrl) {
      setHasError(true);
      return;
    }
    
    setIsLoaded(false);
    setHasError(false);
  }, [planet, modelUrl]);

  const handleIframeLoad = () => {
    setIsLoaded(true);
    
    // Enhanced method to hide Spline branding
    setTimeout(() => {
      try {
        const iframe = document.querySelector(`#spline-${planet}`);
        if (iframe && iframe.contentDocument) {
          const iframeDoc = iframe.contentDocument;
          
          // Add comprehensive CSS to hide branding
          const style = iframeDoc.createElement('style');
          style.textContent = `
            /* Hide all Spline branding and UI */
            .spline-watermark, 
            .spline-logo, 
            .spline-brand,
            [data-testid*="logo"],
            [data-testid*="watermark"],
            [data-testid*="auth"],
            .auth-button,
            .login-button,
            .signup-button,
            .spline-ui-overlay,
            .spline-toolbar,
            .spline-menu,
            .spline-controls,
            header,
            nav,
            .header,
            .navigation,
            .toolbar,
            .menu-bar,
            .watermark,
            .brand,
            .logo {
              display: none !important;
              visibility: hidden !important;
              opacity: 0 !important;
            }
            
            body {
              overflow: hidden !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            
            canvas {
              outline: none !important;
              border: none !important;
            }
          `;
          
          if (iframeDoc.head) {
            iframeDoc.head.appendChild(style);
          }
        }
      } catch (err) {
        console.log('Cross-origin iframe styling limited');
      }
    }, 1500);
  };

  const handleIframeError = () => {
    setHasError(true);
    setIsLoaded(false);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const resetView = () => {
    const iframe = document.querySelector(`#spline-${planet}`);
    if (iframe) {
      iframe.src = iframe.src;
      setIsLoaded(false);
    }
  };

  if (!modelUrl) {
    return (
      <div className={`bg-black/20 rounded-xl p-8 flex items-center justify-center ${className}`}>
        <div className="text-center">
          <AlertCircle size={48} className="text-red-400 mb-4 mx-auto" />
          <div className="text-red-400 mb-2 font-semibold">Model Not Available</div>
          <div className="text-sm text-gray-400">
            3D model for {planet} is not available
          </div>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className={`bg-black/20 rounded-xl p-8 flex items-center justify-center ${className}`}>
        <div className="text-center">
          <AlertCircle size={48} className="text-yellow-400 mb-4 mx-auto" />
          <div className="text-yellow-400 mb-2 font-semibold">Loading Error</div>
          <div className="text-sm text-gray-400 mb-4">
            Failed to load 3D model for {planet}
          </div>
          <button 
            onClick={resetView}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm text-white transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black ${className} ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/80 backdrop-blur-sm">
          <div className="text-center">
            <Loader size={32} className="animate-spin text-blue-400 mb-4 mx-auto" />
            <div className="text-sm text-gray-300">
              Loading 3D model of {planet}...
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Controls */}
      {showControls && isLoaded && (
        <div className="absolute top-4 right-4 z-30 flex gap-2">
          <button
            onClick={resetView}
            className="p-2 bg-black/60 hover:bg-black/80 rounded-lg text-white/80 hover:text-white transition-all backdrop-blur-sm border border-white/10"
            title="Reset view"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-2 bg-black/60 hover:bg-black/80 rounded-lg text-white/80 hover:text-white transition-all backdrop-blur-sm border border-white/10"
            title="Toggle fullscreen"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      )}
      
      {/* Enhanced Spline iframe */}
      <iframe
        id={`spline-${planet}`}
        src={`${modelUrl}?autoplay=1&controls=0&logo=0&info=0&help=0&ui=0&branding=0`}
        className="w-full h-full border-none"
        title={`Interactive 3D model of ${planet}`}
        loading="lazy"
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        allow="camera; microphone; xr-spatial-tracking; gyroscope; accelerometer"
        style={{
          minHeight: '400px',
          background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(20,20,40,0.9) 100%)',
          border: 'none',
          outline: 'none'
        }}
        referrerPolicy="no-referrer"
      />
      
      {/* Enhanced Model Info Overlay */}
      {showInfo && (
        <div className="absolute bottom-4 left-4 right-4 z-30">
          <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {planet.charAt(0).toUpperCase() + planet.slice(1)}
                  </div>
                  <div className="text-xs text-gray-400">
                    Interactive 3D Model
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">
                  Drag to rotate • Scroll to zoom
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen exit button */}
      {isFullscreen && (
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 left-4 z-40 p-3 bg-black/80 hover:bg-black/90 rounded-lg text-white transition-all backdrop-blur-sm border border-white/20"
        >
          Exit Fullscreen
        </button>
      )}
    </div>
  );
};

export default SplinePlanet;
