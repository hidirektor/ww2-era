"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

interface BattleMapProps {
  title: string;
  positions?: {
    label: string;
    lat: number;
    lng: number;
    side: "allied" | "axis" | "neutral";
    type: "army" | "navy" | "air";
  }[];
  center?: { lat: number; lng: number };
}

function MapPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#1a2332" side={THREE.DoubleSide} />
    </mesh>
  );
}

function GridLines() {
  const lines = useMemo(() => {
    const linePositions: number[] = [];
    for (let i = -10; i <= 10; i += 1) {
      linePositions.push(i, 0, -10, i, 0, 10);
      linePositions.push(-10, 0, i, 10, 0, i);
    }
    return new Float32Array(linePositions);
  }, []);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[lines, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#2a3a4a" transparent opacity={0.3} />
    </lineSegments>
  );
}

function UnitMarker({
  position,
  label,
  side,
  type,
}: {
  position: [number, number, number];
  label: string;
  side: "allied" | "axis" | "neutral";
  type: "army" | "navy" | "air";
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  const color = side === "allied" ? "#3b82f6" : side === "axis" ? "#ef4444" : "#6b7280";
  const heightMap = { army: 0.3, navy: 0.2, air: 0.5 };
  const height = heightMap[type] || 0.3;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        height / 2 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {type === "army" ? (
          <boxGeometry args={[0.3, height, 0.3]} />
        ) : type === "navy" ? (
          <cylinderGeometry args={[0.15, 0.2, height, 6]} />
        ) : (
          <coneGeometry args={[0.15, height, 4]} />
        )}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.6 : 0.2}
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>

      {hovered && (
        <Html distanceFactor={6} position={[0, height + 0.3, 0]}>
          <div className="bg-base-300/95 backdrop-blur-sm text-base-content px-3 py-2 rounded-lg shadow-xl text-xs whitespace-nowrap border border-primary/30">
            <div className="font-bold" style={{ color }}>{label}</div>
            <div className="text-base-content/60 capitalize">{side} — {type}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function BattleMapScene({ positions = [] }: BattleMapProps) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={0.7} />
      <pointLight position={[-5, 5, -5]} intensity={0.2} color="#ff6644" />

      <MapPlane />
      <GridLines />

      {positions.map((pos, i) => (
        <UnitMarker
          key={i}
          position={[pos.lng * 0.1, 0, -pos.lat * 0.1]}
          label={pos.label}
          side={pos.side}
          type={pos.type}
        />
      ))}

      <OrbitControls
        enableZoom
        enablePan
        minDistance={3}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.2}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export default function BattleMap(props: BattleMapProps) {
  return (
    <div className="w-full h-[400px] lg:h-[500px] rounded-xl overflow-hidden bg-base-300/30 border border-base-300">
      <div className="absolute z-10 top-4 left-4 bg-base-300/90 backdrop-blur-sm px-3 py-2 rounded-lg">
        <h3 className="font-bold text-sm text-primary">{props.title}</h3>
        <div className="flex gap-3 mt-1 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Allied
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Axis
          </span>
        </div>
      </div>
      <Canvas camera={{ position: [0, 8, 8], fov: 50 }}>
        <BattleMapScene {...props} />
      </Canvas>
    </div>
  );
}

