import { Suspense } from "react";
import { Metadata } from "next";
import { getAllMeta, getUniqueCountries, getUniqueRegions, filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata: Metadata = {
  title: "People — WW2 Archive",
  description: "Biographical pages for historical figures of World War II including political leaders, generals, scientists, and important contributors.",
};

export default async function PeoplePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const entries = getAllMeta("people");
  const countries = getUniqueCountries();
  const roles = [...new Set(entries.map((e) => e.personRole).filter(Boolean))] as string[];

  const filtered = filterEntries(entries, {
    country: params.country,
    personRole: params.personRole,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "People" }]} />
      <PageHeader
        title="Historical Figures"
        description="Biographical entries for political leaders, military commanders, scientists, and other key figures who shaped the course of World War II."
        icon="👤"
        count={filtered.length}
      />
      <Suspense fallback={null}>
        <FilterBar
          countries={countries}
          roles={roles}
          showRoles={true}
          showYears={false}
          showRegions={false}
        />
      </Suspense>
      <EntryGrid entries={filtered} />
    </div>
  );
}

