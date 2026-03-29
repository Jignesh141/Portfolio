import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Stars({ count = 3000 }) {
  const mesh = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    return pos;
  }, [count]);

  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 1.5 + 0.5;
    }
    return s;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x += 0.0001;
      mesh.current.rotation.y += 0.0002;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#00f0ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ShootingStar() {
  const ref = useRef();
  const speed = useMemo(() => Math.random() * 0.5 + 0.3, []);
  const startPos = useMemo(() => ({
    x: (Math.random() - 0.5) * 60,
    y: Math.random() * 30 + 10,
    z: (Math.random() - 0.5) * 30 - 20,
  }), []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x -= speed * 0.3;
      ref.current.position.y -= speed * 0.15;

      if (ref.current.position.y < -20) {
        ref.current.position.set(startPos.x, startPos.y, startPos.z);
      }
    }
  });

  return (
    <mesh ref={ref} position={[startPos.x, startPos.y, startPos.z]}>
      <sphereGeometry args={[0.03, 6, 6]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.8} />
    </mesh>
  );
}

export default function Starfield() {
  return (
    <div className="starfield">
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
        <Stars />
        {[...Array(5)].map((_, i) => (
          <ShootingStar key={i} />
        ))}
      </Canvas>
    </div>
  );
}
