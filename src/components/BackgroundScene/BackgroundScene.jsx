import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import './BackgroundScene.css';

function ParticleField() {
  const ref = useRef();
  const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00ffff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

function CentralCore() {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.2;
    meshRef.current.scale.setScalar(1 + Math.sin(time) * 0.05);
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.3, 1]} />
      <meshBasicMaterial color="#7fffd4" wireframe transparent opacity={0.2} />
    </mesh>
  );
}

const BackgroundScene = () => {
  return (
    <div className="bg-viewport">
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 2]}>
          <color attach="background" args={['#000000']} />
          <ParticleField />
          <CentralCore />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default BackgroundScene;