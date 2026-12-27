import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';

/**
 * Cinematic camera controller inspired by Lusion:
 * - Smooth GSAP transitions when traveling between campus locations or journey stops
 * - Gentle cursor-parallax breathing while in the Hero overview
 * - User orbit/zoom always cancels the active tween cleanly so the user retains control
 */

export default function CameraRig({
  activeView,
  isHeroOverview,
  reducedMotion,
  onUserInteract,
}) {
  const { camera, pointer } = useThree();
  const controlsRef = useRef();
  const tweenRef = useRef(null);
  const targetVec = useRef({ x: 0, y: 1.5, z: -2 });
  const isAnimating = useRef(false);

  // Smooth fly-through when activeView changes
  useEffect(() => {
    if (!activeView || !controlsRef.current) return;
    const [px, py, pz] = activeView.position;
    const [tx, ty, tz] = activeView.target;

    if (tweenRef.current) tweenRef.current.kill();

    if (reducedMotion) {
      camera.position.set(px, py, pz);
      controlsRef.current.target.set(tx, ty, tz);
      controlsRef.current.update();
      return;
    }

    isAnimating.current = true;
    const ctrl = controlsRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    tl.to(
      camera.position,
      {
        x: px,
        y: py,
        z: pz,
        duration: 1.65,
        ease: 'power3.inOut',
      },
      0
    ).to(
      ctrl.target,
      {
        x: tx,
        y: ty,
        z: tz,
        duration: 1.65,
        ease: 'power3.inOut',
        onUpdate: () => {
          ctrl.update();
        },
      },
      0
    );

    tweenRef.current = tl;
  }, [activeView, camera, reducedMotion]);

  // Subtle hero cursor-driven parallax when idle on aerial view
  useFrame(() => {
    if (!isHeroOverview || reducedMotion || isAnimating.current || !controlsRef.current) return;
    const ctrl = controlsRef.current;
    const desiredX = pointer.x * 2.8;
    const desiredY = 1.5 + pointer.y * 0.9;
    targetVec.current.x += (desiredX - targetVec.current.x) * 0.03;
    targetVec.current.y += (desiredY - targetVec.current.y) * 0.03;
    ctrl.target.x = targetVec.current.x;
    ctrl.target.y = targetVec.current.y;
    ctrl.update();
  });

  const handleStart = () => {
    if (tweenRef.current) {
      tweenRef.current.kill();
      isAnimating.current = false;
    }
    if (onUserInteract) onUserInteract();
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.055}
      minDistance={7}
      maxDistance={98}
      maxPolarAngle={Math.PI * 0.46}
      minPolarAngle={0.18}
      onStart={handleStart}
    />
  );
}
