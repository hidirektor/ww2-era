import Link from "next/link";
import { EntryMeta } from "@/types/content";

interface SidebarProps {
  entry: EntryMeta;
  relatedEntries?: EntryMeta[];
  headings?: string[];
}

export default function Sidebar({ entry, relatedEntries = [], headings = [] }: SidebarProps) {
  const categoryLabels: Record<string, string> = {
    events: "Events",
    people: "People",
    countries: "Countries",
    operations: "Operations",
    equipment: "Equipment",
    sources: "Sources",
  };

  return (
    <aside className="w-full lg:w-80 space-y-6">
      {/* Quick Facts */}
      <div className="card bg-base-200 shadow-sm">
        <div className="card-body p-4">
          <h3 className="card-title text-sm uppercase tracking-wider text-primary">
            Quick Facts
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-base-content/60">Category</span>
              <Link
                href={`/${entry.category}`}
                className="badge badge-primary badge-sm"
              >
                {categoryLabels[entry.category]}
              </Link>
            </div>
            <div className="flex justify-between">
              <span className="text-base-content/60">Date</span>
              <span>{new Date(entry.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
            </div>
            {entry.endDate && (
              <div className="flex justify-between">
                <span className="text-base-content/60">End Date</span>
                <span>{new Date(entry.endDate).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
              </div>
            )}
            {entry.region && (
              <div className="flex justify-between">
                <span className="text-base-content/60">Region</span>
                <span>{entry.region}</span>
              </div>
            )}
            {entry.militaryBranch && (
              <div className="flex justify-between">
                <span className="text-base-content/60">Branch</span>
                <span>{entry.militaryBranch}</span>
              </div>
            )}
            {entry.battleType && (
              <div className="flex justify-between">
                <span className="text-base-content/60">Type</span>
                <span className="capitalize">{entry.battleType}</span>
              </div>
            )}
            {entry.personRole && (
              <div className="flex justify-between">
                <span className="text-base-content/60">Role</span>
                <span>{entry.personRole}</span>
              </div>
            )}
            {entry.casualties && (
              <>
                <div className="divider my-1 text-xs">Casualties</div>
                {entry.casualties.military && (
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Military</span>
                    <span className="text-sm">{entry.casualties.military}</span>
                  </div>
                )}
                {entry.casualties.civilian && (
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Civilian</span>
                    <span className="text-sm">{entry.casualties.civilian}</span>
                  </div>
                )}
                {entry.casualties.total && (
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Total</span>
                    <span className="text-sm font-medium">{entry.casualties.total}</span>
                  </div>
                )}
              </>
            )}
          </div>
          {/* Countries */}
          {entry.country.length > 0 && (
            <div className="mt-3">
              <span className="text-xs text-base-content/60 uppercase tracking-wider">Countries</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {entry.country.map((c) => (
                  <span key={c} className="badge badge-outline badge-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
          {/* Tags */}
          {entry.tags.length > 0 && (
            <div className="mt-3">
              <span className="text-xs text-base-content/60 uppercase tracking-wider">Tags</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {entry.tags.map((t) => (
                  <span key={t} className="badge badge-ghost badge-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Table of Contents */}
      {headings.length > 0 && (
        <div className="card bg-base-200 shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title text-sm uppercase tracking-wider text-primary">
              Contents
            </h3>
            <ul className="space-y-1">
              {headings.map((heading) => (
                <li key={heading}>
                  <a
                    href={`#${heading.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "")}`}
                    className="text-sm text-base-content/60 hover:text-primary transition-colors block py-0.5"
                  >
                    {heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Related Entries */}
      {relatedEntries.length > 0 && (
        <div className="card bg-base-200 shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title text-sm uppercase tracking-wider text-primary">
              Related Entries
            </h3>
            <ul className="space-y-2">
              {relatedEntries.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/${related.category}/${related.slug}`}
                    className="block hover:bg-base-300 rounded p-2 transition-colors"
                  >
                    <span className="text-sm font-medium">{related.title}</span>
                    <span className="badge badge-primary badge-xs ml-2">
                      {categoryLabels[related.category]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </aside>
  );
}

