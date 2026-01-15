"use client";

import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useRoom } from './RoomContext';
import * as THREE from 'three';
import { Html, Float } from '@react-three/drei';

const books = [
  { id: '1', title: 'The Art of Code', color: '#8b0000', info: 'Master the craft of programming with elegance and precision.' },
  { id: '2', title: 'Three.js Mastery', color: '#006400', info: 'Advanced 3D graphics for the modern web environment.' },
  { id: '3', title: 'React Architecture', color: '#00008b', info: 'Building scalable and maintainable user interfaces.' },
  { id: '4', title: 'Design Patterns', color: '#4b0082', info: 'Reusable solutions to common software design problems.' },
  { id: '5', title: 'Future UI', color: '#2f4f4f', info: 'Exploring the next generation of human-computer interaction.' },
];

export function Bookshelf({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) {
  const { selectedBook, selectBook } = useRoom();
  const { camera, controls } = useThree() as any;
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <group position={position} rotation={rotation}>
      {/* Shelf Structure */}
      <mesh receiveShadow castShadow>
        <boxGeometry args={[3, 4, 0.5]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.7} />
      </mesh>
      
      {/* Books */}
      <group position={[0, 0, 0.2]}>
        {books.map((book, i) => (
          <Book 
            key={book.id}
            index={i}
            book={book}
            isSelected={selectedBook === book.id}
            isHovered={hovered === book.id}
            onHover={(h) => setHovered(h ? book.id : null)}
            onClick={() => {
              if (selectedBook === book.id) {
                selectBook(null);
              } else {
                selectBook(book.id);
                // Camera focus logic could go here but we'll keep it simple
              }
            }}
          />
        ))}
      </group>
    </group>
  );
}

function Book({ book, index, isSelected, isHovered, onHover, onClick }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const targetZ = isSelected ? 0.4 : (isHovered ? 0.1 : 0);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, delta * 5);
    
    // Slight float effect on hover
    if (isHovered && !isSelected) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.02 + (1.2 - index * 0.6);
    } else {
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, 1.2 - index * 0.6, delta * 5);
    }
  });

  return (
    <group>
      <mesh
        ref={meshRef}
        position={[0, 1.2 - index * 0.6, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => onHover(true)}
        onPointerOut={() => onHover(false)}
        castShadow
      >
        <boxGeometry args={[2.5, 0.4, 0.4]} />
        <meshStandardMaterial 
          color={book.color} 
          emissive={isHovered ? book.color : "#000000"}
          emissiveIntensity={isHovered ? 0.2 : 0}
        />
        
        {isSelected && (
          <Html position={[1.5, 0, 0]} distanceFactor={10}>
            <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-2xl w-48 border border-white/20 select-none animate-in fade-in slide-in-from-left-4 duration-500">
              <h3 className="font-bold text-gray-900 mb-1 text-sm">{book.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{book.info}</p>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onClick();
                }}
                className="mt-3 text-[10px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}
