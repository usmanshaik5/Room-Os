"use client";

import React, { useState } from 'react';
import { Text } from '@react-three/drei';
import { useRoom } from './RoomContext';

export function Structure() {
  // Trigger rebuild
  const { toggleLight, isLightOn } = useRoom();
  const [hovered, setHovered] = useState(false);

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#81ecec" roughness={0.8} /> {/* Robin Egg Blue */}
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#ffeaa7" roughness={1} /> {/* Warm Yellow */}
      </mesh>

      {/* Back Wall */}
      <group position={[0, 2.5, -5]}>
        <mesh receiveShadow>
          <boxGeometry args={[10, 5, 0.2]} />
          <meshStandardMaterial color="#fbcfd2" /> {/* Light Apricot */}
        </mesh>
      </group>

      {/* Front Wall (with door opening) */}
      <group position={[0, 2.5, 5]}>
        <group position={[-3.75, 0, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={[2.5, 5, 0.2]} />
            <meshStandardMaterial color="#fbcfd2" />
          </mesh>
        </group>
        <group position={[2.5, 0, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={[5, 5, 0.2]} />
            <meshStandardMaterial color="#fbcfd2" />
          </mesh>
        </group>
        <group position={[-1.25, 1.35, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={[2.5, 2.3, 0.2]} />
            <meshStandardMaterial color="#fbcfd2" />
          </mesh>
        </group>
      </group>

      {/* Steps/Elevated Area (Reading Nook) */}
      <group position={[-3.5, 0, -3.5]}>
        <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
          <boxGeometry args={[3, 0.2, 3]} />
          <meshStandardMaterial color="#d1ccc0" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.3, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.2, 0.2, 2.2]} />
          <meshStandardMaterial color="#c0b9a6" roughness={0.9} />
        </mesh>
        {/* Step ledge */}
        <mesh position={[0, 0.05, 1.6]} receiveShadow castShadow>
          <boxGeometry args={[3.2, 0.1, 0.2]} />
          <meshStandardMaterial color="#8d8d8d" />
        </mesh>
      </group>

      {/* Floor Trim / Baseboards */}
      <group>
        <mesh position={[0, 0.1, -4.9]} receiveShadow>
          <boxGeometry args={[10, 0.2, 0.05]} />
          <meshStandardMaterial color="#f1f2f6" />
        </mesh>
        <mesh position={[-4.9, 0.1, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[10, 0.2, 0.05]} />
          <meshStandardMaterial color="#f1f2f6" />
        </mesh>
        <mesh position={[4.9, 0.1, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[10, 0.2, 0.05]} />
          <meshStandardMaterial color="#f1f2f6" />
        </mesh>
      </group>

      {/* Left Wall */}
      <group rotation={[0, Math.PI / 2, 0]} position={[-5, 2.5, 0]}>
        <mesh receiveShadow>
          <boxGeometry args={[10, 5, 0.2]} />
          <meshStandardMaterial color="#74b9ff" /> {/* Sky Blue */}
        </mesh>
      </group>

      {/* Right Wall */}
      <group rotation={[0, -Math.PI / 2, 0]} position={[5, 2.5, 0]}>
        <mesh receiveShadow>
          <boxGeometry args={[10, 5, 0.2]} />
          <meshStandardMaterial color="#ff9ff3" /> {/* Pink */}
        </mesh>
      </group>

      {/* Light Switch */}
      <group 
        position={[4.85, 2, 4]} 
        rotation={[0, -Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          toggleLight();
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.5, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 0, 0.05]} rotation={[isLightOn ? -0.2 : 0.2, 0, 0]}>
          <boxGeometry args={[0.1, 0.2, 0.05]} />
          <meshStandardMaterial color={hovered ? "#cccccc" : "#eeeeee"} />
        </mesh>
        <Text
          position={[0, 0.4, 0]}
          fontSize={0.1}
          color="#333333"
          anchorX="center"
          anchorY="middle"
        >
          LIGHTS
        </Text>
      </group>
    </group>
  );
}
