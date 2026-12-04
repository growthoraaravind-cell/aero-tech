import { useEffect, useMemo, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import { Box3, Vector3 } from 'three';

export type Availability = 'checking' | 'yes' | 'no';

/**
 * Checks whether a real .glb exists at `url`. A dev/SPA server returns index.html for unknown paths,
 * so we read the first 4 bytes and look for the glTF magic header instead of trusting the status code.
 */
export function useModelAvailable(url: string): Availability {
  const [state, setState] = useState<Availability>('checking');
  useEffect(() => {
    let cancelled = false;
    setState('checking');
    fetch(url, { headers: { Range: 'bytes=0-3' } })
      .then(async (res) => {
        if (!res.ok) return false;
        const buf = new Uint8Array(await res.arrayBuffer());
        return buf.length >= 4 && buf[0] === 0x67 && buf[1] === 0x6c && buf[2] === 0x54 && buf[3] === 0x46;
      })
      .catch(() => false)
      .then((ok) => {
        if (!cancelled) setState(ok ? 'yes' : 'no');
      });
    return () => {
      cancelled = true;
    };
  }, [url]);
  return state;
}

/** Loads a .glb (Draco/meshopt supported by drei), centres it and scales it to fit the stage. */
export function GlbModel({ url, target = 3.4 }: { url: string; target?: number }) {
  const { scene } = useGLTF(url);
  const prepared = useMemo(() => {
    const clone = scene.clone(true);
    const box = new Box3().setFromObject(clone);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const scale = target / Math.max(size.x, size.y, size.z || 1);
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
    clone.traverse((o) => {
      o.castShadow = true;
      o.receiveShadow = true;
    });
    return clone;
  }, [scene, target]);
  return <primitive object={prepared} />;
}
