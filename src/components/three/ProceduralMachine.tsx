import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { MathUtils } from 'three';
import type { Group, MeshStandardMaterial } from 'three';
import type { MachineVariant } from '@/types';

interface Props {
  variant: MachineVariant;
  /** current "how it works" step, 0-5 */
  step: number;
  running: boolean;
}

interface BoxProps {
  size: [number, number, number];
  pos: [number, number, number];
  color: string;
  r?: number;
  metal?: number;
  rough?: number;
  opacity?: number;
  emissive?: string;
}

function Box({ size, pos, color, r = 0.025, metal = 0.25, rough = 0.5, opacity = 1, emissive }: BoxProps) {
  return (
    <RoundedBox args={size} radius={r} smoothness={3} position={pos} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        metalness={metal}
        roughness={rough}
        transparent={opacity < 1}
        opacity={opacity}
        emissive={emissive ?? '#000000'}
        emissiveIntensity={emissive ? 0.6 : 0}
      />
    </RoundedBox>
  );
}

interface CylProps {
  r: number;
  h: number;
  pos: [number, number, number];
  rot?: [number, number, number];
  color: string;
  metal?: number;
  rough?: number;
}

function Cyl({ r, h, pos, rot = [0, 0, 0], color, metal = 0.8, rough = 0.3 }: CylProps) {
  return (
    <mesh position={pos} rotation={rot} castShadow>
      <cylinderGeometry args={[r, r, h, 40]} />
      <meshStandardMaterial color={color} metalness={metal} roughness={rough} />
    </mesh>
  );
}

const palette = (v: MachineVariant): { body: string; accent: string; dark: string } => {
  if (v === 'vmc4dark') return { body: '#3b4048', accent: '#2d9bdc', dark: '#1d2026' };
  if (v === 'lathe') return { body: '#dfe5ec', accent: '#0a5fb0', dark: '#222831' };
  if (v === 'cmm') return { body: '#cfd6df', accent: '#0070b8', dark: '#23272e' };
  return { body: '#e7ebf0', accent: '#c4161c', dark: '#23272e' };
};

const damp = (cur: number, target: number, lambda: number, dt: number): number =>
  MathUtils.damp(cur, target, lambda, dt);

/* ------------------------------------------------------------------ VMC */

