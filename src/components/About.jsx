import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { aboutText } from '../constants';

function AnimatedTorus() {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ref.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshDistortMaterial
          color="#0a0a2e"
          emissive="#7b2dff"
          emissiveIntensity={0.3}
          roughness={0.1}
          metalness={0.95}
          wireframe
          distort={0.2}
          speed={3}
        />
      </mesh>
      <pointLight position={[2, 2, 2]} color="#00f0ff" intensity={1} distance={10} />
      <pointLight position={[-2, -2, -2]} color="#ff00ff" intensity={0.5} distance={10} />
    </Float>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="section" id="about" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="section-subtitle">Get to know me</p>
        <h2 className="section-title">About Me</h2>
        <div className="section-line"></div>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="about-3d"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
            <ambientLight intensity={0.2} />
            <AnimatedTorus />
          </Canvas>
        </motion.div>

        <motion.div
          className="about-text"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p variants={itemVariants}>{aboutText.intro}</motion.p>
          <motion.p variants={itemVariants}>{aboutText.description}</motion.p>
          <motion.p variants={itemVariants}>
            <span className="highlight">{aboutText.highlight}</span>
          </motion.p>

          <motion.div className="about-stats" variants={itemVariants}>
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Projects Built</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
