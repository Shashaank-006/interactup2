import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { CHARACTER_SPAWNS, LOCATION_BY_ID } from '../../data/campusData';

/**
 * Coherent, believable, human-proportioned stylized characters.
 * Each character has articulated head, torso, arms, and legs with contextual
 * animations (walking along campus paths, sitting on courtyard benches,
 * talking, gesturing, presenting, idling, and gentle hover head-turns).
 *
 * Privacy note: All characters here are strictly fictional ambient figures.
 */

const ROLE_WARDROBE = {
  student: { top: '#b5663e', bottom: '#3a4640', accent: '#f0e6d2', skin: '#c99772', hair: '#2a221d' },
  professional: { top: '#2f4b3c', bottom: '#2b2f30', accent: '#dfd2bc', skin: '#d8aa86', hair: '#382a22' },
  founder: { top: '#435560', bottom: '#3a342e', accent: '#d99b42', skin: '#b9825c', hair: '#231e1b' },
  speaker: { top: '#8c4433', bottom: '#2c312e', accent: '#f4ede1', skin: '#cf9e78', hair: '#261f1b' },
  mentor: { top: '#5a6b54', bottom: '#4a3f35', accent: '#e5d4b3', skin: '#c28f6a', hair: '#4a433e' },
  volunteer: { top: '#d49a45', bottom: '#36453b', accent: '#f6f0e5', skin: '#d1a17b', hair: '#2e241f' },
};

function StylizedHuman({ spec, onSelectLocation, reducedMotion }) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const [hovered, setHovered] = useState(false);

  const colors = useMemo(() => ROLE_WARDROBE[spec.role] || ROLE_WARDROBE.student, [spec.role]);
  const curve = useMemo(() => {
    if (!spec.path) return null;
    return new THREE.CatmullRomCurve3(
      spec.path.map(([x, z]) => new THREE.Vector3(x, 0, z)),
      true,
      'catmullrom',
      0.5
    );
  }, [spec.path]);

  // Deterministic phase offset per character
  const phase = useMemo(() => {
    let h = 0;
    for (let i = 0; i < spec.id.length; i++) h = (h * 31 + spec.id.charCodeAt(i)) % 100;
    return (h / 100) * Math.PI * 2;
  }, [spec.id]);

  useFrame(({ clock }) => {
    if (!rootRef.current) return;
    const t = clock.getElapsedTime();

    // Walking along spline
    if (curve && !reducedMotion) {
      const u = (spec.offset + t * spec.speed) % 1;
      const pos = curve.getPointAt(u);
      const ahead = curve.getPointAt((u + 0.01) % 1);
      rootRef.current.position.set(pos.x, 0, pos.z);
      rootRef.current.rotation.y = Math.atan2(ahead.x - pos.x, ahead.z - pos.z);
    }

    if (reducedMotion) return;

    const swing = Math.sin(t * 6.0 + phase);
    const slow = Math.sin(t * 2.1 + phase);

    if (spec.activity === 'walk') {
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing * 0.48;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing * 0.48;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.36;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.36;
      if (headRef.current) headRef.current.rotation.y = hovered ? Math.sin(t * 3) * 0.28 : Math.sin(t * 0.9 + phase) * 0.1;
    } else if (spec.activity === 'present') {
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -0.75 + Math.sin(t * 2.8 + phase) * 0.28;
        rightArmRef.current.rotation.z = -0.18;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -0.45 + Math.cos(t * 2.2 + phase) * 0.18;
      }
      if (headRef.current) headRef.current.rotation.y = Math.sin(t * 1.1 + phase) * 0.25;
    } else if (spec.activity === 'talk' || spec.activity === 'gesture') {
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -0.35 + Math.sin(t * 3.1 + phase) * 0.22;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -0.18 + Math.cos(t * 2.5 + phase) * 0.14;
      }
      if (headRef.current) {
        headRef.current.rotation.x = slow * 0.07;
        headRef.current.rotation.y = hovered ? 0.35 : Math.sin(t * 1.4 + phase) * 0.16;
      }
    } else if (spec.activity === 'sit') {
      if (leftLegRef.current) leftLegRef.current.rotation.x = -1.3;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -1.3;
      if (headRef.current) headRef.current.rotation.y = slow * 0.22;
    } else {
      // Gentle breathing idle
      if (headRef.current) {
        headRef.current.rotation.y = hovered ? 0.32 : Math.sin(t * 0.8 + phase) * 0.18;
      }
    }
  });

  const initialPos = spec.pos || (curve ? curve.getPointAt(spec.offset).toArray() : [0, 0, 0]);
  const seatOffset = spec.activity === 'sit' ? -0.32 : 0;

  return (
    <group
      ref={rootRef}
      position={[initialPos[0], initialPos[1] + seatOffset, initialPos[2]]}
      rotation={[0, spec.rot || 0, 0]}
      scale={0.96}
      onPointerOver={(e) => {
        if (!spec.interactive) return;
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        if (!spec.interactive) return;
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        if (!spec.interactive || !spec.targetLocation) return;
        e.stopPropagation();
        const loc = LOCATION_BY_ID[spec.targetLocation];
        if (loc) onSelectLocation(loc);
      }}
    >
      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.12, 0.78, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.56, 4, 8]} />
          <meshStandardMaterial color={colors.bottom} roughness={0.85} />
        </mesh>
      </group>
      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.12, 0.78, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.56, 4, 8]} />
          <meshStandardMaterial color={colors.bottom} roughness={0.85} />
        </mesh>
      </group>
      {/* Torso */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <capsuleGeometry args={[0.19, 0.42, 6, 10]} />
        <meshStandardMaterial color={colors.top} roughness={0.78} />
      </mesh>
      {/* Scarf / collar accent */}
      <mesh position={[0, 1.44, 0]}>
        <cylinderGeometry args={[0.15, 0.17, 0.1, 10]} />
        <meshStandardMaterial color={colors.accent} roughness={0.82} />
      </mesh>
      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.26, 1.32, 0]}>
        <mesh position={[0, -0.26, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.4, 4, 8]} />
          <meshStandardMaterial color={colors.top} roughness={0.8} />
        </mesh>
      </group>
      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.26, 1.32, 0]}>
        <mesh position={[0, -0.26, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.4, 4, 8]} />
          <meshStandardMaterial color={colors.top} roughness={0.8} />
        </mesh>
      </group>
      {/* Articulated Head */}
      <group ref={headRef} position={[0, 1.66, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.17, 12, 10]} />
          <meshStandardMaterial color={colors.skin} roughness={0.72} />
        </mesh>
        {/* Stylized hair cap */}
        <mesh position={[0, 0.05, -0.02]}>
          <sphereGeometry args={[0.178, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color={colors.hair} roughness={0.9} />
        </mesh>
      </group>

      {/* Subtle golden ring under interactive host characters only */}
      {spec.interactive && (
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.52, 24]} />
          <meshBasicMaterial color="#dca044" transparent opacity={hovered ? 0.9 : 0.45} />
        </mesh>
      )}
    </group>
  );
}

export default function CampusCharacters({ onSelectLocation, reducedMotion }) {
  return (
    <group name="campus-characters">
      {CHARACTER_SPAWNS.map((spec) => (
        <StylizedHuman
          key={spec.id}
          spec={spec}
          onSelectLocation={onSelectLocation}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
