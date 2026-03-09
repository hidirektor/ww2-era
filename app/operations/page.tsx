import { Suspense } from "react";
import { Metadata } from "next";
import { getAllMeta, getUniqueCountries, getUniqueRegions, filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata: Metadata = {
  title: "Operations & Battles — WW2 Archive",
  description: "Detailed documentation of military operations and major battles of World War II.",
};

export default async function OperationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const entries = getAllMeta("operations");
  const countries = getUniqueCountries();
  const regions = getUniqueRegions();
  const battleTypes = [...new Set(entries.map((e) => e.battleType).filter(Boolean))] as string[];
  const branches = [...new Set(entries.map((e) => e.militaryBranch).filter(Boolean))] as string[];

  const filtered = filterEntries(entries, {
    year: params.year,
    country: params.country,
    region: params.region,
    battleType: params.battleType,
    militaryBranch: params.militaryBranch,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Operations & Battles" }]} />
      <PageHeader
        title="Operations & Battles"
        description="Detailed documentation of military operations including strategic planning, execution, and outcomes. From large-scale invasions to decisive engagements."
        icon="⚔️"
        count={filtered.length}
      />
      <Suspense fallback={null}>
        <FilterBar
          countries={countries}
          regions={regions}
          battleTypes={battleTypes}
          branches={branches}
          showBattleTypes={true}
          showBranches={true}
        />
      </Suspense>
      <EntryGrid entries={filtered} />
    </div>
  );
}

