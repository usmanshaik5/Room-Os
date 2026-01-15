"use client";

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRoom } from './RoomContext';
import * as THREE from 'three';

export function Lighting() {
  const { mood, isLightOn, isCurtainOpen } = useRoom();
  const lightRef = useRef<THREE.PointLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);

  useFrame((state, delta) => {
    if (!lightRef.current || !ambientRef.current || !spotLightRef.current) return;

    // Mood based colors and intensities
    let targetIntensity = isLightOn ? 1.5 : 0.05;
    let targetColor = new THREE.Color('#ffffff');
    let ambientIntensity = 0.4;

    switch (mood) {
      case 'relaxed':
        targetColor.set('#ffbb77');
        targetIntensity = isLightOn ? 1.2 : 0.05;
        ambientIntensity = 0.5;
        break;
      case 'stressed':
        targetColor.set('#ff5555');
        targetIntensity = isLightOn ? 2.5 : 0.1;
        ambientIntensity = 0.2;
        break;
      case 'focused':
        targetColor.set('#77aaff');
        targetIntensity = isLightOn ? 3.0 : 0.1;
        ambientIntensity = 0.4;
        break;
      case 'tired':
        targetColor.set('#332211');
        targetIntensity = isLightOn ? 0.4 : 0.02;
        ambientIntensity = 0.1;
        break;
    }

    if (isCurtainOpen) ambientIntensity += 0.3;

    // Smooth transitions
    lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, targetIntensity, delta * 2);
    lightRef.current.color.lerp(targetColor, delta * 2);
    ambientRef.current.intensity = THREE.MathUtils.lerp(ambientRef.current.intensity, ambientIntensity, delta * 2);
    
    // SpotLight transition
    const targetSpotIntensity = isCurtainOpen ? 3 : 0;
    spotLightRef.current.intensity = THREE.MathUtils.lerp(spotLightRef.current.intensity, targetSpotIntensity, delta * 2);
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.4} />
      <pointLight
        ref={lightRef}
        position={[0, 4, 0]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
      />
      <spotLight
        ref={spotLightRef}
        position={[0, 4, -5]}
        target-position={[0, 0, -5]}
        angle={0.6}
        penumbra={1}
        intensity={0}
        color="#ffffff"
        castShadow
      />
    </>
  );
}
