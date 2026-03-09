import { Suspense } from "react";
import { Metadata } from "next";
import { getAllMeta, getUniqueRegions, filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata: Metadata = {
  title: "Countries — WW2 Archive",
  description: "Explore the role of each country in World War II, including pre-war conditions, wartime actions, military strategy, and outcomes.",
};

export default async function CountriesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const entries = getAllMeta("countries");
  const regions = getUniqueRegions();
  const filtered = filterEntries(entries, { region: params.region });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Countries" }]} />
      <PageHeader
        title="Countries"
        description="Explore the role, strategy, and impact of each nation involved in World War II — from pre-war conditions through wartime actions to postwar outcomes."
        icon="🏳️"
        count={filtered.length}
      />
      <Suspense fallback={null}>
        <FilterBar regions={regions} showYears={false} showCountries={false} />
      </Suspense>
      <EntryGrid entries={filtered} />
    </div>
  );
}

