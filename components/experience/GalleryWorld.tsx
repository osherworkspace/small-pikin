"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles, Text } from "@react-three/drei";
import { Suspense, useState } from "react";

type FrameProps = {
  position: [number, number, number];
  rotation?: [number, number, number];
  title: string;
  onSelect: (title: string) => void;
  tone: string;
};

function MemoryFrame({ position, rotation = [0, 0, 0], title, onSelect, tone }: FrameProps) {
  return (
    <group position={position} rotation={rotation} onClick={(event) => { event.stopPropagation(); onSelect(title); }}>
      <mesh>
        <boxGeometry args={[1.18, 1.48, 0.12]} />
        <meshStandardMaterial color="#d9b9a7" metalness={0.35} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0, 0.071]}>
        <planeGeometry args={[0.98, 1.27]} />
        <meshStandardMaterial color={tone} roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.49, 0.078]}>
        <planeGeometry args={[0.78, 0.24]} />
        <meshStandardMaterial color="#f7e8df" />
      </mesh>
      <Text position={[0, -0.49, 0.09]} fontSize={0.075} color="#51364d" anchorX="center" anchorY="middle">
        {title}
      </Text>
    </group>
  );
}

function GalleryScene({ onSelect }: { onSelect: (title: string) => void }) {
  return (
    <>
      <color attach="background" args={["#1b1224"]} />
      <fog attach="fog" args={["#1b1224", 8, 19]} />
      <ambientLight intensity={1.25} />
      <pointLight position={[0, 4, 2]} intensity={38} color="#ffd5c7" distance={12} />
      <pointLight position={[-4, 2, -3]} intensity={20} color="#b77dbb" distance={10} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#493044" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.2, -4.7]}>
        <boxGeometry args={[12, 6, 0.35]} />
        <meshStandardMaterial color="#4a2d50" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.2, -4.48]}>
        <boxGeometry args={[4.5, 5.3, 0.08]} />
        <meshStandardMaterial color="#6e4568" emissive="#38223e" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[-5.8, 1.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[10, 6, 0.35]} />
        <meshStandardMaterial color="#35243f" />
      </mesh>
      <mesh position={[5.8, 1.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[10, 6, 0.35]} />
        <meshStandardMaterial color="#35243f" />
      </mesh>
      <mesh position={[0, 4.25, 0]}>
        <boxGeometry args={[12, 0.25, 10]} />
        <meshStandardMaterial color="#2b1d35" />
      </mesh>
      <Float speed={1.2} floatIntensity={0.12} rotationIntensity={0.05}>
        <mesh position={[0, 2.9, -4.25]}>
          <torusGeometry args={[1.5, 0.045, 12, 80, Math.PI]} />
          <meshStandardMaterial color="#e8b8c8" emissive="#9b5c83" emissiveIntensity={0.65} />
        </mesh>
      </Float>
      <MemoryFrame position={[-3.8, 1.2, -4.43]} rotation={[0, 0.08, 0]} title="Our first memory" tone="#bd879c" onSelect={onSelect} />
      <MemoryFrame position={[0, 1.35, -4.38]} title="A day to remember" tone="#d7a6a6" onSelect={onSelect} />
      <MemoryFrame position={[3.8, 1.2, -4.43]} rotation={[0, -0.08, 0]} title="Always together" tone="#8b739f" onSelect={onSelect} />
      <MemoryFrame position={[-5.55, 1.2, -1.2]} rotation={[0, Math.PI / 2 + 0.02, 0]} title="Little moments" tone="#b989aa" onSelect={onSelect} />
      <MemoryFrame position={[5.55, 1.2, -1.2]} rotation={[0, -Math.PI / 2 - 0.02, 0]} title="The best days" tone="#c99b9e" onSelect={onSelect} />
      <Sparkles count={85} scale={[11, 5, 9]} size={2.2} speed={0.25} color="#f8d7df" opacity={0.7} />
      <OrbitControls enablePan={false} minDistance={4} maxDistance={10} minPolarAngle={Math.PI / 3.3} maxPolarAngle={Math.PI / 2.05} />
    </>
  );
}

export default function GalleryWorld() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div className="experience-stage">
      <Canvas camera={{ position: [0, 1.1, 7.7], fov: 48 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: false }}>
        <Suspense fallback={null}><GalleryScene onSelect={setSelected} /></Suspense>
      </Canvas>
      <div className="experience-hint">DRAG TO LOOK AROUND · TAP A FRAME TO EXPLORE</div>
      <div className="experience-overlay">
        <div className="eyebrow" style={{ color: "#e7bfd0" }}>A small pikin experience</div>
        <h1>A world made just for you</h1>
        <p>Explore the gallery and tap a framed memory. This is a sample world; your own photos and messages will appear here when the creator publishes an experience.</p>
      </div>
      {selected && (
        <div className="experience-modal" role="dialog" aria-modal="true" aria-labelledby="memory-title" onClick={() => setSelected(null)}>
          <div className="experience-modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="eyebrow">A memory from this world</div>
            <h2 id="memory-title">{selected}</h2>
            <p>This frame is ready for a real photograph and personal message. In the next editor phase, creators will be able to customize every memory.</p>
            <button className="btn btn-primary" onClick={() => setSelected(null)}>Back to the gallery</button>
          </div>
        </div>
      )}
    </div>
  );
}
