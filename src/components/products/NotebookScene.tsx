"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, useGLTF, Text, Html, OrbitControls } from '@react-three/drei';

import type { Group } from "three";

type NotebookSceneProps = {
  imageSrc: string;
  label: string;
};

function LoadingSpinner() {
  return (
    <Html
      position={[0, 0, 0]}
      center
      style={{ pointerEvents: 'none' }}
    >
      <div className="flex flex-col items-center justify-center">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-sky-500/30 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-t-sky-500 rounded-full animate-spin" style={{ animationDuration: '0.75s' }}></div>
        </div>
        <p className="mt-4 text-sm text-white/70">加载三维模型中...</p>
      </div>
    </Html>
  );
}

function MacBookModel({ imageSrc, label }: { imageSrc: string, label: string }) {
  const { scene } = useGLTF("/products/macbook/scene.glb");
  const groupRef = useRef<Group>(null);
           
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.08 - 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      <Float rotationIntensity={0.4}>  
        <rectAreaLight
          width={2.5}
          height={1.65}
          intensity={65}
          color={'#ff6900'}
          rotation={[-0.1, Math.PI, 0]}
          position={[0, 0.55, -1.15]}
        />

        <primitive
          object={scene}
          position-y={-0.5}
          scale={0.03}
        >
          <Html
            transform
            wrapperClass="htmlScreen"
            distanceFactor={1.17}
            position={[0.5, 11, -18]}
            rotation-x={-0.33}
            scale={[5.6, 7.5, 11]}
          >
            <img src={imageSrc} style={{ width: "500%", height: '500%' }} draggable="false" />
          </Html>
        </primitive>

        <Text
          fontSize={1}
          position={[2, 0, 0.75]}
          rotation-y={-1.25}
          maxWidth={2}
        >
          {label}
        </Text>
      </Float>
    </group>
  );
}

export function NotebookScene({ imageSrc, label }: NotebookSceneProps) {
  return (
    <Canvas
      className="r3f"
      style={{ touchAction: "none" }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 2000,
        position: [-3, 0.5, 4]
      }}
    >
      <color args={['#241a1a']} attach="background" />
      <ambientLight intensity={0.4} />
      <directionalLight
        castShadow
        intensity={1.5}
        position={[5, 8, 4]}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight intensity={0.5} position={[-4, 3, 3]} color="#38bdf8" />
      <pointLight intensity={0.4} position={[4, 2, -3]} color="#a855f7" />

      <OrbitControls 
        enableRotate={false}
        enablePan={false}
        enableZoom={true}
        minDistance={1}
        maxDistance={10}
      />

      <Suspense fallback={<LoadingSpinner />}>
        <MacBookModel imageSrc={imageSrc} label={label} />
      </Suspense>

      <ContactShadows
        position-y={-1.4}
        opacity={0.4}
        scale={5}
        blur={2.4}
      />
    </Canvas>
  );
}
