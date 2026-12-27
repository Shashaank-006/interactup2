import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { CAMPUS_PALETTE, CAMPUS_PATHS, STREAM_POINTS, BRIDGE_LOCATIONS } from '../../data/campusData';

/**
 * Deterministic PRNG so trees, stones, shrubs, and lanterns never pop between renders.
 */
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Flat ribbon geometry following a smooth Catmull-Rom curve along y=height.
 */
function createCurveRibbon(points2D, width, height, segments = 48) {
  const curve = new THREE.CatmullRomCurve3(
    points2D.map(([x, z]) => new THREE.Vector3(x, height, z)),
    false,
    'catmullrom',
    0.45
  );
  const pts = curve.getPoints(segments);
  const positions = [];
  const uvs = [];
  const indices = [];
  const half = width * 0.5;
  let totalLen = 0;

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (i > 0) totalLen += p.distanceTo(pts[i - 1]);
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    const dir = new THREE.Vector3().subVectors(next, prev).normalize();
    const perp = new THREE.Vector3(-dir.z, 0, dir.x);

    positions.push(
      p.x + perp.x * half,
      p.y,
      p.z + perp.z * half,
      p.x - perp.x * half,
      p.y,
      p.z - perp.z * half
    );
    uvs.push(0, totalLen * 0.2, 1, totalLen * 0.2);

    if (i < pts.length - 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Instanced stylized trees & hedges with organic varied silhouettes
 * (broad oaks, Mediterranean cypresses, soft olive-green canopies).
 */
function StylizedForest({ avoidZones, reducedMotion }) {
  const trunkRef = useRef();
  const canopyMainRef = useRef();
  const canopySubRef = useRef();
  const cypressRef = useRef();

  const { broadTrees, cypressTrees } = useMemo(() => {
    const rand = seededRandom(2026);
    const broad = [];
    const cypress = [];

    const isClear = (x, z, pad = 2.5) => {
      // Keep central courtyard & main promenade open
      if (Math.hypot(x, z) < 12.2) return false;
      if (Math.abs(x) < 5.5 && z > 8 && z < 46) return false;
      // Keep buildings clear
      for (const zItem of avoidZones) {
        if (Math.hypot(x - zItem.position[0], z - zItem.position[2]) < zItem.radius + pad) {
          return false;
        }
      }
      // Avoid stream bed center
      for (let i = 0; i < STREAM_POINTS.length - 1; i++) {
        const [ax, az] = STREAM_POINTS[i];
        const [bx, bz] = STREAM_POINTS[i + 1];
        const dx = bx - ax;
        const dz = bz - az;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
        const px = ax + dx * t;
        const pz = az + dz * t;
        if (Math.hypot(x - px, z - pz) < 3.9) return false;
      }
      return true;
    };

    // Place inner-campus groves
    for (let i = 0; i < 480; i++) {
      const angle = rand() * Math.PI * 2;
      const dist = 13 + Math.pow(rand(), 0.72) * 86;
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      if (!isClear(x, z, dist > 58 ? 0 : 2.2)) continue;
      if (dist > 60 && broad.length > 165) continue;

      const scale = 0.78 + rand() * 0.68;
      // Gentle hill rise beyond campus ring
      const y = dist > 62 ? Math.min(7.5, Math.pow((dist - 62) * 0.085, 1.5) * 2.2) : 0;
      if (rand() < 0.24) {
        cypress.push({ x, y, z, scale: 0.85 + rand() * 0.55, rot: rand() * Math.PI * 2 });
      } else {
        const huePick = rand();
        const color =
          huePick < 0.35
            ? '#52734b'
            : huePick < 0.7
            ? '#6b8759'
            : huePick < 0.9
            ? '#7d9868'
            : '#a58c52'; // rare warm autumn-gold tree accent
        broad.push({ x, y, z, scale, rot: rand() * Math.PI * 2, color });
      }
    }

    // Perimeter cypresses flanking the campus entrance promenade
    [
      [-5.8, 34],
      [5.8, 34],
      [-5.8, 22],
      [5.8, 22],
      [-5.8, 15],
      [5.8, 15],
    ].forEach(([x, z], i) => {
      cypress.push({ x, y: 0, z, scale: 1.05 + (i % 2) * 0.14, rot: i * 1.1 });
    });

    return { broadTrees: broad, cypressTrees: cypress };
  }, [avoidZones]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    broadTrees.forEach((t, i) => {
      // Trunk
      dummy.position.set(t.x, t.y + 1.35 * t.scale, t.z);
      dummy.rotation.set(0, t.rot, 0);
      dummy.scale.set(t.scale, t.scale, t.scale);
      dummy.updateMatrix();
      trunkRef.current.setMatrixAt(i, dummy.matrix);

      // Main crown
      dummy.position.set(t.x, t.y + 3.2 * t.scale, t.z);
      dummy.scale.set(t.scale * 1.18, t.scale * 0.95, t.scale * 1.1);
      dummy.updateMatrix();
      canopyMainRef.current.setMatrixAt(i, dummy.matrix);
      color.set(t.color);
      canopyMainRef.current.setColorAt(i, color);

      // Secondary offset crown cluster for organic silhouette
      dummy.position.set(
        t.x + Math.cos(t.rot) * 0.72 * t.scale,
        t.y + 2.75 * t.scale,
        t.z + Math.sin(t.rot) * 0.72 * t.scale
      );
      dummy.scale.set(t.scale * 0.78, t.scale * 0.72, t.scale * 0.78);
      dummy.updateMatrix();
      canopySubRef.current.setMatrixAt(i, dummy.matrix);
      color.set(t.color).offsetHSL(0.01, -0.02, 0.045);
      canopySubRef.current.setColorAt(i, color);
    });

    trunkRef.current.instanceMatrix.needsUpdate = true;
    canopyMainRef.current.instanceMatrix.needsUpdate = true;
    canopySubRef.current.instanceMatrix.needsUpdate = true;
    if (canopyMainRef.current.instanceColor) canopyMainRef.current.instanceColor.needsUpdate = true;
    if (canopySubRef.current.instanceColor) canopySubRef.current.instanceColor.needsUpdate = true;

    cypressTrees.forEach((c, i) => {
      dummy.position.set(c.x, c.y + 2.9 * c.scale, c.z);
      dummy.rotation.set(0, c.rot, 0);
      dummy.scale.set(c.scale * 0.75, c.scale * 1.15, c.scale * 0.75);
      dummy.updateMatrix();
      cypressRef.current.setMatrixAt(i, dummy.matrix);
    });
    cypressRef.current.instanceMatrix.needsUpdate = true;
  }, [broadTrees, cypressTrees]);

  useFrame(({ clock }) => {
    if (reducedMotion || !canopyMainRef.current) return;
    const t = clock.getElapsedTime();
    canopyMainRef.current.rotation.z = Math.sin(t * 0.42) * 0.0025;
    canopySubRef.current.rotation.x = Math.cos(t * 0.36) * 0.0028;
  });

  return (
    <group name="campus-forest">
      <instancedMesh ref={trunkRef} args={[undefined, undefined, broadTrees.length]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.24, 2.8, 7]} />
        <meshStandardMaterial color="#694d36" roughness={0.95} />
      </instancedMesh>
      <instancedMesh ref={canopyMainRef} args={[undefined, undefined, broadTrees.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.65, 1]} />
        <meshStandardMaterial roughness={0.86} flatShading />
      </instancedMesh>
      <instancedMesh ref={canopySubRef} args={[undefined, undefined, broadTrees.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial roughness={0.88} flatShading />
      </instancedMesh>
      <instancedMesh ref={cypressRef} args={[undefined, undefined, cypressTrees.length]} castShadow receiveShadow>
        <coneGeometry args={[0.92, 5.2, 7]} />
        <meshStandardMaterial color="#34523c" roughness={0.9} flatShading />
      </instancedMesh>
    </group>
  );
}

/**
 * Arched timber-and-stone footbridge spanning the reflecting stream.
 */
function TimberBridge({ position, rotation, width, length, textures }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Deck */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, 0.2, width]} />
        <meshStandardMaterial map={textures.wood} color="#b4895c" roughness={0.82} />
      </mesh>
      {/* Stone abutment ends */}
      <mesh position={[-length * 0.48, 0.12, 0]} receiveShadow>
        <boxGeometry args={[0.8, 0.36, width + 0.3]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.92} />
      </mesh>
      <mesh position={[length * 0.48, 0.12, 0]} receiveShadow>
        <boxGeometry args={[0.8, 0.36, width + 0.3]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.92} />
      </mesh>
      {/* Side railings */}
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0.72, side * (width * 0.46)]}>
          <mesh castShadow>
            <boxGeometry args={[length - 0.3, 0.1, 0.1]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.22, 0]}>
            <boxGeometry args={[length - 0.3, 0.06, 0.06]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.oak} roughness={0.8} />
          </mesh>
          {[-0.4, -0.2, 0, 0.2, 0.4].map((f) => (
            <mesh key={f} position={[f * length, -0.18, 0]} castShadow>
              <boxGeometry args={[0.1, 0.68, 0.1]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.82} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/**
 * Warm pathway stone lanterns that softly glow at golden hour and evening.
 */
function PathwayLanterns({ timeOfDay }) {
  const glowIntensity = timeOfDay === 'evening' ? 2.4 : timeOfDay === 'golden' ? 0.9 : 0.18;
  const spots = useMemo(
    () => [
      [-2.8, 24],
      [2.8, 24],
      [-2.8, 17],
      [2.8, 17],
      [-2.8, 11],
      [2.8, 11],
      [8.5, 4.5],
      [-8.5, 4.5],
      [8.5, -4.5],
      [-8.5, -4.5],
      [-13, 10],
      [12.5, 10],
      [18.5, -2],
      [-16, -2],
      [0, -14],
      [0, -28],
      [-12, -32],
      [11, -33],
      [27, 14],
      [39, 17],
    ],
    []
  );

  return (
    <group name="pathway-lanterns">
      {spots.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.24, 0.24, 6]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.stoneDark} roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.075, 1.45, 6]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.forestDeep} roughness={0.75} metalness={0.25} />
          </mesh>
          <mesh position={[0, 1.66, 0]}>
            <cylinderGeometry args={[0.15, 0.12, 0.24, 6]} />
            <meshStandardMaterial
              color="#ffe5b5"
              emissive="#f4ad48"
              emissiveIntensity={glowIntensity}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 1.84, 0]} castShadow>
            <coneGeometry args={[0.24, 0.16, 6]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.forestDeep} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Rolling organic terrain hills framing the campus valley so the world
 * never looks like a floating rectangle or flat plane cutting off abruptly.
 */
