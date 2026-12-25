"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, Sparkles, Text } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";

function Character({ girl = false, position = [0,0,0] as [number,number,number], walking = true }: { girl?: boolean; position?: [number,number,number]; walking?: boolean }) {
  const root = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (root.current) root.current.position.y = position[1] + (walking ? Math.abs(Math.sin(t * 5 + (girl ? 1 : 0))) * .045 : 0);
    if (leftLeg.current) leftLeg.current.rotation.x = walking ? Math.sin(t * 5 + (girl ? 1 : 0)) * .42 : 0;
    if (rightLeg.current) rightLeg.current.rotation.x = walking ? -Math.sin(t * 5 + (girl ? 1 : 0)) * .42 : 0;
    if (leftArm.current) leftArm.current.rotation.x = walking ? -Math.sin(t * 5) * .28 : -.12;
    if (rightArm.current) rightArm.current.rotation.x = walking ? Math.sin(t * 5) * .28 : -.12;
  });
  const skin = "#9b624a";
  return <group ref={root} position={position} scale={girl ? 1 : 1.02}>
    <mesh position={[0,.9,0]} castShadow><capsuleGeometry args={[.24,.52,6,12]}/><meshStandardMaterial color={girl ? "#f2d8c8" : "#d9a2bd"} roughness={.8}/></mesh>
    <mesh position={[0,1.52,0]} castShadow><sphereGeometry args={[.24,24,24]}/><meshStandardMaterial color={skin} roughness={.78}/></mesh>
    {girl ? <><mesh position={[0,1.56,-.035]} scale={[1.12,1.12,1.05]}><sphereGeometry args={[.255,24,20]}/><meshStandardMaterial color="#168b91"/></mesh><mesh position={[0,1.48,.09]}><sphereGeometry args={[.245,24,20]} /><meshStandardMaterial color="#168b91"/></mesh><mesh position={[0,1.29,.02]}><coneGeometry args={[.28,.35,24]}/><meshStandardMaterial color="#168b91"/></mesh></> : <mesh position={[0,1.73,0]}><sphereGeometry args={[.245,24,16,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#251d25"/></mesh>}
    <mesh position={[-.085,1.55,.205]}><sphereGeometry args={[.025,12,12]}/><meshBasicMaterial color="#21151a"/></mesh><mesh position={[.085,1.55,.205]}><sphereGeometry args={[.025,12,12]}/><meshBasicMaterial color="#21151a"/></mesh>
    <mesh position={[0,1.43,.22]}><torusGeometry args={[.055,.009,6,16,Math.PI]}/><meshBasicMaterial color="#6d3038"/></mesh>
    <group ref={leftArm} position={[-.28,1.1,0]}><mesh position={[0,-.19,0]} rotation={[0,0,.18]}><capsuleGeometry args={[.075,.32,5,10]}/><meshStandardMaterial color={girl ? "#f2d8c8" : "#d9a2bd"}/></mesh></group>
    <group ref={rightArm} position={[.28,1.1,0]}><mesh position={[0,-.19,0]} rotation={[0,0,-.18]}><capsuleGeometry args={[.075,.32,5,10]}/><meshStandardMaterial color={girl ? "#f2d8c8" : "#d9a2bd"}/></mesh></group>
    <group ref={leftLeg} position={[-.12,.55,0]}><mesh position={[0,-.22,0]}><capsuleGeometry args={[.085,.34,5,10]}/><meshStandardMaterial color="#34283c"/></mesh><mesh position={[0,-.43,.06]}><boxGeometry args={[.16,.1,.27]}/><meshStandardMaterial color="#f5e9df"/></mesh></group>
    <group ref={rightLeg} position={[.12,.55,0]}><mesh position={[0,-.22,0]}><capsuleGeometry args={[.085,.34,5,10]}/><meshStandardMaterial color="#34283c"/></mesh><mesh position={[0,-.43,.06]}><boxGeometry args={[.16,.1,.27]}/><meshStandardMaterial color="#f5e9df"/></mesh></group>
  </group>;
}

function House({ doorOpen }: { doorOpen: boolean }) {
 const door=useRef<THREE.Group>(null);
 useFrame((_,delta)=>{if(door.current){const target=doorOpen? -Math.PI*.72:0;door.current.rotation.y=THREE.MathUtils.damp(door.current.rotation.y,target,2.4,delta);}});
 return <group position={[0,0,-2.2]}>
  <mesh position={[0,1.55,0]} castShadow><boxGeometry args={[5.4,3.1,2.5]}/><meshStandardMaterial color="#f1d8c5"/></mesh>
  <mesh position={[0,3.35,0]} rotation={[0,0,Math.PI/4]} castShadow><boxGeometry args={[4.1,4.1,2.8]}/><meshStandardMaterial color="#56364e"/></mesh>
  <mesh position={[-1.55,1.8,1.27]}><boxGeometry args={[.85,.9,.06]}/><meshStandardMaterial color="#80566d" emissive="#e6a9bd" emissiveIntensity={.45}/></mesh>
  <mesh position={[1.55,1.8,1.27]}><boxGeometry args={[.85,.9,.06]}/><meshStandardMaterial color="#80566d" emissive="#e6a9bd" emissiveIntensity={.45}/></mesh>
  <mesh position={[-1.55,1.8,1.32]}><boxGeometry args={[.06,.95,.08]}/><meshStandardMaterial color="#fff1dd"/></mesh><mesh position={[1.55,1.8,1.32]}><boxGeometry args={[.06,.95,.08]}/><meshStandardMaterial color="#fff1dd"/></mesh>
  <mesh position={[0,3.0,1.31]}><boxGeometry args={[1.2,.65,.08]}/><meshStandardMaterial color="#fff1dd"/></mesh>
  <group ref={door} position={[-.48,0,1.29]}><mesh position={[.48,1.05,0]}><boxGeometry args={[.96,2.1,.1]}/><meshStandardMaterial color="#75485a"/></mesh><mesh position={[.8,1.05,.07]}><sphereGeometry args={[.055,12,12]}/><meshStandardMaterial color="#f6cf87" metalness={.8}/></mesh></group>
  <Text position={[0,2.68,1.38]} fontSize={.22} color="#70475c" anchorX="center">FAUXEEYAH'S BIRTHDAY</Text>
 </group>;
}

function BirthdayScene({ phase }: { phase: number }) {
 const doorOpen=phase>=1;
 const pair=useRef<THREE.Group>(null);
 useFrame((_,delta)=>{if(pair.current){const target=phase===0?0:phase===1?1.65:2.5;pair.current.position.x=THREE.MathUtils.damp(pair.current.position.x,target,1.1,delta);}});
 return <>
  <color attach="background" args={["#b9a1b5"]}/><fog attach="fog" args={["#b9a1b5",13,26]}/>
  <ambientLight intensity={1.6}/><directionalLight position={[-4,8,5]} intensity={2.1} castShadow/><pointLight position={[0,3,1]} intensity={35} color="#ffd8a9" distance={12}/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.04,0]} receiveShadow><planeGeometry args={[35,35]}/><meshStandardMaterial color="#9a826f"/></mesh>
  <House doorOpen={doorOpen}/>
  <mesh position={[0,.015,3.3]}><boxGeometry args={[2.1,.04,7.4]}/><meshStandardMaterial color="#e7c9ae"/></mesh>
  <group ref={pair} position={[phase===0?-2.5:0,0,3.0]}><Character position={[-.42,0,0]} walking={phase===0}/><Character girl position={[.42,0,.08]} walking={phase===0}/></group>
  <group position={[0,0,6]}><mesh position={[0,.12,0]}><cylinderGeometry args={[2.4,2.4,.2,32]}/><meshStandardMaterial color="#6d4d60"/></mesh></group>
  <Float speed={1.2} floatIntensity={.25}><Text position={[0,5.25,-2.5]} fontSize={.56} color="#fff0dd" anchorX="center">HAPPY BIRTHDAY</Text><Text position={[0,4.62,-2.5]} fontSize={.75} color="#f6c1d5" anchorX="center">Fauxeeyah ♡</Text></Float>
  <Sparkles count={120} scale={[12,7,14]} size={2.4} speed={.35} color="#fff1d9"/>
  <OrbitControls enablePan={false} minDistance={7} maxDistance={15} maxPolarAngle={Math.PI/2.05}/>
 </>;
}

