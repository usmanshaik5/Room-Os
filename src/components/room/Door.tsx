"use client";

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRoom } from './RoomContext';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

function NamePlate() {
  return (
    <group position={[0, 0.6, 0.06]}>
      <mesh castShadow>
        <boxGeometry args={[1.4, 0.45, 0.02]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.9} />
      </mesh>
      {/* Decorative border */}
      <mesh position={[0, 0, 0.011]}>
        <boxGeometry args={[1.35, 0.4, 0.005]} />
        <meshStandardMaterial color="#5d4037" />
      </mesh>
      <Text
        position={[0, 0, 0.015]}
        fontSize={0.14}
        color="#f5f5dc"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.2}
        textAlign="center"
      >
        Usman's House
      </Text>
    </group>
  );
}

export function Door({ position }: { position: [number, number, number] }) {
  const { isDoorOpen, toggleDoor } = useRoom();
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetRotation = isDoorOpen ? -Math.PI / 2 : 0;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, delta * 3);
  });

  return (
    <group position={position}>
      {/* Hinge Point */}
        <group ref={groupRef} position={[1.25, 0, 0]}>
          <mesh 
            position={[-1.25, 1.35, 0]} 
            onClick={(e) => {
              e.stopPropagation();
              toggleDoor();
            }}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            castShadow
          >
            <boxGeometry args={[2.5, 2.7, 0.1]} />
            <meshStandardMaterial 
              color={hovered ? "#d4d4d4" : "#c4c4c4"} 
              roughness={0.5}
              emissive={hovered ? "#222222" : "#000000"}
            />
            
              {/* Handle */}
              <mesh position={[-1, 0, 0.1]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
              </mesh>
              
              <NamePlate />
            </mesh>
        </group>
    </group>
  );
}
