import { Suspense } from "react";
import { getAllMeta, getUniqueCountries, getUniqueRegions } from "@/lib/content";
import { filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata = {
  title: "Timeline — WW2 Archive",
  description: "A chronological timeline of World War II events from 1939 to 1945.",
};

function TimelineContent({ searchParams }: { searchParams: Record<string, string> }) {
  const allEntries = getAllMeta();
  const countries = getUniqueCountries();
  const regions = getUniqueRegions();

  const filtered = filterEntries(allEntries, {
    year: searchParams.year,
    country: searchParams.country,
    region: searchParams.region,
  });

  // Group by year
  const groupedByYear: Record<string, typeof filtered> = {};
  filtered.forEach((entry) => {
    const year = new Date(entry.date).getFullYear().toString();
    if (!groupedByYear[year]) groupedByYear[year] = [];
    groupedByYear[year].push(entry);
  });

  const sortedYears = Object.keys(groupedByYear).sort();

  return (
    <div>
      <Suspense fallback={null}>
        <FilterBar
          countries={countries}
          regions={regions}
          showBattleTypes={false}
          showBranches={false}
          showRoles={false}
        />
      </Suspense>

      {sortedYears.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No entries found</h3>
          <p className="text-base-content/60">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {sortedYears.map((year) => (
            <div key={year}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-4xl font-bold text-primary">{year}</h2>
                <div className="h-px flex-1 bg-base-300"></div>
                <span className="badge badge-outline">
                  {groupedByYear[year].length} entries
                </span>
              </div>
              <EntryGrid entries={groupedByYear[year]} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function TimelinePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Timeline" }]} />
      <PageHeader
        title="Timeline"
        description="A chronological timeline of World War II from 1939 to 1945. Explore events year by year, filtered by country, region, and more."
        icon="📅"
      />
      <TimelineContent searchParams={params} />
    </div>
  );
}

