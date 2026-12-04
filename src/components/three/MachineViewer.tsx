import { Component, Suspense, useEffect, useRef, useState } from 'react';
import type { ElementRef, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { LuExpand, LuMinimize, LuPause, LuPlay, LuRotateCcw, LuZoomIn, LuZoomOut } from 'react-icons/lu';
import type { Machine } from '@/types';
import { ProceduralMachine } from './ProceduralMachine';
import { GlbModel, useModelAvailable } from './GlbModel';

interface Props {
  machine: Machine;
  step: number;
  /** is the "how it works" animation running */
  processPlaying: boolean;
  onFail: () => void;
}

class GlbBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }
  render(): ReactNode {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function MachineViewer({ machine, step, processPlaying, onFail }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const controls = useRef<ElementRef<typeof OrbitControls>>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [visible, setVisible] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const availability = useModelAvailable(machine.modelUrl);

  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => controls.current?.saveState(), 300);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onFs = (): void => setFullscreen(document.fullscreenElement === wrap.current);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const zoom = (factor: number): void => {
    const c = controls.current;
    if (!c) return;
    const cam = c.object;
    const dir = cam.position.clone().sub(c.target).multiplyScalar(factor);
    cam.position.copy(c.target).add(dir);
    c.update();
  };
  const reset = (): void => {
    controls.current?.reset();
  };
  const toggleFs = (): void => {
    const el = wrap.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => undefined);
  };

  const procedural = <ProceduralMachine variant={machine.variant} step={step} running={visible} />;
  const loop = visible && (autoRotate || processPlaying) ? 'always' : 'demand';

  return (
    <div className="viewer" ref={wrap}>
      <Canvas
        shadows
        dpr={[1, 1.75]}
        frameloop={loop}
        camera={{ position: [4.6, 2.8, 5.2], fov: 38, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            onFail();
          });
        }}
        aria-label={`Interactive 3D model of ${machine.name}. Drag to rotate, scroll or pinch to zoom.`}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 8, 4]} intensity={1.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-near={0.5} shadow-camera-far={25} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
        <hemisphereLight args={['#ffffff', '#cfe6f7', 0.5]} />
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} scale={[12, 12, 1]} rotation-x={Math.PI / 2} />
          <Lightformer form="rect" intensity={1.4} position={[-6, 2, 3]} scale={[8, 4, 1]} rotation-y={Math.PI / 2} />
          <Lightformer form="rect" intensity={1.2} position={[6, 2, -3]} scale={[8, 4, 1]} rotation-y={-Math.PI / 2} />
        </Environment>
        <Suspense fallback={null}>
          <group position={[0, 0, 0]}>
            {availability === 'yes' ? (
              <GlbBoundary fallback={procedural}>
                <GlbModel url={machine.modelUrl} />
              </GlbBoundary>
            ) : availability === 'no' ? (
              procedural
            ) : null}
          </group>
        </Suspense>
        <ContactShadows position={[0, 0.002, 0]} opacity={0.35} scale={12} blur={2.6} far={4} resolution={512} frames={1} />
        <OrbitControls
          ref={controls}
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          autoRotate={autoRotate}
          autoRotateSpeed={1.4}
          minDistance={3.2}
          maxDistance={12}
          maxPolarAngle={Math.PI / 2.02}
          target={[0, 1.2, 0]}
        />
      </Canvas>

      <div className="viewer__bar" role="toolbar" aria-label="3D viewer controls">
        <button type="button" className="icon-btn" onClick={() => setAutoRotate((a) => !a)} aria-pressed={autoRotate} aria-label={autoRotate ? 'Pause auto-rotate' : 'Play auto-rotate'}>
          {autoRotate ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
        </button>
        <button type="button" className="icon-btn" onClick={() => zoom(0.82)} aria-label="Zoom in">
          <LuZoomIn aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn" onClick={() => zoom(1.22)} aria-label="Zoom out">
          <LuZoomOut aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn" onClick={reset} aria-label="Reset view">
          <LuRotateCcw aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn" onClick={toggleFs} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}>
          {fullscreen ? <LuMinimize aria-hidden="true" /> : <LuExpand aria-hidden="true" />}
        </button>
      </div>
      <p className="viewer__hint" data-cursor="drag">
        Drag to rotate · Scroll or pinch to zoom
      </p>
    </div>
  );
}
