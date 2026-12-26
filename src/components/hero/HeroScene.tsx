"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  MeshTransmissionMaterial,
} from "@react-three/drei";

interface SceneProps {
  active: boolean;
  /** Normalised pointer, -1..1. */
  pointer: React.RefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

const R = 0.74;
const BACKDROP = new THREE.Color("#2b1a11");

/** Bottle body profile for LatheGeometry: base fillet, straight wall, soft shoulder, neck. */
function bottleProfile(scale = 1, top = 1.78): THREE.Vector2[] {
  const pts: THREE.Vector2[] = [];
  const fillet = 0.16;
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2((R - fillet + Math.sin(a) * fillet) * scale, (fillet - Math.cos(a) * fillet) * scale));
  }
  pts.push(new THREE.Vector2(R * scale, top * scale));
  const neck = 0.3;
  for (let i = 1; i <= 14; i++) {
    const t = i / 14;
    const e = 1 - Math.pow(1 - t, 2.4);
    pts.push(new THREE.Vector2((R + (neck - R) * e) * scale, (top + 0.5 * t) * scale));
  }
  pts.push(new THREE.Vector2(neck * scale, (top + 0.82) * scale));
  return pts;
}

function bulbProfile(): THREE.Vector2[] {
  const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(0.2, 0), new THREE.Vector2(0.23, 0.18)];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const a = t * (Math.PI / 2);
    pts.push(new THREE.Vector2(0.24 * Math.cos(a) * (1 - t * 0.1), 0.18 + 0.78 * Math.sin(a)));
  }
  return pts;
}

function makeLabel(): THREE.CanvasTexture {
  const w = 1280;
  const h = 1000;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f4ecdf";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "#a98650";
  g.lineWidth = 3;
  g.strokeRect(54, 54, w - 108, h - 108);
  g.lineWidth = 1.5;
  g.strokeStyle = "rgba(169,134,80,0.5)";
  g.strokeRect(70, 70, w - 140, h - 140);
  const ls = (v: string) => ((g as unknown as { letterSpacing: string }).letterSpacing = v);
  const serif = '"Cormorant Garamond", Georgia, serif';
  const sans = 'Manrope, "Helvetica Neue", Arial, sans-serif';
  g.fillStyle = "#2a1d17";
  g.textAlign = "center";
  g.font = `500 168px ${serif}`;
  ls("34px");
  g.fillText("VELORA", w / 2 + 17, 330);
  g.font = `600 36px ${sans}`;
  ls("26px");
  g.fillText("BEAUTY", w / 2 + 13, 405);
  g.strokeStyle = "#a98650";
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(w / 2 - 70, 480);
  g.lineTo(w / 2 + 70, 480);
  g.stroke();
  ls("0px");
  g.font = `italic 400 92px ${serif}`;
  g.fillText("Radiance Serum", w / 2, 620);
  g.fillStyle = "#6c5b4f";
  g.font = `600 30px ${sans}`;
  ls("10px");
  g.fillText("VITAMIN C  ·  SAMPLE", w / 2 + 5, 700);
  g.font = `500 28px ${sans}`;
  ls("6px");
  g.fillText("30 ML  /  1 FL OZ", w / 2 + 3, 860);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Bottle() {
  const body = useMemo(() => new THREE.LatheGeometry(bottleProfile(1), 96), []);
  const liquid = useMemo(() => {
    const prof = bottleProfile(0.93, 1.55).filter((p) => p.y <= 1.45);
    prof.push(new THREE.Vector2(0.0001, prof[prof.length - 1].y));
    return new THREE.LatheGeometry(prof, 80);
  }, []);
  const bulb = useMemo(() => new THREE.LatheGeometry(bulbProfile(), 48), []);
  const label = useMemo(() => makeLabel(), []);

  useEffect(() => {
    let off = false;
    document.fonts?.ready.then(() => {
      if (off) return;
      const fresh = makeLabel();
      label.image = fresh.image;
      label.needsUpdate = true;
      fresh.dispose();
    });
    return () => {
      off = true;
    };
  }, [label]);

  return (
    <group>
      <mesh geometry={body}>
        <MeshTransmissionMaterial
          background={BACKDROP}
          samples={6}
          resolution={512}
          transmission={1}
          thickness={0.8}
          roughness={0.03}
          ior={1.5}
          chromaticAberration={0.04}
          anisotropicBlur={0.1}
          color="#fff6ea"
          attenuationColor="#f0c98f"
          attenuationDistance={2.5}
          envMapIntensity={1.4}
          clearcoat={1}
          clearcoatRoughness={0.03}
        />
      </mesh>
      {/* serum: warm, slightly self-lit so it glows against the dark */}
      <mesh geometry={liquid} position={[0, 0.14, 0]}>
        <meshPhysicalMaterial
          color="#e0a444"
          roughness={0.1}
          clearcoat={1}
          emissive="#b8661a"
          emissiveIntensity={0.55}
          envMapIntensity={1.2}
        />
      </mesh>
      <mesh position={[0, 0.98, 0]}>
        <cylinderGeometry args={[R + 0.012, R + 0.012, 1.0, 96, 1, true, -0.82, 1.64]} />
        <meshStandardMaterial map={label} roughness={0.7} envMapIntensity={0.8} />
      </mesh>
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.065, 0.05, 1.7, 24]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.3} roughness={0.05} envMapIntensity={1.6} />
      </mesh>
      <mesh position={[0, 2.62, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.5, 64]} />
        <meshStandardMaterial color="#c8a468" metalness={1} roughness={0.22} envMapIntensity={2} />
      </mesh>
      <mesh position={[0, 2.89, 0]}>
        <cylinderGeometry args={[0.31, 0.36, 0.06, 64]} />
        <meshStandardMaterial color="#e0c283" metalness={1} roughness={0.16} envMapIntensity={2} />
      </mesh>
      <mesh geometry={bulb} position={[0, 2.9, 0]}>
        <meshPhysicalMaterial color="#efe4d2" roughness={0.5} sheen={1} sheenColor="#ffffff" envMapIntensity={1} />
      </mesh>
    </group>
  );
}

