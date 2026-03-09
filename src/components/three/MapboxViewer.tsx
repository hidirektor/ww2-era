"use client";

interface GlobeEvent {
  title: string;
  lat: number;
  lng: number;
  slug: string;
  category: string;
  date: string;
}

interface MapboxViewerProps {
  events: GlobeEvent[];
  mapboxToken?: string;
}

export default function MapboxViewer({ events }: MapboxViewerProps) {
  return (
    <div className="w-full h-[500px] rounded-xl overflow-hidden border border-ww2-steel/30 shadow-2xl relative bg-ww2-bg-sec flex flex-col items-center justify-center p-8 text-center text-ww2-text-sec">
      <div className="mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-heading text-ww2-text-pri mb-2">Interactive 3D Map Unavailable</h3>
      <p className="max-w-md text-sm mb-6 font-body">
        The interactive 3D map component requires additional packages that are currently not installed in your Node.js environment.
      </p>
      <div className="text-xs bg-ww2-bg p-3 rounded-md text-left w-full max-w-sm border border-ww2-steel/50 font-mono text-ww2-text-muted">
        <code className="block mb-2 text-ww2-text-pri"># Run this command in terminal:</code>
        <code>npm install mapbox-gl react-map-gl @types/mapbox-gl</code>
      </div>
      <p className="text-xs mt-6 text-ww2-khaki font-medium">Map currently plotting {events.length} historical events</p>
    </div>
  );
}
