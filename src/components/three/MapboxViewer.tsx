"use client";

import {useCallback, useMemo, useState} from "react";
import type {MarkerEvent} from "react-map-gl/mapbox";
import Map, {Marker, NavigationControl, Popup} from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import {useRouter} from "next/navigation";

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

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

const categoryColors: Record<string, string> = {
  events: "#C2B280",
  operations: "#6B7053",
  people: "#4F6D7A",
  countries: "#A08C63",
  equipment: "#6C6F73",
  sources: "#8B3A2E",
};

export default function MapboxViewer({ events, mapboxToken }: MapboxViewerProps) {
  const [popupInfo, setPopupInfo] = useState<GlobeEvent | null>(null);
  const router = useRouter();
  const token = mapboxToken || MAPBOX_TOKEN;

  const markers = useMemo(
    () =>
      events.map((event) => (
        <Marker
          key={`${event.slug}-${event.lat}-${event.lng}`}
          longitude={event.lng}
          latitude={event.lat}
          anchor="center"
          onClick={(e: MarkerEvent<MouseEvent>) => {
            e.originalEvent.stopPropagation();
            setPopupInfo(event);
          }}
        >
          <div
            className="relative cursor-pointer group"
            title={event.title}
          >
            {/* Pulse animation */}
            <div
              className="absolute inset-0 rounded-full animate-ping opacity-30"
              style={{
                backgroundColor: categoryColors[event.category] || "#C2B280",
                animationDuration: "2s",
              }}
            />
            {/* Marker dot */}
            <div
              className="w-3 h-3 rounded-full border-2 border-white/60 shadow-lg transition-transform group-hover:scale-150"
              style={{
                backgroundColor: categoryColors[event.category] || "#C2B280",
                boxShadow: `0 0 8px ${categoryColors[event.category] || "#C2B280"}80`,
              }}
            />
          </div>
        </Marker>
      )),
    [events]
  );

  const handleNavigate = useCallback(
    (slug: string, category: string) => {
      router.push(`/${category}/${slug}`);
    },
    [router]
  );

  if (!token) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-ww2-bg text-ww2-text-sec">
        <p>Mapbox token is missing. Please set NEXT_PUBLIC_MAPBOX_TOKEN in your .env file.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Map
        initialViewState={{
          longitude: 15,
          latitude: 48,
          zoom: 3.5,
          pitch: 30,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={token}
        attributionControl={false}
        onClick={() => setPopupInfo(null)}
        fog={{
          color: "#1C1A17",
          "high-color": "#2A2723",
          "horizon-blend": 0.1,
          "space-color": "#1C1A17",
          "star-intensity": 0.3,
        }}
      >
        <NavigationControl position="bottom-right" showCompass showZoom />

        {markers}

        {popupInfo && (
          <Popup
            longitude={popupInfo.lng}
            latitude={popupInfo.lat}
            anchor="bottom"
            onClose={() => setPopupInfo(null)}
            closeOnClick={false}
            className="ww2-popup"
          >
            <div
              className="cursor-pointer px-1 py-0.5"
              onClick={() => handleNavigate(popupInfo.slug, popupInfo.category)}
            >
              <div
                className="text-xs font-bold uppercase tracking-wider mb-0.5"
                style={{ color: categoryColors[popupInfo.category] || "#C2B280" }}
              >
                {popupInfo.category}
              </div>
              <div className="font-heading font-bold text-sm text-gray-100 leading-tight">
                {popupInfo.title}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{popupInfo.date}</div>
              <div className="text-[10px] text-gray-500 mt-1 underline">Click to view →</div>
            </div>
          </Popup>
        )}
      </Map>

      {/* Legend */}
      <div className="absolute bottom-20 right-4 z-10 bg-ww2-bg-sec/80 backdrop-blur-md border border-ww2-steel/40 px-3 py-2 rounded shadow-lg">
        <div className="text-[10px] uppercase tracking-wider text-ww2-text-muted mb-1 font-bold">Legend</div>
        <div className="flex flex-col gap-1">
          {Object.entries(categoryColors).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-[10px] text-ww2-text-sec capitalize">{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
