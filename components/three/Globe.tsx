"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Html, Stars } from "@react-three/drei";
import * as THREE from "three";

interface MapEvent {
  title: string;
  lat: number;
  lng: number;
  slug: string;
  category: string;
  date: string;
}

interface GlobeProps {
  events?: MapEvent[];
  onEventClick?: (slug: string, category: string) => void;
}

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function EventMarker({
  event,
  radius,
  onClick,
}: {
  event: MapEvent;
  radius: number;
  onClick?: (slug: string, category: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const position = useMemo(
    () => latLngToVector3(event.lat, event.lng, radius),
    [event.lat, event.lng, radius]
  );
  const markerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (markerRef.current) {
      markerRef.current.scale.setScalar(
        hovered ? 1.5 : 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1
      );
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={markerRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onClick?.(event.slug, event.category)}
      >
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? "#f59e0b" : "#ef4444"}
          emissive={hovered ? "#f59e0b" : "#ef4444"}
          emissiveIntensity={hovered ? 1 : 0.5}
        />
      </mesh>
      {hovered && (
        <Html distanceFactor={5} style={{ pointerEvents: "none" }}>
          <div className="bg-base-300/95 backdrop-blur-sm text-base-content px-3 py-2 rounded-lg shadow-xl text-xs whitespace-nowrap border border-primary/30">
            <div className="font-bold text-primary">{event.title}</div>
            <div className="text-base-content/60">{event.date}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function GlobeModel({ events = [], onEventClick }: GlobeProps) {
  const globeRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.001;
    }
  });

  const globeTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d")!;

    // Ocean
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, 1024, 512);

    // Grid lines
    ctx.strokeStyle = "#2d2d4a";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 36; i++) {
      ctx.beginPath();
      ctx.moveTo((i / 36) * 1024, 0);
      ctx.lineTo((i / 36) * 1024, 512);
      ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (i / 18) * 512);
      ctx.lineTo(1024, (i / 18) * 512);
      ctx.stroke();
    }

    // Simplified continent outlines (rough approximations)
    ctx.fillStyle = "#2d4a2d";
    ctx.strokeStyle = "#4a6a4a";
    ctx.lineWidth = 1;

    // Europe
    ctx.beginPath();
    ctx.ellipse(540, 150, 60, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Africa
    ctx.beginPath();
    ctx.ellipse(530, 270, 50, 70, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Asia
    ctx.beginPath();
    ctx.ellipse(680, 170, 100, 60, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // North America
    ctx.beginPath();
    ctx.ellipse(280, 160, 70, 60, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // South America
    ctx.beginPath();
    ctx.ellipse(330, 310, 40, 70, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Australia
    ctx.beginPath();
    ctx.ellipse(780, 330, 35, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 3, 5]} intensity={0.8} />
      <pointLight position={[-5, -3, -5]} intensity={0.3} color="#4477ff" />

      <Sphere ref={globeRef} args={[2, 64, 64]}>
        <meshStandardMaterial
          map={globeTexture}
          roughness={0.8}
          metalness={0.1}
        />
      </Sphere>

      {/* Atmosphere glow */}
      <Sphere args={[2.05, 64, 64]}>
        <meshStandardMaterial
          color="#4477ff"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </Sphere>

      {events.map((event) => (
        <EventMarker
          key={`${event.category}-${event.slug}`}
          event={event}
          radius={2.02}
          onClick={onEventClick}
        />
      ))}

      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade />
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        autoRotate={false}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export default function Globe({ events = [], onEventClick }: GlobeProps) {
  return (
    <div className="w-full h-[500px] lg:h-[600px] rounded-xl overflow-hidden bg-base-300/30 border border-base-300">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <GlobeModel events={events} onEventClick={onEventClick} />
      </Canvas>
    </div>
  );
}

