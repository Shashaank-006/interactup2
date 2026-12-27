import React from 'react';
import { Html } from '@react-three/drei';
import { COMMITTEE_MEMBERS, INITIATIVE_MEDIA } from '../../data/interactupSiteData';
import { VERIFIED_PUBLIC_ARCHIVE } from '../../data/publicArchive';
import { CAMPUS_PALETTE, LOCATION_BY_ID } from '../../data/campusData';

/**
 * Physical timber-and-stone 3D exhibition easels & portrait monoliths displaying
 * real verified https://interactup.in/ photos directly inside the 3D campus.
 * Clicking any frame opens its matching modal or initiative drawer.
 */

function PortraitFrame3D({ position, rotationY = 0, image, title, subtitle, onClick }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Limestone plinth base */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.44, 0.55]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.limestone} roughness={0.88} />
      </mesh>
      {/* Oak upright frame backing */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <boxGeometry args={[1.48, 2.08, 0.14]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.76} />
      </mesh>
      {/* Warm bronze top cap */}
      <mesh position={[0, 2.55, 0]}>
        <boxGeometry args={[1.62, 0.08, 0.22]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.62} roughness={0.3} />
      </mesh>
      {/* Crisp HTML-in-3D portrait surface (avoids WebGL CORS taint on external PNGs) */}
      <Html position={[0, 1.48, 0.09]} transform distanceFactor={7.2} zIndexRange={[4, 0]}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
          style={{
            width: 112,
            border: '2px solid #dca044',
            borderRadius: 6,
            overflow: 'hidden',
            background: '#1e2a22',
            padding: 0,
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(0,0,0,0.32)',
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'center',
          }}
        >
          <img
            src={image}
            alt={title}
            loading="lazy"
            style={{ width: '100%', height: 118, objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
          />
          <div style={{ padding: '4px 5px', background: '#f6f0e5' }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#1e3527', lineHeight: 1.1 }}>{title}</div>
            {subtitle && (
              <div style={{ fontSize: 7.5, fontWeight: 700, color: '#b3623a', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 1 }}>
                {subtitle}
              </div>
            )}
          </div>
        </button>
      </Html>
    </group>
  );
}

export default function SpatialMediaWalls({ onOpenFeature, onSelectLocation, showMediaWalls }) {
  if (!showMediaWalls) return null;

  // 1. Leadership Portrait Colonnade in front of Governance Hall (real photo portraits only)
  const featuredLeaders = COMMITTEE_MEMBERS.filter((m) => m.image.includes('/committee/')).slice(0, 8);

  // 2. Courtyard Initiative Showcase Easels
  const featuredInitiatives = [
    { id: 'fluency-studio', label: 'Fluency Studio', sub: 'Speaker Booth', pos: [7.8, 0, 5.2], rot: -0.95 },
    { id: 'inspiretalk', label: 'InspireTalk', sub: 'Leader Series', pos: [8.8, 0, -2.5], rot: -1.42 },
    { id: 'startup-district', label: 'Start-Up Group', sub: 'Launchpad', pos: [-5.8, 0, -7.8], rot: 0.45 },
    { id: 'mind-nutrients', label: 'Mind Nutrients', sub: 'Peer Learning', pos: [-8.8, 0, -1.6], rot: 1.35 },
  ];

  // 3. Exhibition Gallery Outdoor Masterclass Monoliths
  const featuredTalks = VERIFIED_PUBLIC_ARCHIVE.filter((a) => a.type === 'image').slice(0, 4);

  return (
    <group name="spatial-media-walls">
      {/* Curved Leadership Portrait Colonnade in front of Governance Hall */}
      {featuredLeaders.map((m, i) => {
        const span = featuredLeaders.length - 1;
        const angle = -0.68 + (i / span) * 1.36;
        const r = 10.5;
        const x = Math.sin(angle) * r;
        const z = -54 + Math.cos(angle) * r;
        return (
          <PortraitFrame3D
            key={m.id}
            position={[x, 0, z]}
            rotationY={angle}
            image={m.image}
            title={m.name}
            subtitle={m.role}
            onClick={() => onOpenFeature('committee')}
          />
        );
      })}

      {/* Courtyard Initiative Easels */}
      {featuredInitiatives.map((item) => {
        const media = INITIATIVE_MEDIA[item.id];
        if (!media) return null;
        return (
          <PortraitFrame3D
            key={item.id}
            position={item.pos}
            rotationY={item.rot}
            image={media.image}
            title={item.label}
            subtitle={item.sub}
            onClick={() => onSelectLocation(LOCATION_BY_ID[item.id])}
          />
        );
      })}

      {/* Exhibition Gallery Outdoor Masterclass Monoliths */}
      {featuredTalks.map((talk, i) => (
        <PortraitFrame3D
          key={talk.id}
          position={[31.5 + i * 2.1, 0, -9.2 - i * 0.9]}
          rotationY={-0.65}
          image={talk.url}
          title={talk.title.replace(/^Leader Talk:\s*|^Inspire Talk:\s*/i, '')}
          subtitle={talk.tag}
          onClick={() => onOpenFeature('archive-gallery')}
        />
      ))}
    </group>
  );
}