function Vmc({ variant, step, running }: Props) {
  const c = palette(variant);
  const door = useRef<Group>(null);
  const head = useRef<Group>(null);
  const table = useRef<Group>(null);
  const cradle = useRef<Group>(null);
  const carousel = useRef<Group>(null);
  const screen = useRef<MeshStandardMaterial>(null);
  const wide = variant === 'vmc4' || variant === 'vmc5';
  const W = wide ? 2.7 : 2.3;

  useFrame((state, dt) => {
    if (!running) return;
    const t = state.clock.elapsedTime;
    if (door.current) door.current.position.x = damp(door.current.position.x, step === 0 || step === 5 ? -W * 0.32 : 0, 4, dt);
    const cutting = step === 3;
    const probing = step === 4;
    const toolChange = step === 2;
    if (head.current) {
      head.current.position.x = damp(head.current.position.x, cutting ? Math.sin(t * 1.4) * 0.45 : probing ? Math.sin(t * 0.6) * 0.15 : 0, 5, dt);
      head.current.position.y = damp(head.current.position.y, cutting ? -0.3 + Math.sin(t * 2.4) * 0.05 : toolChange ? 0.1 : 0, 5, dt);
    }
    if (table.current) {
      table.current.position.z = damp(table.current.position.z, cutting ? Math.cos(t * 1.1) * 0.22 : 0, 5, dt);
      table.current.position.x = damp(table.current.position.x, cutting ? Math.sin(t * 0.7) * 0.18 : 0, 5, dt);
    }
    if (cradle.current) {
      cradle.current.rotation.x = damp(cradle.current.rotation.x, cutting ? Math.sin(t * 0.9) * 0.6 : 0, 4, dt);
      cradle.current.rotation.y += cutting ? dt * 1.2 : 0;
    }
    if (carousel.current && toolChange) carousel.current.rotation.z += dt * 2.2;
    if (screen.current) screen.current.emissiveIntensity = step >= 1 ? 0.9 + Math.sin(t * 3) * 0.1 : 0.2;
  });

  return (
    <group>
      {/* base and lower body */}
      <Box size={[W, 0.55, 1.9]} pos={[0, 0.275, 0]} color={c.body} />
      <Box size={[W + 0.02, 0.06, 1.92]} pos={[0, 0.55, 0]} color={c.dark} metal={0.5} />
      <Box size={[W * 0.96, 0.08, 0.02]} pos={[0, 0.34, 0.96]} color={c.accent} r={0.01} />
      {/* back wall + column */}
      <Box size={[W, 1.9, 0.12]} pos={[0, 1.5, -0.9]} color={c.body} />
      <Box size={[0.9, 2.15, 0.55]} pos={[0, 1.62, -0.62]} color={c.body} />
      {/* side walls and roof */}
      <Box size={[0.08, 1.9, 1.9]} pos={[-W / 2 + 0.04, 1.5, 0]} color={c.body} />
      <Box size={[0.08, 1.9, 1.9]} pos={[W / 2 - 0.04, 1.5, 0]} color={c.body} />
      <Box size={[W, 0.1, 1.9]} pos={[0, 2.5, 0]} color={c.body} />
      <Box size={[W * 0.98, 0.06, 0.04]} pos={[0, 2.46, 0.95]} color={c.accent} r={0.01} />
      {/* fixed front glass + sliding door */}
      <Box size={[W * 0.45, 1.5, 0.04]} pos={[-W * 0.26, 1.5, 0.93]} color="#9fc9e6" opacity={0.28} metal={0.1} rough={0.05} />
      <group ref={door}>
        <Box size={[W * 0.45, 1.5, 0.04]} pos={[W * 0.2, 1.5, 0.97]} color="#9fc9e6" opacity={0.32} metal={0.1} rough={0.05} />
        <Box size={[0.05, 1.5, 0.06]} pos={[W * 0.2 - W * 0.225, 1.5, 0.97]} color={c.dark} r={0.01} />
        <Box size={[0.05, 1.5, 0.06]} pos={[W * 0.2 + W * 0.225, 1.5, 0.97]} color={c.dark} r={0.01} />
        <Box size={[0.04, 0.5, 0.08]} pos={[W * 0.2 - W * 0.19, 1.5, 1.03]} color="#b8c0ca" metal={0.8} r={0.01} />
      </group>

      {/* spindle head (moves) */}
      <group ref={head} position={[0, 0, 0]}>
        <Box size={[0.55, 0.75, 0.55]} pos={[0, 1.95, -0.2]} color={c.body} />
        <Box size={[0.57, 0.08, 0.57]} pos={[0, 1.7, -0.2]} color={c.accent} r={0.01} />
        <Cyl r={0.1} h={0.35} pos={[0, 1.5, -0.2]} color="#9aa3ad" />
        <Cyl r={0.04} h={0.4} pos={[0, 1.15, -0.2]} color="#c9ced4" metal={0.95} rough={0.2} />
      </group>

      {/* table + workpiece (moves) */}
      <group ref={table} position={[0, 0.62, -0.2]}>
        {variant === 'umc5' ? (
          <>
            <Box size={[0.2, 0.55, 0.9]} pos={[-0.6, 0.2, 0]} color={c.dark} />
            <Box size={[0.2, 0.55, 0.9]} pos={[0.6, 0.2, 0]} color={c.dark} />
            <group ref={cradle} position={[0, 0.42, 0]}>
              <Cyl r={0.5} h={0.1} pos={[0, 0, 0]} color="#b9c1cb" />
              <Box size={[0.3, 0.3, 0.3]} pos={[0.05, 0.2, 0]} color="#c9ced4" metal={0.9} rough={0.25} />
              <Box size={[0.12, 0.12, 0.12]} pos={[0.05, 0.42, 0]} color="#d8dde3" metal={0.9} rough={0.25} />
            </group>
          </>
        ) : (
          <>
            <Box size={[wide ? 1.6 : 1.3, 0.14, 0.8]} pos={[0, 0.08, 0]} color="#aeb6c0" metal={0.8} rough={0.35} />
            <Box size={[0.3, 0.3, 0.3]} pos={[0.1, 0.3, 0]} color="#c9ced4" metal={0.9} rough={0.25} />
            {variant === 'vmc5' || variant === 'vmc4' || variant === 'vmc4dark' ? (
              <group ref={cradle} position={[wide ? 0.85 : 0.7, 0.3, 0]}>
                <Cyl r={0.3} h={0.28} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#6e7782" />
                <Cyl r={0.2} h={0.05} pos={[-0.17, 0, 0]} rot={[0, 0, Math.PI / 2]} color={c.accent} metal={0.4} />
              </group>
            ) : null}
          </>
        )}
      </group>

      {/* automatic tool changer */}
      <group ref={carousel} position={[-W / 2 + 0.32, 2.0, -0.45]} rotation={[0, 0, 0]}>
        <Cyl r={0.34} h={0.14} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color={c.dark} metal={0.5} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <Cyl key={i} r={0.035} h={0.2} pos={[Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#c9ced4" />;
        })}
      </group>

      {/* control pendant */}
      <group position={[W / 2 - 0.1, 1.45, 1.05]} rotation={[0, -0.5, 0]}>
        <Box size={[0.09, 0.09, 0.45]} pos={[0.05, 0, -0.2]} color={c.dark} r={0.01} />
        <Box size={[0.62, 0.46, 0.1]} pos={[0.15, 0, 0.05]} color={c.dark} />
        <mesh position={[0.15, 0.04, 0.105]}>
          <planeGeometry args={[0.5, 0.28]} />
          <meshStandardMaterial ref={screen} color="#0b2545" emissive="#38b6e8" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- Lathe */

function Lathe({ variant, step, running }: Props) {
  const c = palette(variant);
  const door = useRef<Group>(null);
  const chuck = useRef<Group>(null);
  const turret = useRef<Group>(null);
  const slide = useRef<Group>(null);
  const screen = useRef<MeshStandardMaterial>(null);

  useFrame((state, dt) => {
    if (!running) return;
    const t = state.clock.elapsedTime;
    const cutting = step === 3;
    if (door.current) door.current.position.x = damp(door.current.position.x, step === 0 || step === 5 ? -0.7 : 0, 4, dt);
    if (chuck.current) chuck.current.rotation.x += dt * (cutting ? 14 : step === 1 ? 0 : 1.2);
    if (turret.current && step === 2) turret.current.rotation.x += dt * 2.5;
    if (slide.current) {
      slide.current.position.x = damp(slide.current.position.x, cutting ? Math.sin(t * 0.9) * 0.3 : 0, 4, dt);
      slide.current.position.z = damp(slide.current.position.z, cutting ? -0.05 + Math.sin(t * 1.8) * 0.03 : 0.1, 4, dt);
    }
    if (screen.current) screen.current.emissiveIntensity = step >= 1 ? 0.9 + Math.sin(t * 3) * 0.1 : 0.2;
  });

  return (
    <group>
      <Box size={[2.6, 0.7, 1.5]} pos={[0, 0.35, 0]} color={c.body} />
      <Box size={[2.62, 0.06, 1.52]} pos={[0, 0.72, 0]} color={c.dark} metal={0.5} />
      <Box size={[2.5, 0.08, 0.02]} pos={[0, 0.5, 0.76]} color={c.accent} r={0.01} />
      {/* headstock */}
      <Box size={[0.9, 1.1, 1.1]} pos={[-0.85, 1.3, -0.15]} color={c.body} />
      <group ref={chuck} position={[-0.3, 1.25, 0]}>
        <Cyl r={0.3} h={0.3} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#8c95a0" />
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2;
          return <Box key={i} size={[0.1, 0.12, 0.14]} pos={[0.18, Math.cos(a) * 0.22, Math.sin(a) * 0.22]} color="#c9ced4" metal={0.9} />;
        })}
        <Cyl r={0.09} h={1.0} pos={[0.65, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#c9ced4" metal={0.95} rough={0.2} />
      </group>
      {/* tailstock */}
      <Box size={[0.4, 0.5, 0.45]} pos={[1.0, 1.05, -0.1]} color={c.body} />
      <Cyl r={0.06} h={0.4} pos={[0.7, 1.25, 0]} rot={[0, 0, Math.PI / 2]} color="#aeb6c0" />
      {/* cross slide + turret */}
      <group ref={slide} position={[0, 0, 0.1]}>
        <Box size={[0.9, 0.16, 0.7]} pos={[0.2, 0.86, 0.35]} color={c.dark} metal={0.6} />
        <group ref={turret} position={[0.2, 1.1, 0.5]}>
          <Cyl r={0.25} h={0.28} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color={c.accent} metal={0.5} />
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return <Box key={i} size={[0.1, 0.08, 0.2]} pos={[0, Math.sin(a) * 0.28, Math.cos(a) * 0.28]} color="#c9ced4" metal={0.9} r={0.01} />;
          })}
        </group>
      </group>
      {/* enclosure */}
      <Box size={[0.06, 1.0, 1.5]} pos={[-1.3, 1.5, 0]} color={c.body} />
      <Box size={[0.06, 1.0, 1.5]} pos={[1.3, 1.5, 0]} color={c.body} />
      <Box size={[2.6, 0.08, 1.5]} pos={[0, 2.05, 0]} color={c.body} />
      <Box size={[2.6, 1.0, 0.06]} pos={[0, 1.5, -0.72]} color={c.body} />
      <Box size={[1.2, 0.95, 0.04]} pos={[-0.65, 1.45, 0.76]} color="#9fc9e6" opacity={0.28} metal={0.1} rough={0.05} />
      <group ref={door}>
        <Box size={[1.2, 0.95, 0.04]} pos={[0.55, 1.45, 0.8]} color="#9fc9e6" opacity={0.32} metal={0.1} rough={0.05} />
        <Box size={[0.05, 0.95, 0.06]} pos={[-0.05, 1.45, 0.8]} color={c.dark} r={0.01} />
        <Box size={[0.05, 0.95, 0.06]} pos={[1.15, 1.45, 0.8]} color={c.dark} r={0.01} />
      </group>
      <group position={[1.2, 1.4, 0.95]} rotation={[0, -0.5, 0]}>
        <Box size={[0.6, 0.45, 0.1]} pos={[0.15, 0, 0.05]} color={c.dark} />
        <mesh position={[0.15, 0.04, 0.105]}>
          <planeGeometry args={[0.48, 0.28]} />
          <meshStandardMaterial ref={screen} color="#0b2545" emissive="#38b6e8" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ CMM */