export default function FauxeeyahBirthday() {
 const [phase,setPhase]=useState(0);
 const [showNote,setShowNote]=useState(false);
 const steps=[
  {title:"A special invitation",body:"A little birthday adventure is waiting for you. Let's walk to your surprise house.",button:"Let's go together"},
  {title:"Welcome home, Fauxeeyah!",body:"The door is opening just for you. Step inside—your birthday celebration is ready!",button:"Open the birthday party"},
  {title:"Your birthday celebration",body:"A house full of warmth, joy and lovely memories. May your new year be beautiful in every way.",button:"Read your birthday message"}
 ];
 return <div className="fauxeeyah-experience fauxeeyah-adventure">
  <Canvas shadows camera={{position:[0,5.2,11.5],fov:43}} dpr={[1,1.5]}>
   <Suspense fallback={<Html center><span style={{color:"white"}}>Building your birthday world…</span></Html>}><BirthdayScene phase={phase}/></Suspense>
  </Canvas>
  <div className="fauxeeyah-adventure-top"><span>SMALL PIKIN · A WORLD FOR FAUXEEYAH</span><button onClick={()=>setShowNote(true)}>♡ Birthday note</button></div>
  <div className="fauxeeyah-adventure-card"><small>YESTERDAY WAS YOUR DAY</small><h1>{steps[phase].title}</h1><p>{steps[phase].body}</p><button onClick={()=>phase===2?setShowNote(true):setPhase(phase+1)}>{steps[phase].button}　✦</button></div>
  <div className="fauxeeyah-adventure-tip">DRAG TO LOOK AROUND THE HOUSE</div>
  {showNote&&<div className="fauxeeyah-letter-backdrop" onClick={()=>setShowNote(false)}><section className="fauxeeyah-letter" onClick={e=>e.stopPropagation()}><button className="fauxeeyah-close" onClick={()=>setShowNote(false)}>×</button><div>♡ MADE JUST FOR YOU ♡</div><h2>Dear Fauxeeyah,</h2><p>Happy belated birthday, my small pikin. May this new chapter bring you endless happiness, good health, peace, beautiful opportunities and memories that make you smile. Keep shining and never stop being your wonderful self.</p><strong>With love, always. ♡</strong></section></div>}
 </div>;
}
