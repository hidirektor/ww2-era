import { Suspense } from "react";
import { Metadata } from "next";
import { getAllMeta, getUniqueCountries, filterEntries } from "@/lib/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FilterBar from "@/components/ui/FilterBar";
import { PageHeader, EntryGrid } from "@/components/ui/PageComponents";

export const metadata: Metadata = {
  title: "Sources & Media — WW2 Archive",
  description: "A curated archive of books, films, documentaries, academic papers, historical photographs, and official documents related to World War II.",
};

export default async function SourcesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const entries = getAllMeta("sources");
  const countries = getUniqueCountries();

  const filtered = filterEntries(entries, {
    country: params.country,
    tag: params.tag,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Sources & Media" }]} />
      <PageHeader
        title="Sources & Media Archive"
        description="A curated collection of books, films, documentaries, academic papers, historical photographs, and official documents relating to World War II."
        icon="📚"
        count={filtered.length}
      />
      <Suspense fallback={null}>
        <FilterBar
          countries={countries}
          showYears={false}
          showRegions={false}
        />
      </Suspense>
      <EntryGrid entries={filtered} />
    </div>
  );
}

