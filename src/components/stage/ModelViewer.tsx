import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, useGLTF } from '@react-three/drei';
import type { Group, Mesh, MeshStandardMaterial, Object3D } from 'three';
import { Box3, Vector3 } from 'three';
import { useDexStore } from '../../store/useDexStore';
import { PROCEDURAL_MODELS } from './ProceduralPokemon';
import type { Pokemon } from '../../lib/types';

useGLTF.preload('/models/bulbasaur.glb');
useGLTF.preload('/models/charmander.glb');
useGLTF.preload('/models/squirtle.glb');

function GLBPokemon({ url, shiny }: { url: string; shiny: boolean }) {
  const { scene } = useGLTF(url) as unknown as { scene: Group };

  // Deep-clone scene + materials so toggling shiny on one instance
  // doesn't mutate the cached glTF asset.
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child: Object3D) => {
      const mesh = child as Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map((m) => m.clone())
        : mesh.material.clone();
    });
    return c;
  }, [scene]);

  // Normalize: center on origin, plant feet at y=0, scale to ~1.6 units tall.
  const { offset, scale } = useMemo(() => {
    const box = new Box3().setFromObject(cloned);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const targetH = 1.6;
    const s = size.y > 0 ? targetH / size.y : 1;
    return {
      offset: new Vector3(-center.x * s, -box.min.y * s, -center.z * s),
      scale: s,
    };
  }, [cloned]);

  useEffect(() => {
    cloned.traverse((child: Object3D) => {
      const mesh = child as Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const raw of mats) {
        const m = raw as MeshStandardMaterial;
        if (!m || !('color' in m) || !m.color) continue;
        if (shiny) {
          // multiply the diffuse texture by a warm gold tint + soft emissive glow
          m.color.setHex(0xffd07a);
          if ('emissive' in m && m.emissive) {
            m.emissive.setHex(0x4a2a00);
            m.emissiveIntensity = 0.35;
          }
        } else {
          m.color.setHex(0xffffff);
          if ('emissive' in m && m.emissive) {
            m.emissive.setHex(0x000000);
            m.emissiveIntensity = 0;
          }
        }
        m.needsUpdate = true;
      }
    });
  }, [cloned, shiny]);

  return <primitive object={cloned} position={offset} scale={[scale, scale, scale]} />;
}

function PokemonRig({ pokemon, shiny }: { pokemon: Pokemon; shiny: boolean }) {
  const ref = useRef<Group>(null);
  const isAnimating = useDexStore((s) => s.isAnimating);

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

  const Procedural = PROCEDURAL_MODELS[pokemon.id];

  return (
    <group ref={ref}>
      <Suspense
        fallback={Procedural ? <Procedural shiny={shiny} /> : null}
      >
        <GLBPokemon url={pokemon.modelUrl} shiny={shiny} />
      </Suspense>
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
      camera={{ position: [0, 1.4, 3.4], fov: 38 }}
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
        position={[0, 0, 0]}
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
        target={[0, 0.7, 0]}
      />
    </Canvas>
  );
}
