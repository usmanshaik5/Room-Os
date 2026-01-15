"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, SoftShadows, Environment, Float, ContactShadows } from '@react-three/drei';
import { RoomProvider } from './RoomContext';
import { Structure } from './Structure';
import { Lighting } from './Lighting';
import { Door } from './Door';
import { Bookshelf } from './Bookshelf';
import { Window } from './Window';
import { Fan } from './Fan';
import { Overlay } from './Overlay';
import { Furniture } from './Furniture';

export function Experience() {
return (
<RoomProvider>
<div className="relative w-full h-screen bg-[#050505]">
<Canvas shadows>
<Suspense fallback={null}>
<PerspectiveCamera makeDefault position={[8, 5, 8]} fov={45} />
<OrbitControls 
enablePan={false} 
maxPolarAngle={Math.PI / 2} 
minDistance={5} 
maxDistance={15}
makeDefault
/>

<SoftShadows size={10} samples={20} focus={0.5} />

<Lighting />

<group position={[0, -2, 0]}>
<Structure />
<Door position={[-1.25, 0, 5]} />
<Bookshelf position={[-4.9, 2, 3.8]} rotation={[0, Math.PI / 2, 0]} />
<Window position={[0, 1.5, -4.9]} />
<Fan position={[0, 4.8, 0]} />
<Furniture />

<ContactShadows 

                opacity={0.4} 
                scale={10} 
                blur={2} 
                far={4.5} 
                resolution={256} 
                color="#000000" 
              />
            </group>

            <Environment preset="city" environmentIntensity={0.2} />
          </Suspense>
        </Canvas>
        
        <Overlay />
      </div>
    </RoomProvider>
  );
}
