import Link from "next/link";
import { TimelineEvent } from "@/types/content";

interface TimelineVerticalProps {
  events: TimelineEvent[];
}

const categoryColors: Record<string, string> = {
  events: "timeline-primary",
  people: "timeline-secondary",
  countries: "timeline-accent",
  operations: "timeline-warning",
  equipment: "timeline-info",
  sources: "timeline-success",
};

export default function TimelineVertical({ events }: TimelineVerticalProps) {
  return (
    <ul className="timeline timeline-vertical timeline-snap-icon max-md:timeline-compact">
      {events.map((event, index) => {
        const isLeft = index % 2 === 0;
        const date = new Date(event.date);
        const formattedDate = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });

        return (
          <li key={`${event.category}-${event.slug}`}>
            {index > 0 && <hr className={`bg-primary/30`} />}
            <div className="timeline-middle">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
            </div>
            <div
              className={`${isLeft ? "timeline-start md:text-end" : "timeline-end"} mb-10`}
            >
              <time className="font-mono text-sm text-primary">
                {formattedDate}
              </time>
              <Link
                href={`/${event.category}/${event.slug}`}
                className="block group"
              >
                <div className="text-lg font-bold mt-1 group-hover:text-primary transition-colors">
                  {event.title}
                </div>
                <p className="text-sm text-base-content/60 mt-1 leading-relaxed max-w-md">
                  {event.summary.length > 150
                    ? event.summary.substring(0, 150) + "..."
                    : event.summary}
                </p>
                <div className="flex flex-wrap gap-1 mt-2 md:justify-end">
                  {event.country.slice(0, 3).map((c) => (
                    <span key={c} className="badge badge-outline badge-xs">
                      {c}
                    </span>
                  ))}
                  {event.region && (
                    <span className="badge badge-ghost badge-xs">
                      {event.region}
                    </span>
                  )}
                </div>
              </Link>
            </div>
            <hr className={`bg-primary/30`} />
          </li>
        );
      })}
    </ul>
  );
}

