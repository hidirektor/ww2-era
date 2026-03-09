"use client";

import dynamic from "next/dynamic";

const VisualTimeline3D = dynamic(() => import("@/components/three/VisualTimeline3D"), {
  ssr: false,
});

interface TimelineWrapperProps {
  events: {
    title: string;
    date: string;
    slug: string;
    category: string;
    summary: string;
  }[];
}

export default function TimelineWrapper({ events }: TimelineWrapperProps) {
  return <VisualTimeline3D events={events} />;
}

