"use client";

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRoom } from './RoomContext';
import * as THREE from 'three';

export function Fan({ position }: { position: [number, number, number] }) {
  const { isFanOn, toggleFan, mood } = useRoom();
  const bladesRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const speedRef = useRef(0);

    useFrame((state, delta) => {
      if (!bladesRef.current) return;
  
      let targetSpeed = isFanOn ? 5 : 0;
      
      // Mood affects speed
      if (isFanOn) {
        if (mood === 'relaxed') targetSpeed = 3;
        if (mood === 'focused') targetSpeed = 5;
        if (mood === 'stressed') targetSpeed = 8;
        if (mood === 'tired') targetSpeed = 1.5;
      }
  
      // Smooth inertia
      const transitionSpeed = isFanOn ? 1.5 : 3.0;
      speedRef.current = THREE.MathUtils.lerp(speedRef.current, targetSpeed, delta * transitionSpeed);
      
      // Stop completely if very slow
      if (!isFanOn && speedRef.current < 0.05) speedRef.current = 0;
      
      bladesRef.current.rotation.y += speedRef.current * delta;
    });


  return (
    <group position={position}>
      {/* Fan Base */}
      <mesh castShadow>
        <cylinderGeometry args={[0.05, 0.2, 0.4, 32]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Rotating Blades */}
      <group 
        ref={bladesRef} 
        position={[0, -0.2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          toggleFan();
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Center hub */}
        <mesh>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color={hovered ? "#444444" : "#222222"} metalness={0.5} />
        </mesh>
        
        {/* 4 Blades */}
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
            <mesh position={[1, 0, 0]}>
              <boxGeometry args={[1.8, 0.02, 0.4]} />
              <meshStandardMaterial color="#444444" metalness={0.7} roughness={0.3} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
