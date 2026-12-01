import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { StudioLights, SILVER, SKY, SLATE } from "./shared";

function drawLabel(canvas: HTMLCanvasElement, name: string, brand: string, grade: string, seal?: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  // ice blue wave
  ctx.fillStyle = "#DCEEFE";
  ctx.beginPath();
  ctx.moveTo(0, H * 0.62);
  ctx.bezierCurveTo(W * 0.3, H * 0.5, W * 0.6, H * 0.78, W, H * 0.6);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();

  const cx = W / 2;
  if (seal) ctx.drawImage(seal, cx - 250, 40, 110, 108);
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#384959";
  ctx.font = "800 54px Montserrat, sans-serif";
  ctx.fillText("MANVANTA", cx - 125, 78);
  ctx.fillStyle = "#6A89A7";
  ctx.font = "600 26px Montserrat, sans-serif";
  ctx.fillText("E S S E N T I A L S", cx - 122, 122);

  ctx.textAlign = "center";
  ctx.fillStyle = "#384959";
  let size = 72;
  ctx.font = `800 ${size}px Montserrat, sans-serif`;
  while (ctx.measureText(name).width > W * 0.42 && size > 34) {
    size -= 4;
    ctx.font = `800 ${size}px Montserrat, sans-serif`;
  }
  ctx.fillText(name, cx, 240);
  ctx.fillStyle = "#384959";
  ctx.font = "600 30px Figtree, sans-serif";
  ctx.fillText(brand, cx, 300);

  // grade pill
  ctx.fillStyle = "#6A89A7";
  const pw = 210;
  ctx.beginPath();
  ctx.roundRect(cx - pw / 2, 345, pw, 50, 25);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 24px Figtree, sans-serif";
  ctx.fillText(grade, cx, 371);
}

function Jar({ name, brand, grade, powder }: { name: string; brand: string; grade: string; powder: string }) {
  const group = useRef<THREE.Group>(null);
  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1400;
    c.height = 440;
    return c;
  }, []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [canvas]);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    const render = (seal?: HTMLImageElement) => {
      if (!alive) return;
      drawLabel(canvas, name, brand, grade, seal);
      texture.needsUpdate = true;
    };
    render();
    img.onload = () => render(img);
    img.src = "/images/manvanta-seal.png";
    document.fonts?.ready.then(() => render(img.complete ? img : undefined));
    return () => {
      alive = false;
    };
  }, [canvas, texture, name, brand, grade]);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.25;
  });

  return (
    <group ref={group} rotation={[0.12, -0.6, -0.1]}>
      {/* glass body */}
      <mesh>
        <cylinderGeometry args={[1, 1, 2.2, 64]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.04} transmission={0.9} thickness={0.4} transparent opacity={0.45} />
      </mesh>
      {/* powder */}
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.93, 0.93, 1.9, 64]} />
        <meshStandardMaterial color={powder} roughness={0.95} />
      </mesh>
      {/* label wraps the front half */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[1.012, 1.012, 1.0, 64, 1, true, -Math.PI * 0.55, Math.PI * 1.1]} />
        <meshStandardMaterial map={texture} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* lid */}
      <mesh position={[0, 1.24, 0]}>
        <cylinderGeometry args={[1.04, 1.04, 0.36, 64]} />
        <meshStandardMaterial color={SILVER} metalness={1} roughness={0.2} />
      </mesh>
      {/* orbit ring */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.7, 0.025, 12, 160]} />
        <meshStandardMaterial color={SKY} transparent opacity={0.7} />
      </mesh>
      <mesh position={[1.62, 0.25, 0.45]}>
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial color={SKY} metalness={0.3} roughness={0.15} />
      </mesh>
    </group>
  );
}

export default function ProductJarScene({
  active = true,
  ...props
}: {
  name: string;
  brand: string;
  grade: string;
  powder: string;
  active?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 6], fov: 38 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      frameloop={active ? "always" : "never"}
    >
      <StudioLights />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
        <Jar {...props} />
      </Float>
      <ContactShadows position={[0, -1.7, 0]} opacity={0.3} scale={6} blur={2.4} far={3} color={SLATE} />
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
