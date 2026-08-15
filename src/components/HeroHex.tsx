import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

function GlowingHex() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.8;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[2, 0]} />
        <meshPhysicalMaterial
          color="#ff006e"
          emissive="#ff006e"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.8}
          wireframe
        />
      </mesh>

      {/* Inner solid core */}
      <mesh>
        <octahedronGeometry args={[1.5, 0]} />
        <meshPhysicalMaterial
          color="#9d4edd"
          roughness={0.2}
          metalness={1}
          transmission={0.5}
          thickness={1}
        />
      </mesh>
    </Float>
  );
}

export default function HeroHex() {
  return (
    <div className="w-full h-[40vh] md:h-[50vh] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#cbf3f0" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#ffbe0b" />
        <GlowingHex />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />
      </Canvas>
    </div>
  );
}
