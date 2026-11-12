import { useMemo } from "react";
import * as THREE from "three";
import { Environment, Lightformer } from "@react-three/drei";

export const BLUE = "#0B4AA8";
export const GREEN = "#5FA83F";
export const SILVER = "#C9CDD3";
// Site palette (the seal above keeps the logo colors)
export const SLATE = "#384959";
export const STEEL = "#6A89A7";
export const SKY = "#88BDF2";
export const MIST = "#BDDDFC";

/** Studio lighting built from lightformers, so no HDR file is downloaded. */
export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-5, -2, 3]} intensity={0.5} color="#BDDDFC" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 1, 2]} scale={[3, 6, 1]} color="#BDDDFC" />
        <Lightformer form="rect" intensity={1.6} position={[5, 0, 2]} scale={[3, 6, 1]} />
        <Lightformer form="ring" intensity={1.2} position={[0, -3, 3]} scale={4} color="#DCEEFE" />
      </Environment>
    </>
  );
}

/** The Manvanta "M": bold, solid, fully connected. */
export function useMGeometry(depth = 0.28) {
  return useMemo(() => {
    const s = new THREE.Shape();
    const pts: [number, number][] = [
      [0, 0],
      [0, 1],
      [0.24, 1],
      [0.6, 0.42],
      [0.96, 1],
      [1.2, 1],
      [1.2, 0],
      [0.96, 0],
      [0.96, 0.6],
      [0.66, 0.12],
      [0.54, 0.12],
      [0.24, 0.6],
      [0.24, 0],
    ];
    pts.forEach(([x, y], i) => (i === 0 ? s.moveTo(x, y) : s.lineTo(x, y)));
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    g.translate(-0.6, -0.5, -depth / 2);
    return g;
  }, [depth]);
}

export function useLeafGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.1, 0.28, 0.32, 0.5, 0.62, 0.56);
    s.bezierCurveTo(0.58, 0.26, 0.34, 0.04, 0, 0);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    g.translate(0, 0, -0.02);
    return g;
  }, []);
}

/** The seal: silver ring open at the top right, blue M, green sprout. */
export function Seal() {
  const mGeo = useMGeometry();
  const leafGeo = useLeafGeometry();
  const stem = useMemo(
    () =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.0, -0.05, 0.05),
          new THREE.Vector3(0.22, 0.2, 0.08),
          new THREE.Vector3(0.42, 0.42, 0.08),
          new THREE.Vector3(0.62, 0.72, 0.06),
        ]),
        24,
        0.035,
        10,
      ),
    [],
  );

  return (
    <group>
      {/* ring: gap centred at roughly 50 degrees (top right) */}
      <mesh rotation={[0, 0, Math.PI * 0.4]}>
        <torusGeometry args={[1.25, 0.09, 32, 160, Math.PI * 2 * 0.9]} />
        <meshStandardMaterial color={SILVER} metalness={1} roughness={0.18} />
      </mesh>
      <mesh geometry={mGeo} scale={1.25} position={[-0.05, -0.1, 0]}>
        <meshStandardMaterial color={BLUE} metalness={0.25} roughness={0.28} />
      </mesh>
      <group position={[0.3, 0.38, 0.1]}>
        <mesh geometry={stem}>
          <meshStandardMaterial color={GREEN} roughness={0.35} />
        </mesh>
        <mesh geometry={leafGeo} position={[0.6, 0.7, 0.05]} rotation={[0.2, -0.3, 0.35]} scale={0.95}>
          <meshStandardMaterial color={GREEN} roughness={0.3} />
        </mesh>
        <mesh geometry={leafGeo} position={[0.2, 0.28, 0.05]} rotation={[-0.2, 0.3, 1.9]} scale={[0.6, 0.6, 0.6]}>
          <meshStandardMaterial color="#6CB84A" roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/** A small glass jar of ingredient with a silver lid. */
export function MiniJar({ powder }: { powder: string }) {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.36, 0.36, 0.72, 40]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.05}
          transmission={0.92}
          thickness={0.3}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.55, 40]} />
        <meshStandardMaterial color={powder} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.16, 40]} />
        <meshStandardMaterial color={SILVER} metalness={1} roughness={0.22} />
      </mesh>
    </group>
  );
}
