import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Rocket component
const Rocket = () => {
  const rocketRef = useRef();
  const exhaustRef = useRef();

  useFrame((state) => {
    if (rocketRef.current) {
      // Gentle rotation animation
      rocketRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    
    if (exhaustRef.current) {
      // Animate exhaust flames
      exhaustRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.3;
      exhaustRef.current.material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * 8) * 0.3;
    }
  });

  return (
    <group ref={rocketRef}>
      {/* Rocket Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 4, 8]} />
        <meshPhongMaterial color="#E8E8E8" />
      </mesh>
      
      {/* Rocket Nose Cone */}
      <mesh position={[0, 2.5, 0]}>
        <coneGeometry args={[0.3, 1, 8]} />
        <meshPhongMaterial color="#FF4444" />
      </mesh>
      
      {/* Rocket Fins */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, -1.8, 0]} rotation={[0, (i * Math.PI) / 2, Math.PI / 4]}>
          <boxGeometry args={[0.8, 0.1, 0.4]} />
          <meshPhongMaterial color="#333333" />
        </mesh>
      ))}
      
      {/* Engine Nozzles */}
      {[-0.15, 0.15].map((x, i) => (
        <mesh key={i} position={[x, -2.2, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 0.4, 8]} />
          <meshPhongMaterial color="#444444" />
        </mesh>
      ))}
      
      {/* Exhaust Flames */}
      <group ref={exhaustRef} position={[0, -2.6, 0]}>
        <mesh position={[-0.15, 0, 0]}>
          <coneGeometry args={[0.1, 0.8, 6]} />
          <meshBasicMaterial color="#FF6600" transparent opacity={0.8} />
        </mesh>
        <mesh position={[0.15, 0, 0]}>
          <coneGeometry args={[0.1, 0.8, 6]} />
          <meshBasicMaterial color="#FF6600" transparent opacity={0.8} />
        </mesh>
        {/* Inner blue flames */}
        <mesh position={[-0.15, 0.1, 0]}>
          <coneGeometry args={[0.05, 0.4, 6]} />
          <meshBasicMaterial color="#0066FF" transparent opacity={0.9} />
        </mesh>
        <mesh position={[0.15, 0.1, 0]}>
          <coneGeometry args={[0.05, 0.4, 6]} />
          <meshBasicMaterial color="#0066FF" transparent opacity={0.9} />
        </mesh>
      </group>
      
      {/* SpaceX Logo Area (simplified) */}
      <mesh position={[0, 0.5, 0.31]}>
        <boxGeometry args={[0.8, 0.3, 0.01]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </group>
  );
};

// Launch Platform
const LaunchPlatform = () => {
  return (
    <group position={[0, -3.5, 0]}>
      {/* Platform Base */}
      <mesh>
        <cylinderGeometry args={[2, 2, 0.2, 16]} />
        <meshPhongMaterial color="#666666" />
      </mesh>
      
      {/* Support Towers */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i * Math.PI) / 2;
        const x = Math.cos(angle) * 1.5;
        const z = Math.sin(angle) * 1.5;
        
        return (
          <mesh key={i} position={[x, 1, z]}>
            <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
            <meshPhongMaterial color="#888888" />
          </mesh>
        );
      })}
      
      {/* Platform Details */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 0.1, 16]} />
        <meshPhongMaterial color="#444444" />
      </mesh>
    </group>
  );
};

// Main Rocket Animation Component
const RocketAnimation = () => {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '300px' }}>
      <Canvas camera={{ position: [5, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#4444FF" />
        
        <Rocket />
        <LaunchPlatform />
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          enableRotate={true}
          minDistance={3}
          maxDistance={15}
          target={[0, 0, 0]}
        />
        
        {/* Ground Plane */}
        <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshPhongMaterial color="#2a4d3a" />
        </mesh>
        
        {/* Sky backdrop */}
        <mesh position={[0, 0, -10]}>
          <sphereGeometry args={[50, 32, 32]} />
          <meshBasicMaterial color="#87CEEB" side={THREE.BackSide} />
        </mesh>
      </Canvas>
    </div>
  );
};

export default RocketAnimation;
