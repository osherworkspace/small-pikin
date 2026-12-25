"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Html, OrbitControls, Sparkles, Text, useTexture } from "@react-three/drei";
import { Suspense, useState } from "react";

const photos = [
  { src: "/fauxeeyah/birthday-portrait.webp", caption: "A beautiful soul" },
  { src: "/fauxeeyah/sweet-moment.webp", caption: "A moment to treasure" },
  { src: "/fauxeeyah/smile.webp", caption: "Keep shining" },
];

function PhotoFrame({ src, caption, position, rotation = [0, 0, 0] }: {
  src: string; caption: string; position: [number, number, number]; rotation?: [number, number, number];
}) {
  const texture = useTexture(src);
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[1.72, 2.18, 0.13]} />
        <meshStandardMaterial color="#f4d9bd" metalness={0.35} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.08, 0.075]}>
        <planeGeometry args={[1.48, 1.78]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.91, 0.085]}>
        <boxGeometry args={[1.5, 0.27, 0.025]} />
        <meshStandardMaterial color="#fff0dc" />
      </mesh>
      <Text position={[0, -0.91, 0.105]} fontSize={0.095} color="#60384d" anchorX="center" anchorY="middle">
        {caption}
      </Text>
    </group>
  );
}

function BirthdayWorld() {
  return (
    <>
      <color attach="background" args={["#160f25"]} />
      <fog attach="fog" args={["#160f25", 9, 22]} />
      <ambientLight intensity={1.1} />
      <pointLight position={[0, 5, 3]} intensity={55} color="#ffd6b0" distance={18} />
      <pointLight position={[-5, 2, -2]} intensity={30} color="#f08cb5" distance={12} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#34213d" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.2, -5.4]}>
        <boxGeometry args={[13, 7, 0.35]} />
        <meshStandardMaterial color="#382343" />
      </mesh>
      <mesh position={[0, 1.25, -5.18]}>
        <boxGeometry args={[5.8, 5.8, 0.08]} />
        <meshStandardMaterial color="#70415f" emissive="#49253f" emissiveIntensity={0.6} />
      </mesh>
      <Float speed={1.1} floatIntensity={0.18} rotationIntensity={0.08}>
        <Text position={[0, 3.1, -4.95]} fontSize={0.62} color="#ffe4c7" anchorX="center" anchorY="middle">
          HAPPY BIRTHDAY
        </Text>
        <Text position={[0, 2.42, -4.94]} fontSize={0.82} color="#f6b8d0" anchorX="center" anchorY="middle">
          Fauxeeyah
        </Text>
      </Float>
      <PhotoFrame src={photos[0].src} caption={photos[0].caption} position={[-3.7, 0.95, -4.92]} rotation={[0, 0.12, 0]} />
      <PhotoFrame src={photos[1].src} caption={photos[1].caption} position={[0, 0.55, -4.86]} />
      <PhotoFrame src={photos[2].src} caption={photos[2].caption} position={[3.7, 0.95, -4.92]} rotation={[0, -0.12, 0]} />
      <Float speed={1.7} floatIntensity={0.35}><mesh position={[-4.6, 2.9, -2]}><sphereGeometry args={[0.16, 20, 20]} /><meshStandardMaterial color="#f6a8c5" emissive="#b54c7c" emissiveIntensity={0.7} /></mesh></Float>
      <Float speed={1.35} floatIntensity={0.3}><mesh position={[4.7, 2.5, -2.8]}><sphereGeometry args={[0.13, 20, 20]} /><meshStandardMaterial color="#ffd58d" emissive="#d08a43" emissiveIntensity={0.65} /></mesh></Float>
      <Sparkles count={150} scale={[12, 7, 9]} size={2.3} speed={0.3} color="#ffe1d1" opacity={0.85} />
      <OrbitControls enablePan={false} minDistance={5} maxDistance={10} minPolarAngle={Math.PI / 3.4} maxPolarAngle={Math.PI / 2.02} />
    </>
  );
}

export default function FauxeeyahBirthday() {
  const [entered, setEntered] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  return (
    <div className="fauxeeyah-experience">
      {!entered ? (
        <div className="fauxeeyah-welcome">
          <div className="fauxeeyah-orbit">✦　♡　✦</div>
          <div className="fauxeeyah-kicker">A little world made just for you</div>
          <div className="fauxeeyah-big-heart">♡</div>
          <p className="fauxeeyah-script">Happy Birthday</p>
          <h1>Fauxeeyah</h1>
          <p className="fauxeeyah-intro">A beautiful soul deserves a beautiful surprise. Come inside and explore your little world.</p>
          <button className="fauxeeyah-enter" onClick={() => setEntered(true)}>Open your surprise <span>✧</span></button>
          <div className="fauxeeyah-foot">MADE WITH LOVE · SMALL PIKIN</div>
        </div>
      ) : (
        <>
          <div className="fauxeeyah-canvas">
            <Canvas camera={{ position: [0, 1.1, 8.2], fov: 47 }} dpr={[1, 1.5]}>
              <Suspense fallback={<Html center><span style={{color:"white"}}>Preparing your birthday world…</span></Html>}>
                <BirthdayWorld />
              </Suspense>
            </Canvas>
          </div>
          <div className="fauxeeyah-top">
            <span>✦ A BIRTHDAY WORLD FOR FAUXEEYAH</span>
            <button onClick={() => setShowLetter(true)}>A little letter ♡</button>
          </div>
          <div className="fauxeeyah-bottom">
            <div><small>YOUR DAY · YOUR STORY</small><h2>Keep shining, Fauxeeyah.</h2><p>May this new chapter bring you joy, peace and beautiful memories.</p></div>
            <button onClick={() => setShowLetter(true)}>Open your birthday note</button>
          </div>
          <div className="fauxeeyah-hint">DRAG TO EXPLORE YOUR GALLERY</div>
          {showLetter && <div className="fauxeeyah-letter-backdrop" onClick={() => setShowLetter(false)}><section className="fauxeeyah-letter" onClick={e => e.stopPropagation()}><button className="fauxeeyah-close" onClick={() => setShowLetter(false)}>×</button><div>♡ A NOTE FOR YOU ♡</div><h2>Dear Fauxeeyah,</h2><p>Yesterday was your special day, and today this little world is here to remind you how precious you are. May your days be filled with laughter, kindness, courage and countless reasons to smile. Keep being wonderfully you.</p><strong>With love, always. ♡</strong></section></div>}
        </>
      )}
    </div>
  );
}
