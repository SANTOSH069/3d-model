"use client";

import { Environment } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import {  PresentationControls, Center } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

import React from 'react'
import Garage from './Garage';
import F1Car from './F1Car';




const CameraController = () => {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(6, 5, 2);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera]);
  
  return null;
};

const GarageScene = () => {
  return (
    <>
      <div className='w-full h-auto text-center font-bold tracking-tighter text-2xl text-neutral-100 bg-green-700 py-4'>
        GARAGE
      </div>

    


      <Canvas
        camera={{ 
          position: [6, 3, 2], 
          fov: 50,
          near: 0.1,
          far: 1000
        }}
        dpr={[1, 2]}
        style={{ width: '100vw', height: '100vh' }}
        onCreated={({ gl }) => {
          gl.setClearColor("#1e1e1e");
        }}
      >
        <CameraController />
        <PresentationControls
          speed={1.5}
          global
          zoom={0.2}
          polar={[-0.1, Math.PI / 4]}
          rotation={[0, 0, 0]}
        >
          
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Environment preset="sunset" />
          
          <Center>
            <F1Car 
              scale={3.2} 
              position={[0.1, 14.0, 2.4]} 
              rotation={[0, Math.PI + Math.PI / 24, 0]} 
            />
          </Center>
          <Garage scale={100} position={[0, 0, 0]} />
        </PresentationControls>
      </Canvas>
    </>
  );
};

export default GarageScene;
