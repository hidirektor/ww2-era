import Link from "next/link";
import { EntryMeta } from "@/types/content";

interface EntryCardProps {
  entry: EntryMeta;
}

const categoryIcons: Record<string, string> = {
  events: "📅",
  people: "👤",
  countries: "🏳️",
  operations: "⚔️",
  equipment: "🔧",
  sources: "📚",
};

const categoryColors: Record<string, string> = {
  events: "badge-primary",
  people: "badge-secondary",
  countries: "badge-accent",
  operations: "badge-warning",
  equipment: "badge-info",
  sources: "badge-success",
};

export default function EntryCard({ entry }: EntryCardProps) {
  return (
    <Link href={`/${entry.category}/${entry.slug}`}>
      <div className="card bg-base-200 hover:bg-base-300 transition-all duration-200 shadow-sm hover:shadow-md h-full cursor-pointer group border border-base-300 hover:border-primary/30">
        <div className="card-body p-5">
          <div className="flex items-start justify-between gap-2">
            <span className={`badge ${categoryColors[entry.category]} badge-sm`}>
              {categoryIcons[entry.category]} {entry.category}
            </span>
            <span className="text-xs text-base-content/50">
              {new Date(entry.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>

          <h3 className="card-title text-base group-hover:text-primary transition-colors mt-1">
            {entry.title}
          </h3>

          <p className="text-sm text-base-content/60 line-clamp-3 leading-relaxed">
            {entry.summary}
          </p>

          <div className="flex flex-wrap gap-1 mt-auto pt-3">
            {entry.country.slice(0, 3).map((c) => (
              <span key={c} className="badge badge-outline badge-xs">
                {c}
              </span>
            ))}
            {entry.country.length > 3 && (
              <span className="badge badge-ghost badge-xs">
                +{entry.country.length - 3}
              </span>
            )}
          </div>

          {entry.region && (
            <div className="text-xs text-base-content/40 mt-1">
              📍 {entry.region}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

