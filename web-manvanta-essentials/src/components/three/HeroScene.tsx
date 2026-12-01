import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PresentationControls, ContactShadows } from "@react-three/drei";
import type { Group } from "three";
import { MiniJar, Seal, StudioLights, SKY, STEEL, SLATE } from "./shared";

function Orbit() {
  const group = useRef<Group>(null);
  const seal = useRef<Group>(null);

  useFrame((state, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.12;
    if (seal.current) {
      // seal leans gently toward the cursor
      const { x, y } = state.pointer;
      seal.current.rotation.y += (x * 0.45 - seal.current.rotation.y) * 0.06;
      seal.current.rotation.x += (-y * 0.25 - seal.current.rotation.x) * 0.06;
    }
  });

  return (
    <>
      <group ref={seal}>
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
          <Seal />
        </Float>
      </group>

      <group ref={group}>
        {[
          { pos: [-2.1, 1.0, -0.4], powder: "#F3EBD8", s: 0.85 },
          { pos: [2.2, 1.1, -0.6], powder: "#6B3A22", s: 0.8 },
          { pos: [2.0, -0.9, 0.6], powder: "#FBFBF8", s: 0.75 },
          { pos: [-1.9, -1.1, 0.7], powder: "#F4E6C2", s: 0.7 },
        ].map((j, i) => (
          <Float key={i} speed={2 + i * 0.3} rotationIntensity={0.9} floatIntensity={1.2}>
            <group position={j.pos as [number, number, number]} scale={j.s} rotation={[0.3, 0, -0.25 + i * 0.2]}>
              <MiniJar powder={j.powder} />
            </group>
          </Float>
        ))}
        <Float speed={2.4} floatIntensity={1.5}>
          <mesh position={[1.4, 1.75, 0.4]}>
            <sphereGeometry args={[0.16, 32, 32]} />
            <meshStandardMaterial color={SKY} metalness={0.3} roughness={0.15} />
          </mesh>
        </Float>
        <Float speed={2.1} floatIntensity={1.5}>
          <mesh position={[-2.6, 0.1, 0.8]}>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial color={STEEL} metalness={0.2} roughness={0.2} />
          </mesh>
        </Float>
        <mesh rotation={[Math.PI / 2.3, 0, 0.2]}>
          <torusGeometry args={[2.5, 0.012, 8, 160]} />
          <meshStandardMaterial color={SKY} transparent opacity={0.55} />
        </mesh>
      </group>
    </>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
    >
      <StudioLights />
      <PresentationControls
        global
        cursor
        snap
        speed={1.4}
        rotation={[0, 0, 0]}
        polar={[-0.4, 0.4]}
        azimuth={[-0.9, 0.9]}
      >
        <Orbit />
      </PresentationControls>
      <ContactShadows position={[0, -2.2, 0]} opacity={0.25} scale={9} blur={2.6} far={4} color={SLATE} />
    </Canvas>
  );
}
