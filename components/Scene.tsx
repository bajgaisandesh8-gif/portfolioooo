"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, useTexture } from "@react-three/drei";
import * as THREE from "three";

const PORTRAIT_SRC = "/sandesh.jpg";
// Closer camera so the 3D portrait fills roughly the same frame as the static fallback image.
const CAMERA_Z = 6.3;

function Portrait({ onReady }: { onReady?: () => void }) {
  const tex = useTexture(PORTRAIT_SRC);
  // Runs once the texture has loaded, so the static <Image> fallback can fade out without a gap.
  useEffect(() => { onReady?.(); }, [onReady]);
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

/** A procedural lunar surface keeps the scene self-contained and avoids a remote texture request. */
function createLunarTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const base = context.createLinearGradient(0, 0, 1024, 512);
  base.addColorStop(0, "#d8e0e8");
  base.addColorStop(0.48, "#8795a6");
  base.addColorStop(1, "#c4ccd5");
  context.fillStyle = base;
  context.fillRect(0, 0, 1024, 512);

  // Deterministic crater placement means the texture is stable between renders.
  for (let i = 0; i < 115; i++) {
    const x = (Math.sin(i * 127.1) * 0.5 + 0.5) * 1024;
    const y = (Math.sin(i * 311.7 + 4.2) * 0.5 + 0.5) * 512;
    const radius = 3 + (Math.sin(i * 17.3) * 0.5 + 0.5) * (i % 9 === 0 ? 22 : 11);
    const crater = context.createRadialGradient(
      x - radius * 0.28, y - radius * 0.3, radius * 0.08,
      x, y, radius
    );
    crater.addColorStop(0, "rgba(35,48,64,.34)");
    crater.addColorStop(0.62, "rgba(75,88,104,.17)");
    crater.addColorStop(0.84, "rgba(238,243,248,.38)");
    crater.addColorStop(1, "rgba(35,48,64,.05)");
    context.fillStyle = crater;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function Moon() {
  const moon = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const texture = useMemo(createLunarTexture, []);

  useFrame((_, delta) => {
    if (moon.current) moon.current.rotation.y += delta * 0.12;
    if (orbit.current) orbit.current.rotation.z += delta * 0.16;
  });

  return (
    <group position={[2.05, 1.72, 0.15]}>
      <mesh scale={1.22} position={[0, 0, -0.08]}>
        <sphereGeometry args={[0.58, 32, 24]} />
        <meshBasicMaterial color="#8bdcff" transparent opacity={0.055} depthWrite={false} />
      </mesh>
      <group ref={moon}>
        <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.12}>
          <mesh>
            <sphereGeometry args={[0.58, 48, 32]} />
            <meshStandardMaterial map={texture ?? undefined} color="#d7e0eb" roughness={0.96} metalness={0.02} />
          </mesh>
        </Float>
      </group>
      <group ref={orbit}>
        <mesh rotation={[1.08, 0.2, -0.28]}>
          <torusGeometry args={[0.88, 0.008, 6, 120]} />
          <meshBasicMaterial color="#9be8e0" transparent opacity={0.72} />
        </mesh>
        <mesh position={[0.86, 0.1, 0.02]}>
          <sphereGeometry args={[0.055, 12, 10]} />
          <meshBasicMaterial color="#a5f3fc" />
        </mesh>
      </group>
    </group>
  );
}

function CamRig() {
  useFrame((s) => {
    const t = Math.min(window.scrollY / window.innerHeight, 1.5);
    s.camera.position.z = THREE.MathUtils.lerp(s.camera.position.z, CAMERA_Z + t * 3, 0.08);
    s.camera.position.y = THREE.MathUtils.lerp(s.camera.position.y, -t * 0.8, 0.08);
  });
  return null;
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 16;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    return p;
  }, [count]);
  useFrame((s, d) => {
    if (ref.current) {
      ref.current.rotation.y += d * 0.02;
      ref.current.position.x = s.pointer.x * 0.3;
    }
  });
  return (<points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={pos} itemSize={3} /></bufferGeometry>
    <pointsMaterial size={0.03} color="#7dd3fc" transparent opacity={0.8} sizeAttenuation depthWrite={false} /></points>);
}

export default function Scene({ onReady }: { onReady?: () => void }) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, CAMERA_Z], fov: 45 }} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      aria-hidden>
      <ambientLight intensity={0.72} />
      <directionalLight position={[4, 5, 5]} intensity={1.35} color="#e4f1ff" />
      <pointLight position={[2, 1.8, 1.5]} intensity={0.6} color="#67e8f9" distance={5} />
      <CamRig />
      <Rings />
      <Moon />
      <Particles count={mobile ? 180 : 520} />
      <Portrait onReady={onReady} />
    </Canvas>
  );
}
