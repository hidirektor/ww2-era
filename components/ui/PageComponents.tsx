import { EntryMeta } from "@/types/content";
import EntryCard from "@/components/content/EntryCard";

interface PageHeaderProps {
  title: string;
  description: string;
  icon?: string;
  count?: number;
}

export function PageHeader({ title, description, icon, count }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        {icon && <span className="text-3xl">{icon}</span>}
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">{title}</h1>
        {count !== undefined && (
          <span className="badge badge-primary badge-lg">{count}</span>
        )}
      </div>
      <p className="text-base-content/60 text-lg max-w-3xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}

interface EntryGridProps {
  entries: EntryMeta[];
}

export function EntryGrid({ entries }: EntryGridProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold mb-2">No entries found</h3>
        <p className="text-base-content/60">
          Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {entries.map((entry) => (
        <EntryCard key={`${entry.category}-${entry.slug}`} entry={entry} />
      ))}
    </div>
  );
}

interface StatsBarProps {
  stats: { label: string; value: string | number }[];
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-200 w-full mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="stat">
          <div className="stat-title text-xs uppercase tracking-wider">{stat.label}</div>
          <div className="stat-value text-primary text-2xl">{stat.value}</div>
        </div>
      ))}
    </div>
  );
}

