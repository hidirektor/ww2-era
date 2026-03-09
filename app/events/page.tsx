import { Suspense } from "react";
import { Metadata } from "next";
import { getAllMeta, getUniqueCountries, getUniqueRegions, filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata: Metadata = {
  title: "Events — WW2 Archive",
  description: "Browse historical events of World War II including invasions, declarations of war, major political decisions, and turning points.",
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const entries = getAllMeta("events");
  const countries = getUniqueCountries();
  const regions = getUniqueRegions();
  const filtered = filterEntries(entries, {
    year: params.year,
    country: params.country,
    region: params.region,
    battleType: params.battleType,
  });

  const battleTypes = [...new Set(entries.map((e) => e.battleType).filter(Boolean))] as string[];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Events" }]} />
      <PageHeader
        title="Historical Events"
        description="Browse major historical events of World War II, including invasions, battles, political decisions, treaties, and turning points."
        icon="⚡"
        count={filtered.length}
      />
      <Suspense fallback={null}>
        <FilterBar
          countries={countries}
          regions={regions}
          battleTypes={battleTypes}
          showBattleTypes={true}
        />
      </Suspense>
      <EntryGrid entries={filtered} />
    </div>
  );
}

