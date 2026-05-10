import type { ComponentType } from 'react';

type ModelProps = { shiny?: boolean };

function BulbasaurModel({ shiny = false }: ModelProps) {
  const body = shiny ? '#7ad9b6' : '#7fa86b';
  const bulb = shiny ? '#ffd1a4' : '#a5c47a';
  const dark = '#1a1a1a';
  const spot = shiny ? '#5e8a52' : '#3e6a40';
  return (
    <group position={[0, -0.2, 0]}>
      {/* body */}
      <mesh position={[0, 0.35, 0]} scale={[1.15, 0.92, 1]} castShadow receiveShadow>
        <sphereGeometry args={[0.6, 40, 40]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      {/* spots on side */}
      <mesh position={[0.45, 0.5, 0.15]} scale={[0.18, 0.12, 0.05]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={spot} />
      </mesh>
      <mesh position={[-0.45, 0.5, 0.15]} scale={[0.18, 0.12, 0.05]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={spot} />
      </mesh>
      {/* bulb base */}
      <mesh position={[0, 0.78, -0.18]} scale={[1.2, 1, 1]} castShadow>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color={bulb} roughness={0.6} />
      </mesh>
      {/* bulb leaves */}
      <mesh position={[0.18, 0.95, -0.18]} rotation={[0.3, 0, 0.4]} scale={[0.18, 0.04, 0.3]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={bulb} />
      </mesh>
      <mesh position={[-0.18, 0.95, -0.18]} rotation={[0.3, 0, -0.4]} scale={[0.18, 0.04, 0.3]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={bulb} />
      </mesh>
      <mesh position={[0, 1.0, 0]} rotation={[-0.5, 0, 0]} scale={[0.15, 0.04, 0.3]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={bulb} />
      </mesh>
      {/* eyes */}
      <mesh position={[0.22, 0.55, 0.5]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[-0.22, 0.55, 0.5]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[0.22, 0.55, 0.55]}>
        <sphereGeometry args={[0.038, 16, 16]} />
        <meshStandardMaterial color={dark} />
      </mesh>
      <mesh position={[-0.22, 0.55, 0.55]}>
        <sphereGeometry args={[0.038, 16, 16]} />
        <meshStandardMaterial color={dark} />
      </mesh>
      {/* feet */}
      <mesh position={[0.32, -0.05, 0.32]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.32, -0.05, 0.32]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[0.32, -0.05, -0.32]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.32, -0.05, -0.32]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
    </group>
  );
}

function CharmanderModel({ shiny = false }: ModelProps) {
  const body = shiny ? '#ffe28a' : '#ee9868';
  const belly = shiny ? '#fff5d4' : '#f9d68c';
  const dark = '#1a1a1a';
  return (
    <group position={[0, -0.15, 0]}>
      {/* body */}
      <mesh position={[0, 0.35, 0]} scale={[0.9, 1.1, 0.85]} castShadow receiveShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      {/* belly */}
      <mesh position={[0, 0.32, 0.32]} scale={[0.7, 0.85, 0.4]}>
        <sphereGeometry args={[0.4, 24, 24]} />
        <meshStandardMaterial color={belly} roughness={0.7} />
      </mesh>
      {/* head */}
      <mesh position={[0, 0.95, 0.04]} scale={[1.1, 0.95, 1.1]} castShadow>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* snout */}
      <mesh position={[0, 0.85, 0.32]} scale={[0.6, 0.5, 0.5]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* eyes */}
      <mesh position={[0.14, 1.02, 0.27]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[-0.14, 1.02, 0.27]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[0.14, 1.02, 0.31]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshStandardMaterial color={dark} />
      </mesh>
      <mesh position={[-0.14, 1.02, 0.31]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshStandardMaterial color={dark} />
      </mesh>
      {/* arms */}
      <mesh position={[0.42, 0.45, 0]} rotation={[0, 0, -0.4]}>
        <capsuleGeometry args={[0.08, 0.18, 8, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.42, 0.45, 0]} rotation={[0, 0, 0.4]}>
        <capsuleGeometry args={[0.08, 0.18, 8, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* tail base */}
      <mesh position={[0, 0.15, -0.45]} rotation={[Math.PI / 5, 0, 0]} castShadow>
        <coneGeometry args={[0.13, 0.5, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* flame outer */}
      <mesh position={[0, 0.5, -0.78]} rotation={[Math.PI / 4, 0, 0]}>
        <coneGeometry args={[0.18, 0.4, 16]} />
        <meshStandardMaterial color="#ff7a3e" emissive="#ff5722" emissiveIntensity={0.7} toneMapped={false} />
      </mesh>
      {/* flame core */}
      <mesh position={[0, 0.55, -0.88]} rotation={[Math.PI / 4, 0, 0]}>
        <coneGeometry args={[0.09, 0.22, 16]} />
        <meshStandardMaterial color="#ffe28a" emissive="#ffcc66" emissiveIntensity={0.9} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0.55, -0.85]} intensity={0.6} distance={2} color="#ff8a4a" />
      {/* feet */}
      <mesh position={[0.2, -0.12, 0.05]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.2, -0.12, 0.05]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
    </group>
  );
}

function SquirtleModel({ shiny = false }: ModelProps) {
  const body = shiny ? '#a8d990' : '#7c9fd8';
  const shell = shiny ? '#a06850' : '#8a6a3c';
  const shellLight = shiny ? '#e6c290' : '#c89456';
  const belly = shiny ? '#ffe9c2' : '#fff1d4';
  const dark = '#1a1a1a';
  return (
    <group position={[0, -0.15, 0]}>
      {/* body */}
      <mesh position={[0, 0.35, 0]} scale={[0.95, 1, 0.95]} castShadow receiveShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={body} roughness={0.7} />
      </mesh>
      {/* shell back */}
      <mesh position={[0, 0.4, -0.18]} scale={[1.1, 1.05, 0.75]} castShadow>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color={shell} roughness={0.5} />
      </mesh>
      {/* shell rim */}
      <mesh position={[0, 0.38, 0]} scale={[1, 1, 0.5]}>
        <torusGeometry args={[0.55, 0.07, 16, 32]} />
        <meshStandardMaterial color={shellLight} roughness={0.5} />
      </mesh>
      {/* belly plate */}
      <mesh position={[0, 0.35, 0.32]} scale={[0.65, 0.85, 0.35]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color={belly} roughness={0.7} />
      </mesh>
      {/* head */}
      <mesh position={[0, 0.95, 0.04]} scale={[1.05, 0.95, 1.05]} castShadow>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* cheeks */}
      <mesh position={[0.28, 0.88, 0.18]} scale={[0.5, 0.4, 0.4]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.28, 0.88, 0.18]} scale={[0.5, 0.4, 0.4]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* eyes */}
      <mesh position={[0.13, 1.02, 0.28]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[-0.13, 1.02, 0.28]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[0.13, 1.02, 0.32]}>
        <sphereGeometry args={[0.034, 16, 16]} />
        <meshStandardMaterial color={dark} />
      </mesh>
      <mesh position={[-0.13, 1.02, 0.32]}>
        <sphereGeometry args={[0.034, 16, 16]} />
        <meshStandardMaterial color={dark} />
      </mesh>
      {/* arms */}
      <mesh position={[0.4, 0.45, 0.08]} rotation={[0, 0, -0.4]}>
        <capsuleGeometry args={[0.09, 0.18, 8, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.4, 0.45, 0.08]} rotation={[0, 0, 0.4]}>
        <capsuleGeometry args={[0.09, 0.18, 8, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* feet */}
      <mesh position={[0.22, -0.1, 0.12]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      <mesh position={[-0.22, -0.1, 0.12]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.18, 16]} />
        <meshStandardMaterial color={body} />
      </mesh>
      {/* tail */}
      <mesh position={[0, 0.32, -0.62]} rotation={[Math.PI / 2.3, 0, 0]}>
        <coneGeometry args={[0.1, 0.32, 12]} />
        <meshStandardMaterial color={shellLight} />
      </mesh>
    </group>
  );
}

export const PROCEDURAL_MODELS: Record<number, ComponentType<ModelProps>> = {
  1: BulbasaurModel,
  4: CharmanderModel,
  7: SquirtleModel,
};
