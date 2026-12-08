"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const MODEL_URL = "/models/maxillary-first-molar.glb";

function AnatomicalTooth() {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const { model, center, scale } = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      const source = mesh.material as THREE.MeshStandardMaterial;

      mesh.material = new THREE.MeshPhysicalMaterial({
        map: source.map ?? null,
        normalMap: source.normalMap ?? null,
        normalScale: new THREE.Vector2(0.55, 0.55),
        color: new THREE.Color("#f9fdff"),
        roughness: 0.24,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.13,
        envMapIntensity: 1.25,
      });
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const boundsCenter = box.getCenter(new THREE.Vector3());

    return {
      model: clone,
      center: boundsCenter,
      scale: 2.15 / Math.max(size.x, size.y, size.z),
    };
  }, [scene]);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += delta * 0.13;
  });

  const content = (
    <group ref={group} rotation={[Math.PI + 0.78, -0.45, 0.03]}>
      <group scale={scale}>
        <primitive
          object={model}
          position={[-center.x, -center.y, -center.z]}
        />
      </group>
    </group>
  );

  if (reducedMotion) return content;

  return (
    <Float speed={1.1} rotationIntensity={0} floatIntensity={0.32}>
      {content}
    </Float>
  );
}

function Studio() {
  return (
    <>
      <ambientLight intensity={0.5} color="#eaf6ff" />
      <directionalLight
        position={[4, 6, 5]}
        intensity={3.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight
        position={[-5, 1, -2]}
        intensity={1.7}
        color="#a9e2f7"
      />
      <spotLight
        position={[0, 5, 4]}
        angle={0.55}
        penumbra={1}
        intensity={38}
        color="#ffffff"
      />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#ffffff"
          position={[0, 4, -5]}
          scale={[8, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#bfe9fa"
          position={[-5, 1, 2]}
          scale={[3, 6, 1]}
          rotation={[0, Math.PI / 2, 0]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          color="#7fd4ef"
          position={[4, -2, 3]}
          scale={2.2}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={1.2}
          color="#ffffff"
          position={[0, 0, 5]}
          scale={3}
          target={[0, 0, 0]}
        />
      </Environment>
      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.38}
        scale={3.6}
        blur={2.8}
        far={3}
        resolution={256}
        color="#062a44"
      />
    </>
  );
}

export default function ToothModel() {
  return (
    <div
      role="img"
      aria-label="Rotating three-dimensional model of a human molar tooth"
      className="h-full w-full"
    >
      <Canvas
        camera={{ position: [0, 0.1, 5.4], fov: 36 }}
        dpr={[1, 1.5]}
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <Studio />
        <Suspense fallback={null}>
          <AnatomicalTooth />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
