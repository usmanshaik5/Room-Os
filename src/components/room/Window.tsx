"use client";

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRoom } from './RoomContext';
import * as THREE from 'three';

export function Window({ position }: { position: [number, number, number] }) {
  const { isCurtainOpen, toggleCurtain } = useRoom();
  const leftCurtainRef = useRef<THREE.Mesh>(null);
  const rightCurtainRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!leftCurtainRef.current || !rightCurtainRef.current) return;
    
    const targetXLeft = isCurtainOpen ? -1.8 : -0.75;
    const targetXRight = isCurtainOpen ? 1.8 : 0.75;
    const targetScale = isCurtainOpen ? 0.4 : 1;

    leftCurtainRef.current.position.x = THREE.MathUtils.lerp(leftCurtainRef.current.position.x, targetXLeft, delta * 2);
    rightCurtainRef.current.position.x = THREE.MathUtils.lerp(rightCurtainRef.current.position.x, targetXRight, delta * 2);
    
    leftCurtainRef.current.scale.x = THREE.MathUtils.lerp(leftCurtainRef.current.scale.x, targetScale, delta * 2);
    rightCurtainRef.current.scale.x = THREE.MathUtils.lerp(rightCurtainRef.current.scale.x, targetScale, delta * 2);
  });

  return (
    <group position={position}>
      {/* Window Frame */}
      <mesh receiveShadow>
        <boxGeometry args={[4, 3, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Glass (slightly blue/transparent) */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[3.8, 2.8]} />
        <meshStandardMaterial color="#add8e6" transparent opacity={0.3} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Curtains */}
      <group position={[0, 0, 0.2]}>
        <mesh 
          ref={leftCurtainRef} 
          position={[-0.75, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            toggleCurtain();
          }}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          castShadow
        >
          <boxGeometry args={[2, 3.5, 0.1]} />
          <meshStandardMaterial 
            color={hovered ? "#e0e0e0" : "#f5f5f5"} 
            roughness={1}
            emissive={hovered ? "#111111" : "#000000"}
          />
        </mesh>
        
        <mesh 
          ref={rightCurtainRef} 
          position={[0.75, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            toggleCurtain();
          }}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          castShadow
        >
          <boxGeometry args={[2, 3.5, 0.1]} />
          <meshStandardMaterial 
            color={hovered ? "#e0e0e0" : "#f5f5f5"} 
            roughness={1}
            emissive={hovered ? "#111111" : "#000000"}
          />
        </mesh>
      </group>
    </group>
  );
}
