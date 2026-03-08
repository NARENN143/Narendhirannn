import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center, Text, Float } from '@react-three/drei';
import { CustomDesign } from '../types';
import { IPL_TEAMS } from '../constants';
import { Suspense, useState } from 'react';

interface Jersey3DProps {
  design: CustomDesign;
}

function ShirtModel({ design }: Jersey3DProps) {
  const team = IPL_TEAMS.find(t => t.id === design.team);
  
  return (
    <group>
      {/* Torso */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1.1, 2.2, 32]} />
        <meshStandardMaterial color={design.colors.primary} roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Shoulders */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[2.2, 0.6, 0.8]} />
        <meshStandardMaterial color={design.colors.secondary} />
      </mesh>

      {/* Sleeves */}
      <mesh position={[-1.3, 0.6, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.8, 16]} />
        <meshStandardMaterial color={design.colors.secondary} />
      </mesh>
      <mesh position={[1.3, 0.6, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.8, 16]} />
        <meshStandardMaterial color={design.colors.secondary} />
      </mesh>

      {/* Collar */}
      <mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.05, 16, 32]} />
        <meshStandardMaterial color={design.colors.secondary} />
      </mesh>

      {/* Text on Back */}
      <Suspense fallback={null}>
        <Text
          position={[0, 0.6, 0.55]}
          fontSize={0.18}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {design.playerName.toUpperCase() || 'PLAYER'}
        </Text>

        <Text
          position={[0, -0.1, 0.55]}
          fontSize={0.7}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {design.playerNumber || '00'}
        </Text>
      </Suspense>

      {/* Front Accent */}
      <mesh position={[0, 0.4, -0.55]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.6, 0.6]} />
        <meshStandardMaterial color="white" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

export default function Jersey3D({ design }: Jersey3DProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full h-[500px] bg-zinc-950 rounded-3xl overflow-hidden border border-white/10 relative group flex items-center justify-center">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-zinc-950">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Initializing 3D Engine...</p>
          </div>
        </div>
      )}

      <div className="absolute top-6 left-6 z-10">
        <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Live 3D Preview</span>
      </div>
      
      <div className="w-full h-full">
        <Canvas 
          shadows 
          camera={{ position: [0, 0, 5], fov: 45 }} 
          gl={{ antialias: true }}
          onCreated={() => setIsLoaded(true)}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={1} />
            <pointLight position={[5, 5, 5]} intensity={1.5} castShadow />
            <pointLight position={[-5, -5, -5]} intensity={0.5} />
            
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
              <Center top>
                <ShirtModel design={design} />
              </Center>
            </Float>

            <OrbitControls 
              enableZoom={false} 
              minPolarAngle={Math.PI / 4} 
              maxPolarAngle={Math.PI / 1.5}
              makeDefault
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute bottom-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-[10px] text-white/50 font-medium">DRAG TO ROTATE</p>
      </div>
    </div>
  );
}
