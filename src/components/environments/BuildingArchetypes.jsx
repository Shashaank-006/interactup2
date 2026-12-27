import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import { CAMPUS_PALETTE, ACTION_HINTS } from '../../data/campusData';

/**
 * Reusable architectural building system.
 * Each of the 24 InteractUp locations gets a distinct, human-scaled, organic
 * architectural silhouette crafted from warm ivory plaster, limestone, natural oak,
 * terracotta roofing, recessed glass windows, warm interior glow, and real depth.
 */

function WarmWindow({ position, rotation = [0, 0, 0], size = [1.4, 1.8], glow = 0.25 }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Frame */}
      <mesh>
        <boxGeometry args={[size[0] + 0.16, size[1] + 0.16, 0.14]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.78} />
      </mesh>
      {/* Glass pane with warm interior light */}
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[size[0], size[1], 0.08]} />
        <meshStandardMaterial
          color="#efe3ca"
          emissive="#f1ba68"
          emissiveIntensity={glow}
          roughness={0.22}
          metalness={0.18}
        />
      </mesh>
      {/* Center mullion */}
      <mesh position={[0, 0, 0.075]}>
        <boxGeometry args={[0.07, size[1], 0.06]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.8} />
      </mesh>
    </group>
  );
}

function InteractiveDoor({ position, isOpen, color = CAMPUS_PALETTE.cedar, width = 1.9, height = 2.6 }) {
  const leftRef = useRef();
  const rightRef = useRef();

  useFrame((_, delta) => {
    const target = isOpen ? 1.15 : 0;
    if (leftRef.current) leftRef.current.rotation.y += (-target - leftRef.current.rotation.y) * Math.min(1, delta * 4.5);
    if (rightRef.current) rightRef.current.rotation.y += (target - rightRef.current.rotation.y) * Math.min(1, delta * 4.5);
  });

  const leafW = width * 0.48;
  return (
    <group position={position}>
      {/* Interior warm threshold backing */}
      <mesh position={[0, height * 0.5, -0.08]}>
        <boxGeometry args={[width, height, 0.08]} />
        <meshStandardMaterial color="#3c2f24" emissive="#d89c4e" emissiveIntensity={isOpen ? 0.85 : 0.25} />
      </mesh>
      {/* Left leaf pivoted on outer edge */}
      <group ref={leftRef} position={[-width * 0.5, 0, 0]}>
        <mesh position={[leafW * 0.5, height * 0.5, 0.04]} castShadow>
          <boxGeometry args={[leafW, height, 0.1]} />
          <meshStandardMaterial color={color} roughness={0.74} />
        </mesh>
      </group>
      {/* Right leaf pivoted on outer edge */}
      <group ref={rightRef} position={[width * 0.5, 0, 0]}>
        <mesh position={[-leafW * 0.5, height * 0.5, 0.04]} castShadow>
          <boxGeometry args={[leafW, height, 0.1]} />
          <meshStandardMaterial color={color} roughness={0.74} />
        </mesh>
      </group>
    </group>
  );
}

function OpenworkGate({ position, isOpen, width = 6.4, height = 3.8 }) {
  const leftRef = useRef();
  const rightRef = useRef();

  useFrame((_, delta) => {
    // Welcomingly ajar at rest (~0.92 rad inward) so the courtyard is always visible through the gate
    const target = isOpen ? 1.48 : 0.92;
    if (leftRef.current) leftRef.current.rotation.y += (target - leftRef.current.rotation.y) * Math.min(1, delta * 3.8);
    if (rightRef.current) rightRef.current.rotation.y += (-target - rightRef.current.rotation.y) * Math.min(1, delta * 3.8);
  });

  const leafW = width * 0.46;
  const slats = [0.22, 0.44, 0.66, 0.88];

  const renderLeaf = (dir) => (
    <group>
      <mesh position={[dir * leafW * 0.5, 0.14, 0]} castShadow>
        <boxGeometry args={[leafW, 0.24, 0.12]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.76} />
      </mesh>
      <mesh position={[dir * leafW * 0.5, height - 0.16, 0]} castShadow>
        <boxGeometry args={[leafW, 0.24, 0.12]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.76} />
      </mesh>
      <mesh position={[dir * leafW * 0.5, height * 0.5, 0]} castShadow>
        <boxGeometry args={[leafW, 0.18, 0.1]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.76} />
      </mesh>
      <mesh position={[dir * 0.12, height * 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, height, 0.12]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.76} />
      </mesh>
      <mesh position={[dir * (leafW - 0.12), height * 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, height, 0.12]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.76} />
      </mesh>
      {slats.map((f, i) => (
        <mesh key={i} position={[dir * leafW * f, height * 0.5, 0]}>
          <boxGeometry args={[0.06, height - 0.5, 0.06]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.55} roughness={0.38} />
        </mesh>
      ))}
    </group>
  );

  return (
    <group position={position}>
      <group ref={leftRef} position={[-width * 0.5, 0, 0]}>
        {renderLeaf(1)}
      </group>
      <group ref={rightRef} position={[width * 0.5, 0, 0]}>
        {renderLeaf(-1)}
      </group>
    </group>
  );
}