function ValleyTerrain({ textures }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(280, 280, 72, 72);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.hypot(x, z);
      let y = 0;
      if (dist > 60) {
        const t = (dist - 60) / 72;
        y =
          Math.pow(t, 1.65) * 16 +
          Math.sin(x * 0.065) * Math.cos(z * 0.055) * 3.4 * Math.min(1, t * 2);
      } else {
        // Tiny natural meadow undulation outside paved zones
        y = Math.sin(x * 0.09) * Math.cos(z * 0.09) * 0.04;
      }
      // Subtle carve along stream channel
      for (let s = 0; s < STREAM_POINTS.length - 1; s++) {
        const [ax, az] = STREAM_POINTS[s];
        const [bx, bz] = STREAM_POINTS[s + 1];
        const dx = bx - ax;
        const dz = bz - az;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
        const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t));
        if (d < 4.5 && dist < 66) {
          y -= (1 - d / 4.5) * 0.34;
        }
      }
      pos.setY(i, y);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geo} receiveShadow position={[0, -0.02, 0]} name="valley-terrain">
      <meshStandardMaterial map={textures.grass} color="#96ad7c" roughness={0.96} metalness={0} />
    </mesh>
  );
}

/**
 * Ambient soaring birds far above the campus courtyard to make the world breathe.
 */
