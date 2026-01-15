"use client";

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRoom } from './RoomContext';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

function Laptop(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.02, 0.35]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      <group position={[0, 0.01, -0.17]} rotation={[-Math.PI / 6, 0, 0]}>
        <mesh castShadow position={[0, 0.175, 0]}>
          <boxGeometry args={[0.5, 0.35, 0.02]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        <mesh position={[0, 0.175, 0.011]}>
          <planeGeometry args={[0.46, 0.31]} />
          <meshStandardMaterial color="#111" emissive="#333" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function AirConditioner(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <mesh castShadow>
        <boxGeometry args={[1.2, 0.4, 0.3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, -0.15, 0.12]}>
        <boxGeometry args={[1.0, 0.05, 0.1]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>
      <mesh position={[0.4, 0, 0.151]}>
        <planeGeometry args={[0.1, 0.05]} />
        <meshStandardMaterial color="#111" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function WallShelf(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3, 0.05, 0.5]} />
        <meshStandardMaterial color="#554433" />
      </mesh>
    </group>
  );
}

function FlowerPot(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <mesh castShadow position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.12, 0.08, 0.2]} />
        <meshStandardMaterial color="#d35400" />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.02]} />
        <meshStandardMaterial color="#3e2723" />
      </mesh>
      <group position={[0, 0.25, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#27ae60" />
        </mesh>
        <mesh castShadow position={[0.05, 0.1, 0.05]} rotation={[0.5, 0, 0.5]}>
          <boxGeometry args={[0.05, 0.2, 0.02]} />
          <meshStandardMaterial color="#2ecc71" />
        </mesh>
      </group>
    </group>
  );
}

