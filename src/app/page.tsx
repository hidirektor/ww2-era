import Link from "next/link";
import {getAllMeta, getTimelineEvents} from "@/lib/content";
import EntryCard from "@/components/content/EntryCard";
import MapboxViewer from "@/components/three/MapboxViewer";
import TimelineWrapper from "@/components/three/TimelineWrapper";

const sections = [
	{
		title: "Timeline",
		description: "Explore the chronological progression of World War II from 1939 to 1945",
		href: "/timeline",
		icon: "📅",
	},
	{
		title: "Events",
		description: "Major historical events, battles, political decisions, and turning points",
		href: "/events",
		icon: "⚡",
	},
	{
		title: "Countries",
		description: "The role of each nation in the war, from pre-war conditions to outcomes",
		href: "/countries",
		icon: "🏳️",
	},
	{
		title: "People",
		description: "Political leaders, military commanders, scientists, and key figures",
		href: "/people",
		icon: "👤",
	},
	{
		title: "Operations",
		description: "Detailed documentation of military operations and major battles",
		href: "/operations",
		icon: "⚔️",
	},
	{
		title: "Equipment",
		description: "Technical and historical documentation of military equipment",
		href: "/equipment",
		icon: "🔧",
	},
	{
		title: "Sources",
		description: "Books, films, documentaries, academic papers, and official documents",
		href: "/sources",
		icon: "📚",
	},
];

export default function HomePage() {
	const allEntries = getAllMeta();
	const recentEntries = allEntries.slice(0, 6);
	const timelineEvents = getTimelineEvents();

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

	const timeline3DEvents = timelineEvents.map((e) => ({
		title: e.title,
		date: e.date,
		slug: e.slug,
		category: e.category,
		summary: e.summary,
	}));

	const stats = [
		{ label: "Total Entries", value: allEntries.length },
		{
			label: "Countries",
			value: new Set(allEntries.flatMap((e) => e.country)).size,
		},
		{
			label: "Categories",
			value: new Set(allEntries.map((e) => e.category)).size,
		},
		{
			label: "Sources Cited",
			value: allEntries.reduce((sum, e) => sum + e.sources.length, 0),
		},
	];

	return (
		<div>
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-base-200 to-base-100">
				<div className="max-w-[90rem] mx-auto px-4 lg:px-8 py-8 lg:py-16">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
						<div className="lg:col-span-5">
							<div className="text-xs font-source-sans uppercase tracking-[0.3em] text-ww2-khaki font-bold mb-4">
								Interactive Historical Database
							</div>
							<h1 className="text-4xl lg:text-5xl xl:text-6xl font-heading font-bold tracking-tight leading-tight mb-6">
								World War II
								<br />
								<span className="text-ww2-olive text-3xl lg:text-4xl xl:text-5xl mt-2 block">Research Archive</span>
							</h1>
							<p className="text-lg lg:text-xl font-body text-ww2-text-sec leading-relaxed mb-8 max-w-xl">
								A neutral, academically structured digital archive documenting
								the Second World War through verified historical sources,
								multimedia, and comprehensive interactive cartography.
							</p>
							<div className="flex flex-wrap gap-3">
								<Link href="/timeline" className="btn bg-ww2-olive text-ww2-bg hover:bg-ww2-khaki border-none font-bold rounded shadow-lg">
									Explore Timeline
								</Link>
								<Link href="/events" className="btn btn-outline border-ww2-steel text-ww2-text-pri hover:bg-ww2-bg-sec hover:border-ww2-olive rounded">
									Browse Archive
								</Link>
							</div>
						</div>
						<div className="lg:col-span-7 h-[50vh] lg:h-[70vh] min-h-[400px]">
							<MapboxViewer events={globeEvents} />
						</div>
					</div>
				</div>
			</section>

			{/* Stats */}
			<section className="bg-base-200/50 border-y border-base-300">
				<div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
					<div className="stats stats-vertical md:stats-horizontal w-full bg-transparent">
						{stats.map((stat) => (
							<div key={stat.label} className="stat">
								<div className="stat-title text-xs uppercase tracking-wider">
									{stat.label}
								</div>
								<div className="stat-value text-primary text-2xl">
									{stat.value}
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Archive Sections */}
			<section className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
				<div className="text-center mb-12">
					<h2 className="text-3xl font-bold mb-3">Archive Sections</h2>
					<p className="text-base-content/60 max-w-2xl mx-auto">
						Navigate through comprehensive historical documentation organized by
						category. Each section contains detailed, source-cited entries
						following academic standards.
					</p>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
					{sections.map((section) => (
						<Link key={section.href} href={section.href}>
							<div className="card bg-base-200 hover:bg-base-300 transition-all duration-200 h-full border border-base-300 hover:border-primary/30 cursor-pointer group">
								<div className="card-body p-5">
									<div className="text-3xl mb-2">{section.icon}</div>
									<h3 className="card-title text-lg group-hover:text-primary transition-colors">
										{section.title}
									</h3>
									<p className="text-sm text-base-content/60">
										{section.description}
									</p>
								</div>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* 3D Timeline Preview */}
			{timeline3DEvents.length > 0 && (
				<section className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
					<div className="text-center mb-8">
						<h2 className="text-3xl font-bold mb-3">Interactive Timeline</h2>
						<p className="text-base-content/60 max-w-2xl mx-auto">
							Explore World War II events in an interactive 3D timeline.
							Hover over nodes to see details, click to read more.
							Drag to rotate, scroll to zoom.
						</p>
					</div>
					<TimelineWrapper events={timeline3DEvents} />
				</section>
			)}

			{/* Recent Entries */}
			{recentEntries.length > 0 && (
				<section className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
					<div className="flex items-center justify-between mb-8">
						<div>
							<h2 className="text-3xl font-bold">Archive Entries</h2>
							<p className="text-base-content/60 mt-1">
								Browse recent additions to the archive
							</p>
						</div>
						<Link href="/events" className="btn btn-outline btn-sm">
							View All →
						</Link>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						{recentEntries.map((entry) => (
							<EntryCard key={`${entry.category}-${entry.slug}`} entry={entry} />
						))}
					</div>
				</section>
			)}

			{/* Academic Note */}
			<section className="bg-base-200/50 border-t border-base-300">
				<div className="max-w-4xl mx-auto px-4 lg:px-8 py-12 text-center">
					<div className="text-3xl mb-4">📖</div>
					<h2 className="text-2xl font-bold mb-3">Academic Integrity</h2>
					<p className="text-base-content/60 leading-relaxed">
						This archive presents verified historical information supported by
						academic sources, official archives, and scholarly research. All
						entries follow a standardized format with proper citations and
						references. Where historical interpretations differ, multiple
						perspectives are presented to maintain neutrality and scholarly
						integrity.
					</p>
				</div>
			</section>
		</div>
	);
}
