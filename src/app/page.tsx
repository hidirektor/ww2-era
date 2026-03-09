import {getAllMeta} from "@/lib/content";
import dynamic from "next/dynamic";
import Link from "next/link";

const MapboxViewer = dynamic(() => import("@/components/three/MapboxViewer"), {
	ssr: false,
	loading: () => (
		<div className="w-full h-full flex items-center justify-center bg-ww2-bg">
			<div className="text-ww2-text-muted text-sm animate-pulse">Loading map...</div>
		</div>
	),
});

export default function HomePage() {
	const allEntries = getAllMeta();
	
	const globeEvents = allEntries
		.filter((e) => e.coordinates)
		.map((e) => ({
			title: e.title,
			lat: e.coordinates!.lat,
			lng: e.coordinates!.lng,
			slug: e.slug,
			category: e.category,
			date: new Date(e.date).toLocaleDateString("en-US", {
				year: "numeric",
				month: "short",
				day: "numeric",
			}),
		}));

	return (
		<div className="relative w-full h-screen overflow-hidden bg-ww2-bg">
			<div className="absolute inset-0 z-0">
				<MapboxViewer events={globeEvents} />
			</div>

			{/* Floating UI Overlay (Non-intrusive) */}
			<div className="absolute top-6 left-6 z-10 pointer-events-none max-w-md">
				<div className="pointer-events-auto bg-ww2-bg-sec/80 backdrop-blur-md border border-ww2-steel/40 p-6 rounded-lg shadow-2xl">
					<div className="text-xs font-source-sans uppercase tracking-[0.3em] text-ww2-khaki font-bold mb-2">
						Interactive Historical Database
					</div>
					<h1 className="text-3xl font-heading font-bold tracking-tight leading-tight mb-2 text-ww2-text-pri">
						World War II
						<br />
						<span className="text-ww2-olive text-2xl">Research Archive</span>
					</h1>
					<p className="text-sm font-body text-ww2-text-sec mb-6">
						Explore the chronology and geography of the Second World War through verified historical sources and multimedia.
					</p>
					
					<div className="flex flex-col gap-2">
						<Link href="/timeline" className="btn btn-sm bg-ww2-olive text-ww2-bg hover:bg-ww2-khaki border-none font-bold rounded shadow-lg w-full">
							Explore Timeline
						</Link>
						<Link href="/events" className="btn btn-sm btn-outline border-ww2-steel text-ww2-text-pri hover:bg-ww2-bg-sec hover:border-ww2-olive rounded w-full">
							Browse Archive
						</Link>
					</div>
				</div>
			</div>
			
			<div className="absolute bottom-6 left-6 z-10 pointer-events-none">
				<div className="pointer-events-auto bg-ww2-bg-sec/80 backdrop-blur-md border border-ww2-steel/40 px-4 py-2 rounded shadow-lg flex items-center gap-4">
					<div className="text-xs font-source-sans uppercase tracking-wider text-ww2-text-sec">
						Total Entries
						<span className="block text-ww2-khaki font-bold text-lg">{allEntries.length}</span>
					</div>
					<div className="w-px h-8 bg-ww2-steel/50"></div>
					<div className="text-xs font-source-sans uppercase tracking-wider text-ww2-text-sec">
						Mapped Events
						<span className="block text-ww2-olive font-bold text-lg">{globeEvents.length}</span>
					</div>
				</div>
			</div>
		</div>
	);
}
