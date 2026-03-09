import { Suspense } from "react";
import { Metadata } from "next";
import { getAllMeta, getUniqueCountries, filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata: Metadata = {
  title: "Military Equipment — WW2 Archive",
  description: "Technical and historical documentation of World War II military equipment including tanks, aircraft, ships, weapons, and vehicles.",
};

export default async function EquipmentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const entries = getAllMeta("equipment");
  const countries = getUniqueCountries();
  const branches = [...new Set(entries.map((e) => e.militaryBranch).filter(Boolean))] as string[];

  const filtered = filterEntries(entries, {
    country: params.country,
    militaryBranch: params.militaryBranch,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Equipment" }]} />
      <PageHeader
        title="Military Equipment"
        description="Technical specifications and historical documentation of tanks, aircraft, ships, weapons, and vehicles used during World War II."
        icon="🔧"
        count={filtered.length}
      />
      <Suspense fallback={null}>
        <FilterBar
          countries={countries}
          branches={branches}
          showBranches={true}
          showYears={false}
          showRegions={false}
        />
      </Suspense>
      <EntryGrid entries={filtered} />
    </div>
  );
}

