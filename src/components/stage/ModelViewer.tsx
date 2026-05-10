import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';
import type { Group } from 'three';
import { useDexStore } from '../../store/useDexStore';
import { PROCEDURAL_MODELS } from './ProceduralPokemon';
import type { Pokemon } from '../../lib/types';

function PokemonRig({ pokemon, shiny }: { pokemon: Pokemon; shiny: boolean }) {
  const ref = useRef<Group>(null);
  const isAnimating = useDexStore((s) => s.isAnimating);
  const Comp = PROCEDURAL_MODELS[pokemon.id];

  useFrame((state) => {
    if (!ref.current) return;
    const baseYaw = -0.45;
    if (isAnimating) {
      const t = state.clock.elapsedTime;
      ref.current.position.y = Math.sin(t * 1.3) * 0.04;
      ref.current.rotation.y = baseYaw + Math.sin(t * 0.45) * 0.08;
    } else {
      ref.current.position.y = 0;
      ref.current.rotation.y = baseYaw;
    }
  });

  if (!Comp) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#aaa" />
      </mesh>
    );
  }

  return (
    <group ref={ref}>
      <Comp shiny={shiny} />
    </group>
  );
}

export function ModelViewer({
  pokemon,
  shiny = false,
}: {
  pokemon: Pokemon;
  shiny?: boolean;
}) {
  const isAutoRotating = useDexStore((s) => s.isAutoRotating);

  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.2, 3], fov: 42 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[3, 4, 2]}
        intensity={0.9}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3, 2, -1]} intensity={0.25} />
      <PokemonRig pokemon={pokemon} shiny={shiny} />
      <ContactShadows
        position={[0, -0.45, 0]}
        opacity={0.4}
        scale={5}
        blur={2.4}
        far={2}
      />
      <Environment preset="park" />
      <OrbitControls
        enablePan={false}
        autoRotate={isAutoRotating}
        autoRotateSpeed={1.5}
        minDistance={1.6}
        maxDistance={5.5}
        target={[0, 0.4, 0]}
      />
    </Canvas>
  );
}
