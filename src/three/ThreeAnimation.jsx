import React from 'react';
import RocketAnimation from './RocketAnimation';
import SatelliteModel3D from './SatelliteModel3D';
import SolarWindVisualization from './SolarWindVisualization';

const ThreeAnimation = ({ animationType = 'rocket', ...props }) => {
  switch (animationType) {
    case 'rocket':
      return <RocketAnimation {...props} />;
    case 'satellite':
      return <SatelliteModel3D {...props} />;
    case 'solarWind':
      return <SolarWindVisualization {...props} />;
    default:
      return <RocketAnimation {...props} />;
  }
};

export default ThreeAnimation;
