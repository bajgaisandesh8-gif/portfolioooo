"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, useTexture } from "@react-three/drei";
import * as THREE from "three";

function Portrait() {
  const tex = useTexture("/sandesh.jpg");
  tex.colorSpace = THREE.SRGBColorSpace;
  const g = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.06, 4.06)), []);
  useFrame((s) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, s.pointer.x * 0.35, 0.06);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -s.pointer.y * 0.22, 0.06);
  });
  return (
    <group ref={g}>
      <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.5}>
        <mesh position={[0, 0, -0.08]}><planeGeometry args={[3.5, 4.5]} /><meshBasicMaterial color="#3b82ff" transparent opacity={0.1} /></mesh>
        <mesh><planeGeometry args={[3, 4]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
        <lineSegments geometry={edges} position={[0, 0, 0.01]}><lineBasicMaterial color="#22d3ee" /></lineSegments>
        <mesh position={[0, 0, 0.02]}><planeGeometry args={[3, 4]} /><meshBasicMaterial transparent opacity={0.12} color="#8b5cf6" blending={THREE.AdditiveBlending} /></mesh>
      </Float>
    </group>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null), c = useRef<THREE.Group>(null);
  useFrame((s, d) => {
    if (a.current) { a.current.rotation.z += d * 0.25; a.current.rotation.x += d * 0.1; }
    if (b.current) { b.current.rotation.y += d * 0.3; b.current.rotation.z -= d * 0.12; }
    if (c.current) { c.current.rotation.y = Math.sin(performance.now() / 1500) * 0.6; c.current.rotation.x = -s.pointer.y * 0.4; }
  });
  return (<>
    <mesh ref={a} position={[0, 0, -0.6]}><torusGeometry args={[3.2, 0.012, 8, 120]} /><meshBasicMaterial color="#22d3ee" /></mesh>
    <mesh ref={b} position={[0, 0, -0.8]}><torusGeometry args={[3.7, 0.012, 8, 120]} /><meshBasicMaterial color="#8b5cf6" /></mesh>
    <group ref={c} position={[2.5, 1.7, 0.8]}>
      <mesh><boxGeometry args={[0.8, 0.6, 0.3]} /><meshBasicMaterial color="#3b82ff" wireframe /></mesh>
      <mesh position={[0, 0.3, 0]}><torusGeometry args={[0.24, 0.035, 8, 24, Math.PI]} /><meshBasicMaterial color="#22d3ee" /></mesh>
    </group>
  </>);
}

function CamRig() {
  useFrame((s) => { const t = Math.min(window.scrollY / window.innerHeight, 1.5);
    s.camera.position.z = THREE.MathUtils.lerp(s.camera.position.z, 7.2 + t * 3, 0.08);
    s.camera.position.y = THREE.MathUtils.lerp(s.camera.position.y, -t * 0.8, 0.08); });
  return null;
}
function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { p[i * 3] = (Math.random() - 0.5) * 16; p[i * 3 + 1] = (Math.random() - 0.5) * 10; p[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1; }
    return p;
  }, [count]);
  useFrame((s, d) => { if (ref.current) { ref.current.rotation.y += d * 0.02; ref.current.position.x = s.pointer.x * 0.3; } });
  return (<points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={pos} itemSize={3} /></bufferGeometry>
    <pointsMaterial size={0.03} color="#7dd3fc" transparent opacity={0.8} sizeAttenuation depthWrite={false} /></points>);
}

export default function Scene() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 7.2], fov: 45 }} gl={{ antialias: true, powerPreference: "high-performance" }} aria-hidden>
      <CamRig /><Rings /><Particles count={mobile ? 250 : 700} /><Portrait />
    </Canvas>
  );
}
