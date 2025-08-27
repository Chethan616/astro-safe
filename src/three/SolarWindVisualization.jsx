import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Solar Wind Particles Component
const SolarWindParticles = ({ count = 1000 }) => {
  const meshRef = useRef();
  const particlesRef = useRef();

  useEffect(() => {
    if (!meshRef.current) return;

    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Position particles in a sphere around the sun (center)
      const radius = Math.random() * 10 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      // Set velocities pointing outward from center
      const speed = Math.random() * 0.02 + 0.01;
      velocities[i * 3] = (positions[i * 3] / radius) * speed;
      velocities[i * 3 + 1] = (positions[i * 3 + 1] / radius) * speed;
      velocities[i * 3 + 2] = (positions[i * 3 + 2] / radius) * speed;

      // Color particles (yellow to orange gradient)
      const intensity = Math.random() * 0.5 + 0.5;
      colors[i * 3] = intensity; // R
      colors[i * 3 + 1] = intensity * 0.7; // G
      colors[i * 3 + 2] = 0; // B
    }

    meshRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    meshRef.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    particlesRef.current = { velocities, count };
  }, [count]);

  useFrame(() => {
    if (!meshRef.current || !particlesRef.current) return;

    const positions = meshRef.current.geometry.attributes.position.array;
    const { velocities, count } = particlesRef.current;

    for (let i = 0; i < count; i++) {
      // Update positions
      positions[i * 3] += velocities[i * 3];
      positions[i * 3 + 1] += velocities[i * 3 + 1];
      positions[i * 3 + 2] += velocities[i * 3 + 2];

      // Reset particles that have moved too far
      const distance = Math.sqrt(
        positions[i * 3] ** 2 + positions[i * 3 + 1] ** 2 + positions[i * 3 + 2] ** 2
      );

      if (distance > 20) {
        // Reset to center with new random direction
        const radius = Math.random() * 2 + 1;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);

        const speed = Math.random() * 0.02 + 0.01;
        velocities[i * 3] = (positions[i * 3] / radius) * speed;
        velocities[i * 3 + 1] = (positions[i * 3 + 1] / radius) * speed;
        velocities[i * 3 + 2] = (positions[i * 3 + 2] / radius) * speed;
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry />
      <pointsMaterial size={0.1} vertexColors transparent opacity={0.8} />
    </points>
  );
};

// Central Sun Component
const Sun = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial color="#FFA500" />
    </mesh>
  );
};

// Main Solar Wind Visualization Component
const SolarWindVisualization = () => {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '300px' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        
        <Sun />
        <SolarWindParticles count={800} />
        
        {/* Controls */}
        {/* <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} /> */}
      </Canvas>
    </div>
  );
};

export default SolarWindVisualization;