/** Slow orbit plus pointer parallax. The camera moves; the bottle stays grounded. */
function Rig({ pointer, reducedMotion }: Pick<SceneProps, "pointer" | "reducedMotion">) {
  const size = useThree((s) => s.size);
  const smooth = useRef({ x: 0, y: 0 });
  useFrame((state, delta) => {
    const k = 1 - Math.exp(-delta * 2.5);
    smooth.current.x += (pointer.current.x - smooth.current.x) * k;
    smooth.current.y += (pointer.current.y - smooth.current.y) * k;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const aspect = size.width / size.height;
    const dist = aspect < 1 ? 20 : 10.4;
    const az = Math.sin(t * 0.22) * 0.22 + smooth.current.x * 0.25;
    const el = 2.4 + Math.sin(t * 0.17 + 1) * 0.25 - smooth.current.y * 0.4;
    state.camera.position.set(Math.sin(az) * dist, el, Math.cos(az) * dist);
    // frame the bottle off-centre on wide screens so the type has room on the left
    const lookX = aspect < 1 ? 0 : -0.5;
    state.camera.lookAt(lookX, aspect < 1 ? 0.4 : 2.2, 0);
  });
  return null;
}

export default function HeroScene({ active, pointer, reducedMotion }: SceneProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ fov: 26, near: 0.1, far: 60, position: [0, 2.4, 10.4] }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
      }}
      aria-hidden
    >
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#2b1a11"]} />
        {/* warm key strip from the left, gold kicker from the right, soft overhead */}
        <Lightformer form="rect" intensity={5} color="#ffd9a3" position={[-5, 3, 3]} scale={[1.4, 7, 1]} rotation-y={Math.PI / 2.6} />
        <Lightformer form="rect" intensity={3.2} color="#ffbd7a" position={[5.5, 2, 1]} scale={[1, 6, 1]} rotation-y={-Math.PI / 2.4} />
        <Lightformer form="rect" intensity={1.6} color="#fff0d8" position={[0, 6, 1]} scale={[6, 1.4, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.2} color="#ffc98f" position={[0, 2, -6]} scale={[8, 4, 1]} />
      </Environment>
      <ambientLight intensity={0.15} />
      <spotLight position={[-4, 7, 4]} angle={0.5} penumbra={1} intensity={60} color="#ffd9a8" />

      <Bottle />
      {/* glossy dark floor so the bottle is reflected */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={512}
          mixBlur={1}
          mixStrength={55}
          roughness={1}
          depthScale={1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#1f140e"
          metalness={0.6}
          mirror={0}
        />
      </mesh>
      <Rig pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
