import React, { useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMPUS_LOCATIONS } from '../../data/campusData';
import { createCampusTextures } from '../../utils/proceduralTextures';
import CampusLandscape from '../environments/CampusLandscape';
import InteractiveBuilding from '../environments/BuildingArchetypes';
import CampusCharacters from '../characters/CampusCharacters';
import SpatialMediaWalls from '../environments/SpatialMediaWalls';
import EnvironmentLighting from './EnvironmentLighting';
import CameraRig from './CameraRig';

function CampusSceneContent({
  activeView,
  selectedLocation,
  hoveredLocation,
  onSelectLocation,
  onHoverLocation,
  onOpenFeature,
  showLabels,
  focusedIds,
  timeOfDay,
  isHeroOverview,
  reducedMotion,
  onUserInteract,
  onSceneReady,
}) {
  const textures = useMemo(() => createCampusTextures(), []);

  useEffect(() => {
    if (onSceneReady) onSceneReady();
    return () => {
      Object.values(textures).forEach((t) => t.dispose && t.dispose());
    };
  }, [textures, onSceneReady]);

  return (
    <>
      <EnvironmentLighting timeOfDay={timeOfDay} />

      <CampusLandscape
        locations={CAMPUS_LOCATIONS}
        textures={textures}
        timeOfDay={timeOfDay}
        reducedMotion={reducedMotion}
      />

      <group name="campus-buildings">
        {CAMPUS_LOCATIONS.map((loc) => (
          <InteractiveBuilding
            key={loc.id}
            location={loc}
            textures={textures}
            isSelected={selectedLocation?.id === loc.id}
            isHovered={hoveredLocation?.id === loc.id}
            onSelect={onSelectLocation}
            onHover={onHoverLocation}
            showLabel={showLabels}
            isFocusedStop={Boolean(focusedIds?.includes(loc.id))}
            timeOfDay={timeOfDay}
          />
        ))}
      </group>

      <CampusCharacters onSelectLocation={onSelectLocation} reducedMotion={reducedMotion} />

      <SpatialMediaWalls
        onOpenFeature={onOpenFeature}
        onSelectLocation={onSelectLocation}
        showMediaWalls={!isHeroOverview}
      />

      <CameraRig
        activeView={activeView}
        isHeroOverview={isHeroOverview}
        reducedMotion={reducedMotion}
        onUserInteract={onUserInteract}
      />
    </>
  );
}

export default function SpatialWorld(props) {
  return (
    <div className="canvas-layer" aria-label="Interactive 3D InteractUp Campus">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 34, 62], fov: 40, near: 0.4, far: 360 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
          powerPreference: 'high-performance',
        }}
        onPointerMissed={() => {
          if (props.onBackgroundClick) props.onBackgroundClick();
        }}
      >
        <CampusSceneContent {...props} />
      </Canvas>
    </div>
  );
}
