"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(() => import("@/components/three/Globe"), { ssr: false });

interface GlobeWrapperProps {
  events: {
    title: string;
    lat: number;
    lng: number;
    slug: string;
    category: string;
    date: string;
  }[];
}

export default function GlobeWrapper({ events }: GlobeWrapperProps) {
  return <Globe events={events} />;
}

