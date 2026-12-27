import React, { Suspense, Component } from 'react';
import { Detailed, useGLTF } from '@react-three/drei';

/**
 * Production GLTF/GLB Asset Pipeline with Distance-Based LOD Fallback.
 *
 * Drop any Blender-exported `.glb` into `public/models/<name>.glb` and wrap it
 * with <GlbWithFallback url="/models/hall.glb" fallback={<ProceduralMesh />} />.
 * While no external `.glb` file is present (or if WebGL fails to decode it),
 * the procedural Three.js architectural fallback renders seamlessly with zero crashes.
 */

class GlbErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback || null;
    return this.props.children;
  }
}

function LoadedGlb({ url, scale = 1 }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene.clone()} scale={scale} castShadow receiveShadow />;
}

export function GlbWithFallback({ url, scale = 1, lodDistances = [0, 42, 85], fallback, lowPolyFallback }) {
  if (!url) {
    if (lowPolyFallback) {
      return (
        <Detailed distances={lodDistances}>
          {fallback}
          {lowPolyFallback}
          {lowPolyFallback}
        </Detailed>
      );
    }
    return fallback || null;
  }

  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <Detailed distances={lodDistances}>
          <LoadedGlb url={url} scale={scale} />
          {fallback}
          {lowPolyFallback || fallback}
        </Detailed>
      </Suspense>
    </GlbErrorBoundary>
  );
}