function Cmm({ variant, step, running }: Props) {
  const c = palette(variant);
  const bridge = useRef<Group>(null);
  const carriage = useRef<Group>(null);
  const quill = useRef<Group>(null);

  useFrame((state, dt) => {
    if (!running) return;
    const t = state.clock.elapsedTime;
    const measuring = step === 3 || step === 4;
    const calibrating = step === 2;
    if (bridge.current) bridge.current.position.z = damp(bridge.current.position.z, measuring ? Math.sin(t * 0.8) * 0.45 : calibrating ? 0.6 : 0, 3, dt);
    if (carriage.current) carriage.current.position.x = damp(carriage.current.position.x, measuring ? Math.sin(t * 1.3) * 0.6 : 0, 3, dt);
    if (quill.current) quill.current.position.y = damp(quill.current.position.y, measuring ? -0.25 + Math.sin(t * 2.2) * 0.12 : 0, 4, dt);
  });

  return (
    <group>
      <Box size={[2.6, 0.7, 2.0]} pos={[0, 0.35, 0]} color={c.dark} metal={0.2} rough={0.7} />
      <Box size={[2.2, 0.12, 1.7]} pos={[0, 0.76, 0]} color="#3a3f47" metal={0.1} rough={0.9} />
      <Box size={[2.62, 0.05, 0.02]} pos={[0, 0.5, 1.01]} color={c.accent} r={0.005} />
      {/* part on table */}
      <Box size={[0.7, 0.25, 0.5]} pos={[-0.2, 0.95, 0.1]} color="#c9ced4" metal={0.9} rough={0.25} />
      <Box size={[0.35, 0.2, 0.3]} pos={[0.1, 1.15, 0.1]} color="#b9c1cb" metal={0.9} rough={0.25} />
      {/* fixed posts */}
      <Box size={[0.18, 1.7, 0.2]} pos={[-1.15, 1.55, -0.9]} color={c.body} />
      <group ref={bridge}>
        {/* moving post + bridge beam */}
        <Box size={[0.18, 1.7, 0.2]} pos={[1.15, 1.55, 0]} color={c.body} />
        <Box size={[0.18, 1.7, 0.2]} pos={[-1.15, 1.55, 0]} color={c.body} />
        <Box size={[2.5, 0.28, 0.3]} pos={[0, 2.35, 0]} color={c.body} />
        <Box size={[2.52, 0.04, 0.32]} pos={[0, 2.5, 0]} color={c.accent} r={0.005} />
        <group ref={carriage} position={[0, 2.1, 0.1]}>
          <Box size={[0.4, 0.4, 0.35]} pos={[0, 0.1, 0]} color={c.dark} />
          <group ref={quill} position={[0, 0, 0.05]}>
            <Cyl r={0.04} h={0.8} pos={[0, -0.3, 0]} color="#d4d9df" metal={0.9} rough={0.2} />
            <Cyl r={0.025} h={0.2} pos={[0, -0.8, 0]} color="#8c95a0" />
            <mesh position={[0, -0.92, 0]}>
              <sphereGeometry args={[0.04, 24, 24]} />
              <meshStandardMaterial color="#c4161c" metalness={0.3} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

export function ProceduralMachine(props: Props) {
  const { variant } = props;
  if (variant === 'lathe') return <Lathe {...props} />;
  if (variant === 'cmm') return <Cmm {...props} />;
  return <Vmc {...props} />;
}