function Medal(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <mesh castShadow position={[0, 0.2, 0]}>
        <boxGeometry args={[0.1, 0.4, 0.01]} />
        <meshStandardMaterial color="#2980b9" />
      </mesh>
      <mesh castShadow position={[0, 0, 0.01]}>
        <cylinderGeometry args={[0.1, 0.1, 0.03]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#f1c40f" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Person(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <mesh castShadow position={[0, 0.3, 0]}>
        <boxGeometry args={[0.3, 0.45, 0.2]} />
        <meshStandardMaterial color="#3498db" />
      </mesh>
      <mesh castShadow position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#f3c1ad" />
      </mesh>
      <group position={[0, 0.45, 0]}>
        <mesh castShadow position={[-0.22, -0.1, 0.15]} rotation={[Math.PI / 4, 0, -0.2]}>
          <boxGeometry args={[0.08, 0.3, 0.08]} />
          <meshStandardMaterial color="#3498db" />
        </mesh>
        <mesh castShadow position={[0.22, -0.1, 0.15]} rotation={[Math.PI / 4, 0, 0.2]}>
          <boxGeometry args={[0.08, 0.3, 0.08]} />
          <meshStandardMaterial color="#3498db" />
        </mesh>
      </group>
      <group position={[0, 0.1, 0]}>
        <mesh castShadow position={[-0.1, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
        <mesh castShadow position={[0.1, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
      </group>
    </group>
  );
}

function Girl(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      {/* Torso */}
      <mesh castShadow position={[0, 0.4, 0]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[0.3, 0.4, 0.2]} />
        <meshStandardMaterial color="#ff9ff3" />
      </mesh>
      {/* Head */}
      <group position={[0, 0.65, 0.05]} rotation={[0.1, 0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#f3c1ad" />
        </mesh>
        {/* Face details (eyes) */}
        <mesh position={[-0.04, 0.02, 0.1]} castShadow>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        <mesh position={[0.04, 0.02, 0.1]} castShadow>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        {/* Hair */}
        <mesh castShadow position={[0, 0.05, -0.05]}>
          <boxGeometry args={[0.26, 0.25, 0.2]} />
          <meshStandardMaterial color="#2d3436" />
        </mesh>
        {/* Long hair strands */}
        <mesh castShadow position={[-0.1, -0.1, -0.05]}>
          <boxGeometry args={[0.06, 0.3, 0.2]} />
          <meshStandardMaterial color="#2d3436" />
        </mesh>
        <mesh castShadow position={[0.1, -0.1, -0.05]}>
          <boxGeometry args={[0.06, 0.3, 0.2]} />
          <meshStandardMaterial color="#2d3436" />
        </mesh>
      </group>
      
      {/* Sitting Legs */}
      <group position={[0, 0.2, 0.1]}>
        {/* Upper Legs (thighs) */}
        <mesh castShadow position={[-0.08, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.12, 0.35, 0.1]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
        <mesh castShadow position={[0.08, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.12, 0.35, 0.1]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
        {/* Lower Legs (shins) */}
        <mesh castShadow position={[-0.08, -0.15, 0.3]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          <meshStandardMaterial color="#f3c1ad" />
        </mesh>
        <mesh castShadow position={[0.08, -0.15, 0.3]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          <meshStandardMaterial color="#f3c1ad" />
        </mesh>
      </group>
      
      {/* Arms and Hands */}
      <group position={[0, 0.45, 0]}>
        {/* Left Arm */}
        <group position={[-0.18, 0, 0.05]} rotation={[Math.PI / 3, 0, -0.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.08, 0.3, 0.08]} />
            <meshStandardMaterial color="#ff9ff3" />
          </mesh>
          {/* Hand */}
          <mesh castShadow position={[0, -0.18, 0]}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial color="#f3c1ad" />
          </mesh>
        </group>
        {/* Right Arm */}
        <group position={[0.18, 0, 0.05]} rotation={[Math.PI / 3, 0, 0.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.08, 0.3, 0.08]} />
            <meshStandardMaterial color="#ff9ff3" />
          </mesh>
          {/* Hand */}
          <mesh castShadow position={[0, -0.18, 0]}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial color="#f3c1ad" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Dog(props: any) {
  const headRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 2) * 0.1;
      headRef.current.rotation.z = Math.sin(t * 3) * 0.05;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 10) * 0.5;
    }
  });

  return (
    <group position={props.position} rotation={props.rotation}>
      {/* Body */}
      <mesh castShadow position={[0, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.25, 0.5]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
      {/* Head */}
      <group position={[0, 0.35, 0.25]} ref={headRef}>
        <mesh castShadow>
          <boxGeometry args={[0.25, 0.2, 0.25]} />
          <meshStandardMaterial color="#a0522d" />
        </mesh>
        {/* Snout */}
        <mesh castShadow position={[0, -0.05, 0.15]}>
          <boxGeometry args={[0.12, 0.08, 0.1]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.06, 0.05, 0.13]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        <mesh position={[0.06, 0.05, 0.13]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        {/* Ears */}
        <mesh castShadow position={[-0.13, 0.05, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.05, 0.15, 0.1]} />
          <meshStandardMaterial color="#5d4037" />
        </mesh>
        <mesh castShadow position={[0.13, 0.05, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.05, 0.15, 0.1]} />
          <meshStandardMaterial color="#5d4037" />
        </mesh>
      </group>
      {/* Legs */}
      <mesh castShadow position={[-0.1, 0.07, 0.15]}>
        <boxGeometry args={[0.08, 0.15, 0.08]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
      <mesh castShadow position={[0.1, 0.07, 0.15]}>
        <boxGeometry args={[0.08, 0.15, 0.08]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
      <mesh castShadow position={[-0.1, 0.07, -0.15]}>
        <boxGeometry args={[0.08, 0.15, 0.08]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
      <mesh castShadow position={[0.1, 0.07, -0.15]}>
        <boxGeometry args={[0.08, 0.15, 0.08]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
      {/* Tail */}
      <mesh castShadow position={[0, 0.25, -0.25]} rotation={[Math.PI / 4, 0, 0]} ref={tailRef}>
        <boxGeometry args={[0.05, 0.2, 0.05]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
    </group>
  );
}

function Ball(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = props.position[1] + Math.abs(Math.sin(t * 4)) * 0.2;
      meshRef.current.rotation.x = t * 5;
      meshRef.current.rotation.y = t * 3;
    }
  });

  return (
    <mesh castShadow position={props.position} ref={meshRef}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial color="#ff4757" />
    </mesh>
  );
}

function DogToys(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      {/* Bone Toy */}
      <group position={[0.3, 0.05, 0]} rotation={[0, 0.5, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.25, 0.08, 0.08]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>
        <mesh castShadow position={[-0.12, 0, 0.04]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>
        <mesh castShadow position={[-0.12, 0, -0.04]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>
        <mesh castShadow position={[0.12, 0, 0.04]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>
        <mesh castShadow position={[0.12, 0, -0.04]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>
      </group>
      
      {/* Small Block Toy */}
      <mesh castShadow position={[-0.2, 0.05, 0.2]} rotation={[0, 0.8, 0]}>
        <boxGeometry args={[0.15, 0.15, 0.15]} />
        <meshStandardMaterial color="#2ed573" />
      </mesh>
      
      {/* Another Block */}
      <mesh castShadow position={[-0.1, 0.05, -0.2]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshStandardMaterial color="#1e90ff" />
      </mesh>
    </group>
  );
}

function DogHouse(props: any) {
  return (
    <group position={props.position} rotation={props.rotation}>
      {/* Floor */}
      <mesh castShadow receiveShadow position={[0, 0.025, 0]}>
        <boxGeometry args={[0.8, 0.05, 1.0]} />
        <meshStandardMaterial color="#5d4037" />
      </mesh>
      {/* Walls */}
      {/* Back Wall */}
      <mesh castShadow position={[0, 0.4, -0.45]}>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
      {/* Side Walls */}
      <mesh castShadow position={[-0.35, 0.4, 0]}>
        <boxGeometry args={[0.1, 0.8, 0.9]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
      <mesh castShadow position={[0.35, 0.4, 0]}>
        <boxGeometry args={[0.1, 0.8, 0.9]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
      {/* Front Wall (with opening) */}
      <group position={[0, 0.4, 0.45]}>
        <mesh castShadow position={[-0.25, 0, 0]}>
          <boxGeometry args={[0.3, 0.8, 0.1]} />
          <meshStandardMaterial color="#8d6e63" />
        </mesh>
        <mesh castShadow position={[0.25, 0, 0]}>
          <boxGeometry args={[0.3, 0.8, 0.1]} />
          <meshStandardMaterial color="#8d6e63" />
        </mesh>
        <mesh castShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[0.2, 0.2, 0.1]} />
          <meshStandardMaterial color="#8d6e63" />
        </mesh>
      </group>
      {/* Roof */}
      <group position={[0, 0.8, 0]}>
        <mesh castShadow position={[-0.25, 0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.7, 0.05, 1.1]} />
          <meshStandardMaterial color="#3e2723" />
        </mesh>
        <mesh castShadow position={[0.25, 0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.7, 0.05, 1.1]} />
          <meshStandardMaterial color="#3e2723" />
        </mesh>
      </group>
    </group>
  );
}

function Refrigerator(props: any) {
  const [fridgeOpen, setFridgeOpen] = useState(false);
  const [freezerOpen, setFreezerOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const freezerRef = useRef<THREE.Group>(null);
  const fridgeRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!freezerRef.current || !fridgeRef.current) return;
    
    // Smoothly rotate doors
    const freezerTarget = freezerOpen ? Math.PI / 1.8 : 0;
    const fridgeTarget = fridgeOpen ? Math.PI / 1.8 : 0;

    freezerRef.current.rotation.y = THREE.MathUtils.lerp(
      freezerRef.current.rotation.y,
      freezerTarget,
      delta * 6
    );
    fridgeRef.current.rotation.y = THREE.MathUtils.lerp(
      fridgeRef.current.rotation.y,
      fridgeTarget,
      delta * 6
    );
  });

  return (
    <group 
      position={props.position} 
      rotation={props.rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 1.8, 0.8]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.2} roughness={0.3} />
      </mesh>
      
      {/* Freezer Door Group (Hinge on the left) */}
      <group position={[-0.4, 0.5, 0.4]} ref={freezerRef}>
        <mesh 
          castShadow 
          position={[0.4, 0, 0.01]} 
          onPointerDown={(e) => {
            e.stopPropagation();
            setFreezerOpen(!freezerOpen);
          }}
        >
          <boxGeometry args={[0.8, 0.7, 0.02]} />
          <meshStandardMaterial color={hovered ? "#ffffff" : "#f8f8f8"} metalness={0.2} roughness={0.3} />
        </mesh>
        {/* Freezer Handle */}
        <mesh 
          position={[0.7, 0, 0.03]} 
          onPointerDown={(e) => {
            e.stopPropagation();
            setFreezerOpen(!freezerOpen);
          }}
        >
          <boxGeometry args={[0.02, 0.3, 0.03]} />
          <meshStandardMaterial color={hovered ? "#bbb" : "#999"} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Fridge Door Group (Hinge on the left) */}
      <group position={[-0.4, -0.35, 0.4]} ref={fridgeRef}>
        <mesh 
          castShadow 
          position={[0.4, 0, 0.01]} 
          onPointerDown={(e) => {
            e.stopPropagation();
            setFridgeOpen(!fridgeOpen);
          }}
        >
          <boxGeometry args={[0.8, 0.95, 0.02]} />
          <meshStandardMaterial color={hovered ? "#ffffff" : "#f8f8f8"} metalness={0.2} roughness={0.3} />
        </mesh>
        {/* Fridge Handle */}
        <mesh 
          position={[0.7, 0.25, 0.03]} 
          onPointerDown={(e) => {
            e.stopPropagation();
            setFridgeOpen(!fridgeOpen);
          }}
        >
          <boxGeometry args={[0.02, 0.5, 0.03]} />
          <meshStandardMaterial color={hovered ? "#bbb" : "#999"} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Logo/Display */}
      <mesh position={[0, 0.6, 0.41]}>
        <planeGeometry args={[0.1, 0.05]} />
        <meshStandardMaterial color="#111" emissive="#555" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Add pointer cursor when hovered */}
      {hovered && (
        <Html>
          <style>{`canvas { cursor: pointer; }`}</style>
        </Html>
      )}
    </group>
  );
}

function TV() {
  const { isTvOn, currentChannel } = useRoom();
    const channels = [
      'DMD2uthghWE', // New video
      '7NOSDKb0H6k', // Nature
      '5WKU7R_KshM', // Cyberpunk City
      'tS9S7A0-zXo', // Retro Synth
    ];

  return (
    <group position={[4.5, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
      {/* TV Frame */}
      <mesh castShadow>
        <boxGeometry args={[3.2, 1.8, 0.1]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      
      {/* Screen background (when off) */}
      <mesh position={[0, 0, 0.051]}>
        <planeGeometry args={[3.0, 1.6]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      
      {isTvOn && (
        <group position={[0, 0, 0.052]}>
          <Html
            transform
            distanceFactor={2}
            position={[0, 0, 0]}
            rotation={[0, 0, 0]}
            occlude
          >
            <div style={{ 
              width: '520px', 
              height: '292px', 
              overflow: 'hidden', 
              pointerEvents: 'none',
              background: '#000',
              borderRadius: '2px'
            }}>
              <iframe
                width="520"
                height="292"
                src={`https://www.youtube.com/embed/${channels[currentChannel]}?autoplay=1&mute=1&controls=0&loop=1&playlist=${channels[currentChannel]}&rel=0&showinfo=0&modestbranding=1`}
                title="TV Channel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                style={{ border: 'none' }}
              ></iframe>
            </div>
          </Html>
          {/* Emissive glow when on */}
          <mesh position={[0, 0, -0.001]}>
            <planeGeometry args={[3.0, 1.6]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#ffffff" 
              emissiveIntensity={0.2} 
              transparent 
              opacity={0.1}
            />
          </mesh>
          <pointLight position={[0, 0, 1]} intensity={0.5} distance={5} color="#ffffff" />
        </group>
      )}
      
      {/* Base/Neck */}
      <mesh position={[0, -0.9, 0]} castShadow>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0, -1, 0]} castShadow>
        <boxGeometry args={[1, 0.05, 0.6]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}

function TableFan(props: any) {
  const { isFanOn, mood } = useRoom();
  const bladesRef = useRef<THREE.Group>(null);
  const speedRef = useRef(0);

  useFrame((state, delta) => {
    if (!bladesRef.current) return;
    let targetSpeed = isFanOn ? 8 : 0;
    if (isFanOn) {
      if (mood === 'relaxed') targetSpeed = 4;
      if (mood === 'focused') targetSpeed = 8;
      if (mood === 'stressed') targetSpeed = 12;
      if (mood === 'tired') targetSpeed = 2;
    }
    const transitionSpeed = isFanOn ? 1.5 : 3.0;
    speedRef.current = THREE.MathUtils.lerp(speedRef.current, targetSpeed, delta * transitionSpeed);
    bladesRef.current.rotation.z += speedRef.current * delta;
  });

  return (
    <group position={props.position} rotation={props.rotation}>
      {/* Base */}
      <mesh castShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.1, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {/* Stand */}
      <mesh castShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.7, 16]} />
        <meshStandardMaterial color="#333" />
      </mesh>
        {/* Fan Head */}
        <group position={[0, 0.75, 0.1]}>
          <mesh castShadow>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          {/* Cage */}
          <group position={[0, 0, 0.1]}>
            <mesh>
              <torusGeometry args={[0.35, 0.01, 16, 32]} />
              <meshStandardMaterial color="#444" transparent opacity={0.6} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.35, 0.01, 16, 32]} />
              <meshStandardMaterial color="#444" transparent opacity={0.4} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.35, 0.01, 16, 32]} />
              <meshStandardMaterial color="#444" transparent opacity={0.4} />
            </mesh>
          </group>
          {/* Blades */}
          <group ref={bladesRef} position={[0, 0, 0.12]}>
            <mesh>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color="#333" />
            </mesh>
            {[0, 1, 2].map((i) => (
              <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
                <mesh position={[0, 0.18, 0]} rotation={[0.2, 0, 0]}>
                  <boxGeometry args={[0.12, 0.35, 0.01]} />
                  <meshStandardMaterial color="#eee" />
                </mesh>
              </group>
            ))}
          </group>
        </group>
    </group>
  );
}

export function Furniture() {
  const { mood } = useRoom();

  return (
    <group>
      <TV />
      {/* TV Stand / Cabinet */}
      <group position={[4.5, 0.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.5, 1, 1]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.51]}>
          <boxGeometry args={[4.4, 0.8, 0.02]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
      </group>

      {/* Sofa */}
      <group position={[-1, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[4, 0.6, 1.8]} />
          <meshStandardMaterial color="#800000" />
        </mesh>
        <mesh castShadow position={[0, 0.9, -0.7]} rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[4, 1, 0.4]} />
          <meshStandardMaterial color="#800000" />
        </mesh>
        <mesh castShadow position={[-1.9, 0.7, 0]}>
          <boxGeometry args={[0.3, 0.8, 1.8]} />
          <meshStandardMaterial color="#660000" />
        </mesh>
        <mesh castShadow position={[1.9, 0.7, 0]}>
          <boxGeometry args={[0.3, 0.8, 1.8]} />
          <meshStandardMaterial color="#660000" />
        </mesh>
        
          {/* Girl sitting on sofa watching TV */}
          <Girl position={[0.5, 0.4, -0.2]} rotation={[0, -0.2, 0]} />
        </group>

      {/* Nook Accessories */}
      <group position={[-3.5, 0.4, -3.5]}>
        <mesh castShadow position={[0, 0.1, 0]}>
          <boxGeometry args={[2.5, 0.3, 2.8]} />
          <meshStandardMaterial color="#4ecdc4" />
        </mesh>
        <mesh castShadow position={[0, 0.3, -1.1]}>
          <boxGeometry args={[1.5, 0.15, 0.5]} />
          <meshStandardMaterial color="#f7f1e3" />
        </mesh>
        <mesh castShadow position={[0, 0.26, 0.3]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[2.6, 0.05, 2]} />
          <meshStandardMaterial color="#ff9f43" />
        </mesh>
      </group>

      {/* Accent Chair 1 */}
      <group position={[3.5, 0, 2.5]} rotation={[0, -Math.PI / 4, 0]}>
        <mesh castShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[0.8, 0.2, 0.8]} />
          <meshStandardMaterial color="#1dd1a1" />
        </mesh>
        <mesh castShadow position={[0, 0.9, -0.35]}>
          <boxGeometry args={[0.8, 0.8, 0.1]} />
          <meshStandardMaterial color="#1dd1a1" />
        </mesh>
        <mesh castShadow position={[0.3, 0.2, 0.3]}>
          <boxGeometry args={[0.05, 0.4, 0.05]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        <mesh castShadow position={[-0.3, 0.2, 0.3]}>
            <boxGeometry args={[0.05, 0.4, 0.05]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>

            {/* Dog and accessories moved near the main door */}
            <DogHouse position={[1.0, 0, 4.4]} rotation={[0, Math.PI, 0]} />
            <Dog position={[1.8, 0, 3.8]} rotation={[0, -Math.PI / 3, 0]} />
            <Ball position={[2.2, 0.1, 3.5]} />
            <DogToys position={[1.2, 0, 3.2]} rotation={[0, Math.PI / 4, 0]} />



      {/* Accent Chair 2 */}
      <group position={[1.5, 0, -3.5]} rotation={[0, Math.PI / 4, 0]}>
        <mesh castShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[0.8, 0.2, 0.8]} />
          <meshStandardMaterial color="#54a0ff" />
        </mesh>
        <mesh castShadow position={[0, 0.9, -0.35]}>
          <boxGeometry args={[0.8, 0.8, 0.1]} />
          <meshStandardMaterial color="#54a0ff" />
        </mesh>
      </group>

      {/* Coffee Table */}
      <group position={[1.5, 0.3, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.1, 2]} />
          <meshStandardMaterial color="#feca57" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.2, 0.3, 1.6]} />
          <meshStandardMaterial color="#ff9f43" />
        </mesh>
      </group>

      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0.01, 0]} receiveShadow>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial color="#dfe6e9" roughness={1} />
      </mesh>

        {/* Floating Shelves */}
        <group position={[4.85, 4, -2]} rotation={[0, -Math.PI / 2, 0]}>
          {[0, 0.8].map((yOffset, i) => (
            <group key={i} position={[0, yOffset, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.5, 0.05, 0.6]} />
                <meshStandardMaterial color="#111111" />
              </mesh>
              {/* Add FlowerPots to fill the shelf */}
              <FlowerPot position={[0.4, 0.05, 0]} />
              <FlowerPot position={[0, 0.05, 0]} />
              <FlowerPot position={[-0.4, 0.05, 0]} />
            </group>
          ))}
        </group>

      {/* Desk and Chair */}
      <group position={[-3.5, 0, 3]}>
        <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.05, 1.2]} />
          <meshStandardMaterial color="#443322" />
        </mesh>
        <mesh position={[-1.1, 0.375, 0]} castShadow>
          <boxGeometry args={[0.05, 0.75, 1.1]} />
          <meshStandardMaterial color="#332211" />
        </mesh>
        <mesh position={[1.1, 0.375, 0]} castShadow>
          <boxGeometry args={[0.05, 0.75, 1.1]} />
          <meshStandardMaterial color="#332211" />
        </mesh>
        <group position={[0, 0, 0.8]} rotation={[0, Math.PI, 0]}>
          <mesh castShadow position={[0, 0.45, 0]}>
            <boxGeometry args={[0.6, 0.1, 0.6]} />
            <meshStandardMaterial color="#222222" />
          </mesh>
          <mesh castShadow position={[0, 0.9, -0.25]}>
            <boxGeometry args={[0.6, 0.8, 0.1]} />
            <meshStandardMaterial color="#222222" />
          </mesh>
          <Person position={[0, 0.45, 0]} rotation={[0, 0, 0]} />
        </group>
        <Laptop position={[0, 0.775, 0]} rotation={[0, -0.2, 0]} />
      </group>

      {/* Wall Shelves moved to corner */}
      <group position={[-4.8, 3.2, 3.5]} rotation={[0, Math.PI / 2, 0]}>
        <WallShelf position={[0, 0, 0]} />
        <WallShelf position={[0, 0.8, 0]} />
        
        <FlowerPot position={[-0.8, 0.05, 0]} />
        <Medal position={[0, 0.05, 0]} />
        <FlowerPot position={[0.8, 0.05, 0]} />

        <Medal position={[-0.6, 0.85, 0]} />
        <FlowerPot position={[0.1, 0.85, 0]} />
        <Medal position={[0.7, 0.85, 0]} />
      </group>

      {/* Bean Bag */}
      <group position={[3.5, 0.3, -2.5]}>
        <mesh castShadow>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#fdcb6e" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.2]} />
          <meshStandardMaterial color="#fdcb6e" />
        </mesh>
      </group>

      {/* Nightstand */}
      <group position={[-4.5, 0.25, -2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.5, 0.6]} />
          <meshStandardMaterial color="#6c5ce7" />
        </mesh>
        <mesh position={[0, 0.1, 0.31]}>
          <boxGeometry args={[0.4, 0.1, 0.02]} />
          <meshStandardMaterial color="#a29bfe" />
        </mesh>
      </group>

      {/* Air Conditioner */}
      <AirConditioner position={[0, 4.2, -4.8]} rotation={[0, 0, 0]} />

      {/* Refrigerator */}
      <Refrigerator position={[4.5, 0.9, 4.5]} rotation={[0, Math.PI, 0]} />

      {/* Table Fan opposite to the laptop table */}
      <TableFan position={[3.5, 0, -4]} rotation={[0, -Math.PI / 4, 0]} />
    </group>
  );
}
