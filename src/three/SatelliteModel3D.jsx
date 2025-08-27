import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

// Interactive Satellite Model Component
const InteractiveSatellite = () => {
  const satelliteRef = useRef();
  const solarPanelRef1 = useRef();
  const solarPanelRef2 = useRef();

  useFrame((state) => {
    if (satelliteRef.current) {
      satelliteRef.current.rotation.y += 0.005;
    }
    
    // Animate solar panels
    if (solarPanelRef1.current && solarPanelRef2.current) {
      const time = state.clock.elapsedTime;
      solarPanelRef1.current.rotation.z = Math.sin(time * 0.5) * 0.1;
      solarPanelRef2.current.rotation.z = -Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <group ref={satelliteRef}>
      {/* Main Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1, 1]} />
        <meshPhongMaterial color="#C0C0C0" />
      </mesh>
      
      {/* Solar Panels */}
      <mesh ref={solarPanelRef1} position={[-1.5, 0, 0]}>
        <boxGeometry args={[0.05, 2, 3]} />
        <meshPhongMaterial color="#0066CC" />
      </mesh>
      <mesh ref={solarPanelRef2} position={[1.5, 0, 0]}>
        <boxGeometry args={[0.05, 2, 3]} />
        <meshPhongMaterial color="#0066CC" />
      </mesh>
      
      {/* Antenna */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
        <meshPhongMaterial color="#FFD700" />
      </mesh>
      
      {/* Communication Dish */}
      <mesh position={[0, 0, 0.7]} rotation={[Math.PI / 4, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 0.1, 16]} />
        <meshPhongMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Thrusters */}
      {[
        [-0.5, -0.3, -0.6],
        [0.5, -0.3, -0.6],
        [-0.5, 0.3, -0.6],
        [0.5, 0.3, -0.6]
      ].map((position, index) => (
        <mesh key={index} position={position}>
          <cylinderGeometry args={[0.05, 0.08, 0.2, 8]} />
          <meshPhongMaterial color="#333333" />
        </mesh>
      ))}
      
      {/* Labels */}
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        Earth Observation Satellite
      </Text>
    </group>
  );
};

// Debris Field Visualization
const DebrisField = () => {
  const debrisRef = useRef();
  
  useFrame(() => {
    if (debrisRef.current) {
      debrisRef.current.rotation.y += 0.002;
    }
  });

  const debrisPositions = Array.from({ length: 100 }, () => ({
    x: (Math.random() - 0.5) * 20,
    y: (Math.random() - 0.5) * 20,
    z: (Math.random() - 0.5) * 20,
    size: Math.random() * 0.1 + 0.02,
  }));

  return (
    <group ref={debrisRef}>
      {debrisPositions.map((debris, index) => (
        <mesh key={index} position={[debris.x, debris.y, debris.z]}>
          <sphereGeometry args={[debris.size, 8, 6]} />
          <meshBasicMaterial color="#FF4444" />
        </mesh>
      ))}
    </group>
  );
};

const SatelliteModel3D = () => {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '400px' }}>
      <Canvas camera={{ position: [5, 3, 5], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444FF" />
        
        <InteractiveSatellite />
        <DebrisField />
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={true} 
          enableRotate={true}
          minDistance={3}
          maxDistance={20}
        />
        
        {/* Space backdrop */}
        <mesh>
          <sphereGeometry args={[50, 32, 32]} />
          <meshBasicMaterial color="#000011" side={THREE.BackSide} />
        </mesh>
      </Canvas>
    </div>
  );
};

export default SatelliteModel3D;