function AmbientBirds({ reducedMotion }) {
  const groupRef = useRef();
  const birds = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        radius: 26 + (i % 3) * 9,
        height: 22 + (i % 4) * 3.2,
        speed: 0.14 + (i % 3) * 0.03,
        phase: (i / 7) * Math.PI * 2,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((bird, i) => {
      const b = birds[i];
      const ang = t * b.speed + b.phase;
      bird.position.set(
        Math.cos(ang) * b.radius,
        b.height + Math.sin(t * 1.4 + i) * 0.9,
        Math.sin(ang) * b.radius * 0.78
      );
      bird.rotation.y = -ang;
      const flap = Math.sin(t * 5.2 + i * 1.7) * 0.35;
      bird.children[0].rotation.z = flap;
      bird.children[1].rotation.z = -flap;
    });
  });

  return (
    <group ref={groupRef}>
      {birds.map((_, i) => (
        <group key={i} scale={0.75}>
          <mesh position={[-0.3, 0, 0]}>
            <boxGeometry args={[0.6, 0.04, 0.16]} />
            <meshBasicMaterial color="#3c463d" />
          </mesh>
          <mesh position={[0.3, 0, 0]}>
            <boxGeometry args={[0.6, 0.04, 0.16]} />
            <meshBasicMaterial color="#3c463d" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function CampusLandscape({ locations, textures, timeOfDay, reducedMotion }) {
  const pathGeos = useMemo(
    () => CAMPUS_PATHS.map((p) => createCurveRibbon(p.points, p.width, 0.03, 44)),
    []
  );
  const streamGeo = useMemo(() => createCurveRibbon(STREAM_POINTS, 4.4, -0.08, 72), []);
  const streamBankGeo = useMemo(() => createCurveRibbon(STREAM_POINTS, 5.8, -0.05, 72), []);
  const waterMatRef = useRef();

  useFrame(({ clock }) => {
    if (reducedMotion || !waterMatRef.current) return;
    const t = clock.getElapsedTime();
    waterMatRef.current.roughness = 0.14 + Math.sin(t * 1.1) * 0.04;
  });

  return (
    <group name="campus-landscape">
      <ValleyTerrain textures={textures} />

      {/* Organic reflecting stream & pebbled bank */}
      <mesh geometry={streamBankGeo} receiveShadow>
        <meshStandardMaterial color="#b9ae98" roughness={0.95} />
      </mesh>
      <mesh geometry={streamGeo} receiveShadow>
        <meshStandardMaterial
          ref={waterMatRef}
          color={timeOfDay === 'evening' ? '#4a6b73' : '#6c9694'}
          roughness={0.16}
          metalness={0.28}
        />
      </mesh>

      {/* Stone pathways radiating cleanly across campus */}
      {pathGeos.map((geo, i) => (
        <mesh key={i} geometry={geo} receiveShadow>
          <meshStandardMaterial map={textures.stone} color="#dfd5c3" roughness={0.9} />
        </mesh>
      ))}

      {/* Timber & stone bridges crossing the stream */}
      {BRIDGE_LOCATIONS.map((b, i) => (
        <TimberBridge key={i} {...b} textures={textures} />
      ))}

      {/* Warm stone lanterns */}
      <PathwayLanterns timeOfDay={timeOfDay} />

      {/* Stylized layered forest */}
      <StylizedForest avoidZones={locations} reducedMotion={reducedMotion} />

      {/* Soft distant birds */}
      <AmbientBirds reducedMotion={reducedMotion} />
    </group>
  );
}
