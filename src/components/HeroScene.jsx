import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleRing() {
  const ref = useRef();
  const count = 2000;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 3 + (Math.random() - 0.5) * 1.5;
      const height = (Math.random() - 0.5) * 0.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.002;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00f0ff"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ParticleField() {
  const ref = useRef();
  const count = 500;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
      const positions = ref.current.geometry.attributes.position.array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.0005;
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#7b2dff"
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function CentralSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.3, 1]} />
        <MeshDistortMaterial
          color="#0a0a2e"
          emissive="#00f0ff"
          emissiveIntensity={0.15}
          roughness={0.2}
          metalness={0.9}
          wireframe
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function GlowingOrbs() {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.003;
    }
  });

  const orbData = useMemo(() => [
    { pos: [4, 1, -2], color: '#ff00ff', size: 0.12 },
    { pos: [-3.5, -1.5, 1], color: '#00f0ff', size: 0.1 },
    { pos: [2, -2, 3], color: '#7b2dff', size: 0.08 },
    { pos: [-2, 2, -3], color: '#00f0ff', size: 0.15 },
    { pos: [3, 2.5, 2], color: '#ff00ff', size: 0.06 },
  ], []);

  return (
    <group ref={group}>
      {orbData.map((orb, i) => (
        <Float key={i} speed={2 + i * 0.5} floatIntensity={0.5 + i * 0.2}>
          <mesh position={orb.pos}>
            <sphereGeometry args={[orb.size, 16, 16]} />
            <meshBasicMaterial color={orb.color} transparent opacity={0.8} />
          </mesh>
          <pointLight position={orb.pos} color={orb.color} intensity={0.5} distance={5} />
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-canvas">
      <Canvas camera={{ position: [0, 0, 7], fov: 60 }}>
        <ambientLight intensity={0.1} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} color="#00f0ff" />
        <CentralSphere />
        <ParticleRing />
        <ParticleField />
        <GlowingOrbs />
      </Canvas>
    </div>
  );
}