function ArchitecturalBody({ archetype, textures, isActive, glow }) {
  const globeRef = useRef();

  useFrame(({ clock }, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.12;
    }
    void clock;
  });

  switch (archetype) {
    case 'gateway':
      return (
        <group>
          {/* Twin limestone gate piers */}
          {[-4.2, 4.2].map((x, i) => (
            <group key={i} position={[x, 0, 0]}>
              <mesh position={[0, 2.8, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.6, 5.6, 1.8]} />
                <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivory} roughness={0.86} />
              </mesh>
              <mesh position={[0, 5.7, 0]} castShadow>
                <boxGeometry args={[2.0, 0.35, 2.2]} />
                <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.88} />
              </mesh>
              {/* Warm pillar lantern */}
              <mesh position={[0, 6.18, 0]}>
                <cylinderGeometry args={[0.22, 0.18, 0.4, 6]} />
                <meshStandardMaterial color="#ffe4b5" emissive="#f1aa45" emissiveIntensity={glow * 1.4} />
              </mesh>
            </group>
          ))}
          {/* Timber arched pergola lintel spanning the entrance */}
          <mesh position={[0, 5.15, 0]} castShadow>
            <boxGeometry args={[10.4, 0.55, 1.2]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.cedar} roughness={0.78} />
          </mesh>
          <mesh position={[0, 5.85, 0]} castShadow>
            <boxGeometry args={[11.6, 0.42, 2.3]} />
            <meshStandardMaterial map={textures.terracotta} color={CAMPUS_PALETTE.terracotta} roughness={0.84} />
          </mesh>
          {/* Architectural inscription carved onto the wooden beam */}
          <Text
            position={[0, 5.16, 0.66]}
            fontSize={0.44}
            letterSpacing={0.14}
            color="#f6efe2"
            anchorX="center"
            anchorY="middle"
          >
            INTERACTUP
          </Text>
          {/* Architectural openwork oak-and-brass entrance gates welcomingly ajar */}
          <OpenworkGate position={[0, 0, 0]} isOpen={isActive} width={6.4} height={3.8} />
          {/* Stepping terrace */}
          <mesh position={[0, 0.06, 0]} receiveShadow>
            <boxGeometry args={[11.8, 0.12, 5.4]} />
            <meshStandardMaterial map={textures.stone} color={CAMPUS_PALETTE.sand} roughness={0.92} />
          </mesh>
        </group>
      );

    case 'courtyard':
      return (
        <group>
          {/* Circular sunken limestone plaza */}
          <mesh position={[0, 0.04, 0]} receiveShadow>
            <cylinderGeometry args={[9.6, 10.2, 0.12, 36]} />
            <meshStandardMaterial map={textures.stone} color="#e5dccb" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[3.4, 4.1, 48]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.terracotta} roughness={0.9} />
          </mesh>
          {/* Central planting bed + sculpture tree */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[2.1, 2.35, 0.52, 24]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.61, 0]} receiveShadow>
            <cylinderGeometry args={[1.82, 1.82, 0.06, 20]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.moss} roughness={0.96} />
          </mesh>
          {/* Hero courtyard tree */}
          <mesh position={[0, 2.1, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.42, 3.2, 10]} />
            <meshStandardMaterial color="#674b34" roughness={0.95} />
          </mesh>
          <mesh position={[0, 4.5, 0]} castShadow>
            <icosahedronGeometry args={[2.45, 2]} />
            <meshStandardMaterial color="#587a4e" roughness={0.88} />
          </mesh>
          <mesh position={[1.45, 3.95, 0.85]} castShadow>
            <icosahedronGeometry args={[1.55, 2]} />
            <meshStandardMaterial color="#70905d" roughness={0.88} />
          </mesh>
          <mesh position={[-1.35, 4.05, -0.75]} castShadow>
            <icosahedronGeometry args={[1.48, 2]} />
            <meshStandardMaterial color="#4b6c44" roughness={0.88} />
          </mesh>
          {/* Warm oak circular benches */}
          {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((ang, i) => (
            <group key={i} rotation={[0, ang + 0.4, 0]}>
              <mesh position={[0, 0.42, 7.6]} castShadow receiveShadow>
                <boxGeometry args={[3.4, 0.14, 0.72]} />
                <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.oak} roughness={0.8} />
              </mesh>
              <mesh position={[-1.3, 0.2, 7.6]} castShadow>
                <boxGeometry args={[0.18, 0.4, 0.56]} />
                <meshStandardMaterial color={CAMPUS_PALETTE.stoneDark} roughness={0.9} />
              </mesh>
              <mesh position={[1.3, 0.2, 7.6]} castShadow>
                <boxGeometry args={[0.18, 0.4, 0.56]} />
                <meshStandardMaterial color={CAMPUS_PALETTE.stoneDark} roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'auditorium':
      return (
        <group>
          {/* Stepped limestone terrace */}
          <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[6.8, 7.4, 0.48, 28]} />
            <meshStandardMaterial map={textures.stone} color={CAMPUS_PALETTE.sand} roughness={0.9} />
          </mesh>
          {/* Main curved hall volume */}
          <mesh position={[0, 2.75, -0.4]} castShadow receiveShadow>
            <cylinderGeometry args={[5.5, 5.8, 4.6, 24]} />
            <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivory} roughness={0.85} />
          </mesh>
          {/* Sculptural ribbed timber roof */}
          <mesh position={[0, 5.25, -0.4]} castShadow receiveShadow>
            <cylinderGeometry args={[6.3, 6.1, 0.55, 24]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.cedar} roughness={0.76} />
          </mesh>
          <mesh position={[0, 5.95, -0.4]} castShadow>
            <cylinderGeometry args={[4.4, 5.8, 0.9, 24]} />
            <meshStandardMaterial map={textures.terracotta} color={CAMPUS_PALETTE.terracotta} roughness={0.82} />
          </mesh>
          {/* Grand front glass entrance portico */}
          <mesh position={[0, 2.1, 4.9]} castShadow>
            <boxGeometry args={[4.6, 3.6, 1.8]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.ivoryWarm} roughness={0.84} />
          </mesh>
          <InteractiveDoor position={[0, 0.48, 5.82]} isOpen={isActive} width={2.8} height={2.9} />
          <WarmWindow position={[-3.3, 3.1, 4.2]} rotation={[0, -0.55, 0]} size={[1.8, 2.1]} glow={glow} />
          <WarmWindow position={[3.3, 3.1, 4.2]} rotation={[0, 0.55, 0]} size={[1.8, 2.1]} glow={glow} />
          <Text position={[0, 4.35, 5.1]} fontSize={0.44} color={CAMPUS_PALETTE.forestDeep} anchorX="center">
            INSPIRETALK
          </Text>
        </group>
      );

    case 'domed-pavilion':
      return (
        <group>
          <mesh position={[0, 0.2, 0]} receiveShadow>
            <cylinderGeometry args={[6.2, 6.6, 0.4, 28]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.sand} roughness={0.9} />
          </mesh>
          {/* Classical colonnade ring */}
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(a) * 4.4, 2.2, Math.sin(a) * 4.4]} castShadow>
                <cylinderGeometry args={[0.24, 0.28, 3.8, 12]} />
                <meshStandardMaterial color={CAMPUS_PALETTE.ivory} roughness={0.82} />
              </mesh>
            );
          })}
          {/* Upper entablature ring & warm ribbed dome */}
          <mesh position={[0, 4.2, 0]} castShadow>
            <cylinderGeometry args={[5.0, 4.8, 0.55, 24]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.84} />
          </mesh>
          <mesh position={[0, 4.45, 0]} castShadow>
            <sphereGeometry args={[4.4, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color="#8fa8a2" roughness={0.38} metalness={0.25} />
          </mesh>
          <mesh position={[0, 9.0, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.35, 0.85, 8]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.72} roughness={0.28} />
          </mesh>
          {/* Sculpted brass-and-wood terrestrial globe centerpiece */}
          <mesh position={[0, 0.95, 0]} castShadow>
            <cylinderGeometry args={[0.9, 1.15, 1.1, 16]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.88} />
          </mesh>
          <mesh ref={globeRef} position={[0, 2.35, 0]} castShadow>
            <sphereGeometry args={[1.05, 22, 18]} />
            <meshStandardMaterial color="#3c6662" roughness={0.42} metalness={0.22} />
          </mesh>
          <mesh position={[0, 2.35, 0]} rotation={[0.35, 0, 0.3]}>
            <torusGeometry args={[1.28, 0.045, 8, 36]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.78} roughness={0.25} />
          </mesh>
        </group>
      );

    case 'civic-hall':
      return (
        <group>
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[13.6, 0.7, 8.8]} />
            <meshStandardMaterial map={textures.stone} color={CAMPUS_PALETTE.limestone} roughness={0.9} />
          </mesh>
          <mesh position={[0, 3.4, -0.6]} castShadow receiveShadow>
            <boxGeometry args={[11.2, 5.4, 5.8]} />
            <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivory} roughness={0.84} />
          </mesh>
          {/* Classical portico columns */}
          {[-4.8, -3.2, -1.6, 1.6, 3.2, 4.8].map((x, i) => (
            <mesh key={i} position={[x, 3.1, 3.1]} castShadow>
              <cylinderGeometry args={[0.28, 0.32, 4.8, 12]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.ivoryWarm} roughness={0.8} />
            </mesh>
          ))}
          {/* Pediment & terracotta hip roof */}
          <mesh position={[0, 6.25, 0.6]} castShadow>
            <boxGeometry args={[12.8, 0.65, 7.6]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.85} />
          </mesh>
          <mesh position={[0, 7.25, -0.6]} castShadow>
            <coneGeometry args={[7.4, 2.2, 4]} />
            <meshStandardMaterial map={textures.terracotta} color={CAMPUS_PALETTE.forest} roughness={0.72} />
          </mesh>
          <InteractiveDoor position={[0, 0.7, 2.32]} isOpen={isActive} width={2.6} height={3.2} color={CAMPUS_PALETTE.forestDeep} />
          <Text position={[0, 6.26, 4.44]} fontSize={0.36} letterSpacing={0.12} color={CAMPUS_PALETTE.forestDeep} anchorX="center">
            GOVERNANCE HALL
          </Text>
        </group>
      );

    case 'streak-arena':
      return (
        <group>
          {/* Elevated stepped stone island */}
          <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[7.8, 8.6, 0.76, 8]} />
            <meshStandardMaterial map={textures.stone} color="#cbc2b2" roughness={0.92} />
          </mesh>
          <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[6.1, 6.6, 0.56, 8]} />
            <meshStandardMaterial color="#dfd4c0" roughness={0.9} />
          </mesh>
          {/* Architectural schema grid of unclaimed stone/terracotta plinths */}
          {[-2, -1, 0, 1, 2].map((gx) =>
            [-2, -1, 0, 1, 2].map((gz) => {
              const dist = Math.hypot(gx, gz);
              if (dist > 2.45) return null;
              const h = 0.45 + Math.max(0, 2.4 - dist) * 0.42;
              const isCenter = gx === 0 && gz === 0;
              return (
                <mesh key={`${gx}-${gz}`} position={[gx * 1.32, 1.28 + h * 0.5, gz * 1.32]} castShadow receiveShadow>
                  <boxGeometry args={[1.12, h, 1.12]} />
                  <meshStandardMaterial
                    color={isCenter ? CAMPUS_PALETTE.gold : (gx + gz) % 2 === 0 ? '#d8ccb7' : '#8da385'}
                    roughness={0.78}
                  />
                </mesh>
              );
            })
          )}
          {/* Minimalist bronze monument crown at center */}
          <mesh position={[0, 3.65, 0]} castShadow>
            <octahedronGeometry args={[0.58, 0]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.68} roughness={0.28} />
          </mesh>
          {/* Subtle perimeter torch pillars */}
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + 0.4;
            return (
              <mesh key={i} position={[Math.cos(a) * 5.8, 2.1, Math.sin(a) * 5.8]} castShadow>
                <cylinderGeometry args={[0.18, 0.24, 1.9, 6]} />
                <meshStandardMaterial color={CAMPUS_PALETTE.terracottaDark} roughness={0.85} />
              </mesh>
            );
          })}
        </group>
      );

    case 'octagon-studio':
      return (
        <group>
          <mesh position={[0, 0.18, 0]} receiveShadow>
            <cylinderGeometry args={[5.2, 5.6, 0.36, 8]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.sand} roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.35, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[3.9, 4.1, 4.0, 8]} />
            <meshStandardMaterial map={textures.wood} color="#b48758" roughness={0.78} />
          </mesh>
          <mesh position={[0, 4.85, 0]} castShadow>
            <coneGeometry args={[4.85, 1.8, 8]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.forest} roughness={0.78} />
          </mesh>
          {/* Outdoor impromptu speaking deck */}
          <mesh position={[0, 0.2, 4.8]} castShadow receiveShadow>
            <boxGeometry args={[4.2, 0.4, 2.4]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.oak} roughness={0.8} />
          </mesh>
          {/* Brass microphone stand on deck */}
          <mesh position={[0, 1.05, 5.2]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 1.3, 6]} />
            <meshStandardMaterial color="#3c3a37" metalness={0.6} roughness={0.35} />
          </mesh>
          <InteractiveDoor position={[0, 0.36, 3.85]} isOpen={isActive} width={1.8} height={2.4} />
          <WarmWindow position={[-2.9, 2.5, 2.6]} rotation={[0, -0.78, 0]} size={[1.4, 1.7]} glow={glow} />
          <WarmWindow position={[2.9, 2.5, 2.6]} rotation={[0, 0.78, 0]} size={[1.4, 1.7]} glow={glow} />
        </group>
      );

    case 'market-square':
      return (
        <group>
          <mesh position={[0, 0.06, 0]} receiveShadow>
            <boxGeometry args={[12.4, 0.12, 10.6]} />
            <meshStandardMaterial map={textures.stone} color="#dfd4c0" roughness={0.92} />
          </mesh>
          {/* 4 open timber-and-canvas opportunity booths */}
          {[
            [-3.4, -2.4, 0.1],
            [3.4, -2.4, -0.1],
            [-3.4, 2.6, 0.05],
            [3.4, 2.6, -0.05],
          ].map(([x, z, r], i) => (
            <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}>
              <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.2, 0.96, 1.4]} />
                <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.oak} roughness={0.8} />
              </mesh>
              {[-1.4, 1.4].map((px) => (
                <mesh key={px} position={[px, 1.5, 0]} castShadow>
                  <boxGeometry args={[0.14, 2.9, 0.14]} />
                  <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.8} />
                </mesh>
              ))}
              <mesh position={[0, 2.9, 0]} rotation={[0.18, 0, 0]} castShadow>
                <boxGeometry args={[3.6, 0.12, 2.4]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#f4ede1' : '#d99b42'}
                  roughness={0.85}
                />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'startup-cluster':
      return (
        <group>
          <mesh position={[0, 0.08, 0]} receiveShadow>
            <boxGeometry args={[14.2, 0.16, 10.6]} />
            <meshStandardMaterial map={textures.stone} color="#d9cfbc" roughness={0.92} />
          </mesh>
          {/* Left tall timber studio */}
          <group position={[-3.8, 0, -1.2]}>
            <mesh position={[0, 2.6, 0]} castShadow receiveShadow>
              <boxGeometry args={[4.4, 5.2, 4.6]} />
              <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivory} roughness={0.84} />
            </mesh>
            <mesh position={[0, 5.38, 0]} castShadow>
              <boxGeometry args={[4.9, 0.36, 5.1]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.forest} roughness={0.78} />
            </mesh>
            <WarmWindow position={[0, 3.6, 2.32]} size={[2.6, 1.6]} glow={glow} />
            <InteractiveDoor position={[0, 0.16, 2.32]} isOpen={isActive} width={1.7} height={2.3} />
          </group>
          {/* Center stepped pavilion */}
          <group position={[0.6, 0, -1.6]}>
            <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
              <boxGeometry args={[4.2, 3.8, 4.4]} />
              <meshStandardMaterial map={textures.wood} color="#b98b5b" roughness={0.78} />
            </mesh>
            <mesh position={[0, 3.95, 0]} castShadow>
              <boxGeometry args={[4.7, 0.32, 4.9]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.terracotta} roughness={0.82} />
            </mesh>
            <WarmWindow position={[0, 2.5, 2.22]} size={[2.8, 1.4]} glow={glow} />
          </group>
          {/* Right pitch studio */}
          <group position={[4.7, 0, 0.4]}>
            <mesh position={[0, 1.7, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.4, 3.4, 3.8]} />
              <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivoryWarm} roughness={0.85} />
            </mesh>
            <mesh position={[0, 3.55, 0]} castShadow>
              <boxGeometry args={[3.9, 0.3, 4.3]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.roofSlate} roughness={0.8} />
            </mesh>
            <WarmWindow position={[0, 1.9, 1.92]} size={[2.0, 1.5]} glow={glow} />
          </group>
          {/* Shared outdoor wooden pitch deck */}
          <mesh position={[0, 0.24, 3.4]} castShadow receiveShadow>
            <boxGeometry args={[7.4, 0.28, 2.8]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.oak} roughness={0.82} />
          </mesh>
        </group>
      );

    case 'college-quad':
      return (
        <group>
          <mesh position={[0, 0.08, 0]} receiveShadow>
            <boxGeometry args={[12.8, 0.16, 11.4]} />
            <meshStandardMaterial map={textures.stone} color="#dfd5c3" roughness={0.92} />
          </mesh>
          {/* Clocktower gateway */}
          <group position={[0, 0, -2.6]}>
            <mesh position={[0, 4.4, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.2, 8.8, 3.2]} />
              <meshStandardMaterial map={textures.plaster} color="#e8decb" roughness={0.84} />
            </mesh>
            <mesh position={[0, 9.7, 0]} castShadow>
              <coneGeometry args={[2.35, 2.2, 4]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.terracotta} roughness={0.8} />
            </mesh>
            {/* Clock face */}
            <mesh position={[0, 6.8, 1.64]}>
              <circleGeometry args={[0.72, 24]} />
              <meshStandardMaterial color="#fbf6ea" emissive="#f1ba68" emissiveIntensity={glow * 0.6} />
            </mesh>
            <InteractiveDoor position={[0, 0.16, 1.62]} isOpen={isActive} width={1.8} height={2.6} />
          </group>
          {/* Flanking collegiate wings */}
          {[-4.4, 4.4].map((x, i) => (
            <group key={i} position={[x, 0, 1.0]}>
              <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.2, 3.7, 6.2]} />
                <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivory} roughness={0.85} />
              </mesh>
              <mesh position={[0, 4.1, 0]} castShadow>
                <coneGeometry args={[3.8, 1.6, 4]} />
                <meshStandardMaterial map={textures.terracotta} color={CAMPUS_PALETTE.terracottaDark} roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'garden-circle':
      return (
        <group>
          {/* Reflective tranquil pond */}
          <mesh position={[0, 0.04, 0]} receiveShadow>
            <cylinderGeometry args={[4.4, 4.7, 0.14, 28]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[3.8, 28]} />
            <meshStandardMaterial color="#5e8a87" roughness={0.14} metalness={0.32} />
          </mesh>
          {/* Wooden crescent benches */}
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + 0.3;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 5.2, 0.38, Math.sin(a) * 5.2]}
                rotation={[0, -a + Math.PI / 2, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[2.6, 0.16, 0.68]} />
                <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.oak} roughness={0.82} />
              </mesh>
            );
          })}
          {/* Timber pergola arch */}
          <mesh position={[0, 3.1, -5.2]} castShadow>
            <boxGeometry args={[5.4, 0.3, 1.2]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.cedar} roughness={0.8} />
          </mesh>
          {[-2.3, 2.3].map((x) => (
            <mesh key={x} position={[x, 1.55, -5.2]} castShadow>
              <boxGeometry args={[0.22, 3.1, 0.22]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.82} />
            </mesh>
          ))}
        </group>
      );

    case 'assembly-yard':
      return (
        <group>
          <mesh position={[0, 0.1, 0]} receiveShadow>
            <boxGeometry args={[10.4, 0.2, 7.8]} />
            <meshStandardMaterial map={textures.stone} color="#d6ccb9" roughness={0.92} />
          </mesh>
          {/* Open timber frame pavilion */}
          {[-4.2, 0, 4.2].map((x) =>
            [-2.8, 2.8].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, 2.1, z]} castShadow>
                <boxGeometry args={[0.28, 4.2, 0.28]} />
                <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.82} />
              </mesh>
            ))
          )}
          <mesh position={[0, 4.28, 0]} castShadow>
            <boxGeometry args={[9.4, 0.28, 6.8]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.oak} roughness={0.78} />
          </mesh>
          {/* Modular assembling wooden structure inside */}
          <mesh position={[-1.4, 0.9, 0]} castShadow>
            <boxGeometry args={[2.0, 1.4, 2.0]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.terracotta} roughness={0.82} />
          </mesh>
          <mesh position={[1.2, 1.5, 0.2]} castShadow>
            <boxGeometry args={[1.6, 2.6, 1.6]} />
            <meshStandardMaterial color="#7a9171" roughness={0.82} />
          </mesh>
          <mesh position={[0, 2.2, -0.6]} castShadow>
            <boxGeometry args={[3.2, 0.35, 1.4]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.gold} roughness={0.74} />
          </mesh>
        </group>
      );

    case 'impact-terrace':
      return (
        <group>
          {/* Three gentle stone garden terraces */}
          <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
            <boxGeometry args={[11.2, 0.5, 8.6]} />
            <meshStandardMaterial color="#96ad7c" roughness={0.95} />
          </mesh>
          <mesh position={[-1.0, 0.72, -0.8]} receiveShadow castShadow>
            <boxGeometry args={[7.8, 0.55, 5.8]} />
            <meshStandardMaterial color="#7e9968" roughness={0.95} />
          </mesh>
          {/* Glass community greenhouse */}
          <group position={[0.4, 1.0, -0.8]}>
            <mesh position={[0, 1.4, 0]} castShadow>
              <boxGeometry args={[4.6, 2.6, 3.2]} />
              <meshStandardMaterial color="#cfe0d8" transparent opacity={0.72} roughness={0.2} metalness={0.1} />
            </mesh>
            <mesh position={[0, 2.9, 0]} rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[2.8, 1.1, 4]} />
              <meshStandardMaterial color={CAMPUS_PALETTE.forest} roughness={0.72} />
            </mesh>
          </group>
        </group>
      );

    case 'zen-pavilion':
      return (
        <group>
          <mesh position={[0, 0.16, 0]} receiveShadow>
            <boxGeometry args={[9.4, 0.32, 7.2]} />
            <meshStandardMaterial map={textures.stone} color="#d6cdbd" roughness={0.92} />
          </mesh>
          <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
            <boxGeometry args={[7.2, 3.2, 5.2]} />
            <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivory} roughness={0.85} />
          </mesh>
          {/* Wide overhanging cedar eaves */}
          <mesh position={[0, 3.7, 0]} castShadow>
            <boxGeometry args={[10.4, 0.28, 8.2]} />
            <meshStandardMaterial map={textures.wood} color={CAMPUS_PALETTE.cedar} roughness={0.78} />
          </mesh>
          <mesh position={[0, 4.35, 0]} castShadow>
            <coneGeometry args={[6.4, 1.3, 4]} />
            <meshStandardMaterial color="#586658" roughness={0.82} />
          </mesh>
          <WarmWindow position={[-2.1, 1.9, 2.62]} size={[1.8, 1.9]} glow={glow} />
          <WarmWindow position={[2.1, 1.9, 2.62]} size={[1.8, 1.9]} glow={glow} />
          <InteractiveDoor position={[0, 0.32, 2.62]} isOpen={isActive} width={1.8} height={2.3} />
        </group>
      );

    case 'library':
      return (
        <group>
          <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
            <boxGeometry args={[11.2, 0.5, 7.8]} />
            <meshStandardMaterial map={textures.stone} color={CAMPUS_PALETTE.limestone} roughness={0.92} />
          </mesh>
          <mesh position={[0, 2.9, 0]} castShadow receiveShadow>
            <boxGeometry args={[9.4, 4.8, 6.0]} />
            <meshStandardMaterial map={textures.plaster} color={CAMPUS_PALETTE.ivoryWarm} roughness={0.86} />
          </mesh>
          <mesh position={[0, 5.55, 0]} castShadow>
            <boxGeometry args={[10.2, 0.5, 6.8]} />
            <meshStandardMaterial map={textures.terracotta} color="#635a50" roughness={0.84} />
          </mesh>
          {[-3.0, -1.0, 1.0, 3.0].map((x) => (
            <WarmWindow key={x} position={[x, 3.1, 3.02]} size={[1.1, 3.2]} glow={glow * 1.15} />
          ))}
          <InteractiveDoor position={[0, 0.5, 3.02]} isOpen={isActive} width={2.1} height={2.6} />
        </group>
      );

    case 'conservatory':
      return (
        <group>
          <mesh position={[0, 0.14, 0]} receiveShadow>
            <cylinderGeometry args={[4.4, 4.7, 0.28, 18]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.sand} roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.9, 0]} castShadow>
            <cylinderGeometry args={[3.4, 3.6, 3.2, 16]} />
            <meshStandardMaterial color="#dce8e2" transparent opacity={0.78} roughness={0.18} metalness={0.15} />
          </mesh>
          <mesh position={[0, 3.65, 0]} castShadow>
            <coneGeometry args={[3.9, 1.2, 16]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.forest} roughness={0.74} />
          </mesh>
          <InteractiveDoor position={[0, 0.28, 3.45]} isOpen={isActive} width={1.6} height={2.2} />
        </group>
      );

    default: {
      // Distinct variations for gable-house, modern-office, timber-warehouse, theatre, skylight-studio, sawtooth-workshop, gallery, schoolhouse
      const roofColor =
        archetype === 'modern-office' || archetype === 'gallery'
          ? '#4f5d57'
          : archetype === 'theatre'
          ? '#8c4939'
          : archetype === 'schoolhouse'
          ? '#5e7954'
          : CAMPUS_PALETTE.terracotta;
      const wallColor =
        archetype === 'timber-warehouse'
          ? '#c7ab89'
          : archetype === 'gallery'
          ? '#efe9de'
          : CAMPUS_PALETTE.ivory;
      const width = archetype === 'gallery' || archetype === 'timber-warehouse' ? 9.8 : 7.8;
      const height = archetype === 'modern-office' ? 5.2 : 3.8;
      const depth = archetype === 'gallery' ? 4.8 : 5.8;

      return (
        <group>
          <mesh position={[0, 0.14, 0]} receiveShadow>
            <boxGeometry args={[width + 1.8, 0.28, depth + 2.0]} />
            <meshStandardMaterial map={textures.stone} color={CAMPUS_PALETTE.sand} roughness={0.92} />
          </mesh>
          <mesh position={[0, height * 0.5 + 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial map={textures.plaster} color={wallColor} roughness={0.85} />
          </mesh>
          {archetype === 'modern-office' || archetype === 'gallery' ? (
            <mesh position={[0, height + 0.36, 0]} castShadow>
              <boxGeometry args={[width + 0.7, 0.38, depth + 0.7]} />
              <meshStandardMaterial color={roofColor} roughness={0.78} />
            </mesh>
          ) : archetype === 'sawtooth-workshop' ? (
            <group position={[0, height + 0.2, 0]}>
              {[-2.2, 0, 2.2].map((x) => (
                <mesh key={x} position={[x, 0.55, 0]} rotation={[0, 0, 0.28]} castShadow>
                  <boxGeometry args={[2.3, 0.9, depth + 0.4]} />
                  <meshStandardMaterial map={textures.terracotta} color={CAMPUS_PALETTE.terracotta} roughness={0.82} />
                </mesh>
              ))}
            </group>
          ) : (
            <mesh position={[0, height + 1.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[Math.max(width, depth) * 0.64, 1.9, 4]} />
              <meshStandardMaterial map={textures.terracotta} color={roofColor} roughness={0.82} />
            </mesh>
          )}
          <WarmWindow position={[-width * 0.3, height * 0.55, depth * 0.5 + 0.02]} size={[1.6, 1.6]} glow={glow} />
          <WarmWindow position={[width * 0.3, height * 0.55, depth * 0.5 + 0.02]} size={[1.6, 1.6]} glow={glow} />
          <WarmWindow position={[-width * 0.3, height * 0.55, -depth * 0.5 - 0.02]} rotation={[0, Math.PI, 0]} size={[1.6, 1.6]} glow={glow} />
          <WarmWindow position={[width * 0.3, height * 0.55, -depth * 0.5 - 0.02]} rotation={[0, Math.PI, 0]} size={[1.6, 1.6]} glow={glow} />
          <WarmWindow position={[-width * 0.5 - 0.02, height * 0.55, 0]} rotation={[0, -Math.PI / 2, 0]} size={[1.8, 1.5]} glow={glow} />
          <WarmWindow position={[width * 0.5 + 0.02, height * 0.55, 0]} rotation={[0, Math.PI / 2, 0]} size={[1.8, 1.5]} glow={glow} />
          {archetype === 'modern-office' && (
            <WarmWindow position={[0, height * 0.78, depth * 0.5 + 0.02]} size={[4.2, 1.3]} glow={glow} />
          )}
          <InteractiveDoor position={[0, 0.28, depth * 0.5 + 0.02]} isOpen={isActive} width={1.9} height={2.4} />
        </group>
      );
    }
  }
}

export default function InteractiveBuilding({
  location,
  textures,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  showLabel,
  isFocusedStop,
  timeOfDay,
}) {
  const groupRef = useRef();
  const [localHover, setLocalHover] = useState(false);
  const active = isSelected || isHovered || localHover;
  const glow = timeOfDay === 'evening' ? 1.15 : timeOfDay === 'golden' ? 0.52 : 0.16;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = active ? 1.018 : 1.0;
    const s = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * Math.min(1, delta * 8);
    groupRef.current.scale.set(s, s, s);
  });

  const pinHeight =
    location.archetype === 'civic-hall' || location.archetype === 'domed-pavilion' || location.archetype === 'college-quad'
      ? 7.8
      : location.archetype === 'auditorium' || location.archetype === 'gateway'
      ? 6.4
      : location.archetype === 'courtyard' || location.archetype === 'garden-circle'
      ? 4.6
      : 5.2;

  return (
    <group
      position={location.position}
      rotation={[0, location.rotation || 0, 0]}
      name={`building-${location.id}`}
    >
      <group
        ref={groupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setLocalHover(true);
          onHover(location);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setLocalHover(false);
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(location);
        }}
      >
        <ArchitecturalBody
          archetype={location.archetype}
          textures={textures}
          isActive={isSelected || localHover}
          glow={glow}
        />

        {/* Subtle warm base ring indicator when hovered or selected */}
        {(active || isSelected) && (
          <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[location.radius * 0.92, location.radius * 1.0, 48]} />
            <meshBasicMaterial
              color={isSelected ? CAMPUS_PALETTE.gold : CAMPUS_PALETTE.forest}
              transparent
              opacity={isSelected ? 0.65 : 0.35}
            />
          </mesh>
        )}
      </group>

      {(showLabel || isFocusedStop || isSelected || isHovered) && (
        <Html position={[0, pinHeight, 0]} zIndexRange={[8, 0]} center>
          <div
            className="spatial-pin"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(location);
            }}
          >
            <span className={`spatial-pin-pill ${isSelected ? 'active' : isFocusedStop ? 'highlighted' : ''}`}>
              <span>{location.shortLabel}</span>
              {(isFocusedStop || isSelected || isHovered) && ACTION_HINTS[location.id] && (
                <span className="spatial-pin-sub">{ACTION_HINTS[location.id]} →</span>
              )}
            </span>
            <span className="spatial-pin-stem" />
            <span className="spatial-pin-dot" />
          </div>
        </Html>
      )}
    </group>
  );
}
