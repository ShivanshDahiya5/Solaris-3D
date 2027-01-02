import { useMemo } from 'react';
import * as THREE from 'three';

export default function OrbitRing({ radius, color = '#94a3b8', opacity = 0.18, active = false, show = true }) {
  const points = useMemo(() => {
    const segments = 128;
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return pts;
  }, [radius]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  if (!show) return null;

  const finalOpacity = active ? Math.min(0.95, opacity + 0.45) : opacity;
  const finalColor = active ? color : '#8ea3bf';

  return (
    <line geometry={geometry}>
      <lineBasicMaterial
        color={finalColor}
        transparent
        opacity={finalOpacity}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </line>
  );
}