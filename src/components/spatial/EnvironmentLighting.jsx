import React from 'react';
import { Sky } from '@react-three/drei';

/**
 * Dynamic atmospheric lighting calibrated for organic daylight, golden hour,
 * and warm lantern-lit evening. Never dark neon or sci-fi.
 */

const PRESETS = {
  morning: {
    bg: '#dfe7e2',
    fog: '#e4e9e2',
    fogNear: 56,
    fogFar: 175,
    sunColor: '#fff1d6',
    sunIntensity: 2.35,
    sunPos: [48, 56, 38],
    hemiSky: '#cfe2eb',
    hemiGround: '#7e7d5d',
    hemiIntensity: 0.92,
    fillColor: '#dce8f0',
    fillIntensity: 0.42,
    skyPos: [80, 42, 60],
    turbidity: 4.5,
    rayleigh: 1.2,
  },
  golden: {
    bg: '#ecd5b8',
    fog: '#edd3b2',
    fogNear: 50,
    fogFar: 165,
    sunColor: '#ffbe73',
    sunIntensity: 2.5,
    sunPos: [65, 22, 24],
    hemiSky: '#f4c79a',
    hemiGround: '#6c5840',
    hemiIntensity: 0.84,
    fillColor: '#a6b8cc',
    fillIntensity: 0.38,
    skyPos: [95, 11, 28],
    turbidity: 7.5,
    rayleigh: 2.4,
  },
  evening: {
    bg: '#2c3d48',
    fog: '#32444f',
    fogNear: 46,
    fogFar: 150,
    sunColor: '#c9d7ef',
    sunIntensity: 0.95,
    sunPos: [-40, 38, -28],
    hemiSky: '#4e6980',
    hemiGround: '#3d372f',
    hemiIntensity: 0.62,
    fillColor: '#f1b668',
    fillIntensity: 0.42,
    skyPos: [90, -2, 20],
    turbidity: 10,
    rayleigh: 0.5,
  },
};

export default function EnvironmentLighting({ timeOfDay = 'morning' }) {
  const p = PRESETS[timeOfDay] || PRESETS.morning;

  return (
    <group>
      <color attach="background" args={[p.bg]} />
      <fog attach="fog" args={[p.fog, p.fogNear, p.fogFar]} />

      <Sky
        distance={450}
        sunPosition={p.skyPos}
        turbidity={p.turbidity}
        rayleigh={p.rayleigh}
        mieCoefficient={0.005}
        mieDirectionalG={0.82}
      />

      <hemisphereLight args={[p.hemiSky, p.hemiGround, p.hemiIntensity]} />

      <directionalLight
        castShadow
        position={p.sunPos}
        intensity={p.sunIntensity}
        color={p.sunColor}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-66}
        shadow-camera-right={66}
        shadow-camera-top={66}
        shadow-camera-bottom={-66}
        shadow-camera-near={8}
        shadow-camera-far={185}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />

      <directionalLight position={[-38, 26, -34]} intensity={p.fillIntensity} color={p.fillColor} />
    </group>
  );
}
