"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Text } from "@react-three/drei";
import * as THREE from "three";

interface TimelineEntry {
  title: string;
  date: string;
  slug: string;
  category: string;
  summary: string;
}

interface VisualTimeline3DProps {
  events: TimelineEntry[];
  onEventClick?: (slug: string, category: string) => void;
}

const categoryColors: Record<string, string> = {
  events: "#f59e0b",
  people: "#8b5cf6",
  countries: "#ef4444",
  operations: "#f97316",
  equipment: "#06b6d4",
  sources: "#22c55e",
};

function TimelineNode({
  event,
  position,
  onClick,
}: {
  event: TimelineEntry;
  position: [number, number, number];
  onClick?: (slug: string, category: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const color = categoryColors[event.category] || "#f59e0b";

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.05;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onClick?.(event.slug, event.category)}
      >
        <octahedronGeometry args={[hovered ? 0.15 : 0.1, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Connection line to timeline axis */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([0, 0, 0, 0, -position[1], 0]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.3} />
      </line>

      {hovered && (
        <Html distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="bg-base-300/95 backdrop-blur-sm text-base-content px-4 py-3 rounded-lg shadow-xl text-xs whitespace-nowrap border border-primary/30 max-w-[250px]">
            <div className="font-bold text-primary text-sm">{event.title}</div>
            <div className="text-base-content/60 mt-1">
              {new Date(event.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </div>
            <div className="text-base-content/50 mt-1 whitespace-normal line-clamp-2">
              {event.summary}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function Timeline3DScene({ events, onEventClick }: VisualTimeline3DProps) {
  const positions = useMemo(() => {
    if (events.length === 0) return [];
    const startDate = new Date("1939-01-01").getTime();
    const endDate = new Date("1946-01-01").getTime();
    const totalRange = endDate - startDate;

    return events.map((event, i) => {
      const eventDate = new Date(event.date).getTime();
      const x = ((eventDate - startDate) / totalRange) * 14 - 7;
      const y = (Math.sin(i * 1.5) * 0.5 + 0.5) * 1.5 + 0.3;
      const z = Math.cos(i * 0.8) * 0.5;
      return [x, y, z] as [number, number, number];
    });
  }, [events]);

  // Year markers
  const yearMarkers = useMemo(() => {
    const years = [1939, 1940, 1941, 1942, 1943, 1944, 1945];
    const startDate = new Date("1939-01-01").getTime();
    const endDate = new Date("1946-01-01").getTime();
    const totalRange = endDate - startDate;

    return years.map((year) => {
      const yearDate = new Date(`${year}-01-01`).getTime();
      const x = ((yearDate - startDate) / totalRange) * 14 - 7;
      return { year, x };
    });
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <pointLight position={[-5, 5, -5]} intensity={0.3} color="#6366f1" />

      {/* Timeline axis line */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([-8, 0, 0, 8, 0, 0]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#4a5568" />
      </line>

      {/* Year markers */}
      {yearMarkers.map(({ year, x }) => (
        <group key={year} position={[x, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.02, 0.2, 0.02]} />
            <meshStandardMaterial color="#4a5568" />
          </mesh>
          <Text
            position={[0, -0.3, 0]}
            fontSize={0.2}
            color="#9ca3af"
            anchorX="center"
            anchorY="top"
          >
            {year.toString()}
          </Text>
        </group>
      ))}

      {/* Event nodes */}
      {events.map((event, i) => (
        <TimelineNode
          key={`${event.category}-${event.slug}`}
          event={event}
          position={positions[i]}
          onClick={onEventClick}
        />
      ))}

      <OrbitControls
        enableZoom={true}
        enablePan={true}
        minDistance={2}
        maxDistance={15}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export default function VisualTimeline3D({ events, onEventClick }: VisualTimeline3DProps) {
  return (
    <div className="w-full h-[400px] lg:h-[500px] rounded-xl overflow-hidden bg-base-300/30 border border-base-300">
      <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
        <Timeline3DScene events={events} onEventClick={onEventClick} />
      </Canvas>
    </div>
  );
}

