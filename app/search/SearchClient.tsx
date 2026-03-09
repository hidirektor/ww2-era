"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import { SearchableEntry } from "@/types/content";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

const categoryIcons: Record<string, string> = {
  events: "📅",
  people: "👤",
  countries: "🏳️",
  operations: "⚔️",
  equipment: "🔧",
  sources: "📚",
};

export default function SearchClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [allEntries, setAllEntries] = useState<SearchableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/search-index")
      .then((res) => res.json())
      .then((data) => {
        setAllEntries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const fuse = useMemo(
    () =>
      new Fuse(allEntries, {
        keys: [
          { name: "title", weight: 2 },
          { name: "summary", weight: 1 },
          { name: "tags", weight: 1.5 },
          { name: "country", weight: 1 },
          { name: "region", weight: 0.5 },
        ],
        threshold: 0.35,
        includeScore: true,
      }),
    [allEntries]
  );

  const results = useMemo(() => {
    if (!query || query.length < 2) return [];
    return fuse.search(query).map((r) => r.item);
  }, [query, fuse]);

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Search" }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">🔍 Search Archive</h1>
        <div className="form-control">
          <input
            type="text"
            placeholder="Search events, people, operations, equipment..."
            className="input input-bordered input-lg bg-base-200 w-full"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-base-content/60">Loading search index...</p>
        </div>
      ) : query.length < 2 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">📖</div>
          <p className="text-base-content/60">
            Enter at least 2 characters to search the archive.
          </p>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No results found</h3>
          <p className="text-base-content/60">
            No entries match &ldquo;{query}&rdquo;. Try different keywords.
          </p>
        </div>
      ) : (
        <div>
          <p className="text-sm text-base-content/60 mb-4">
            {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
          <div className="space-y-3">
            {results.map((entry) => (
              <Link
                key={`${entry.category}-${entry.slug}`}
                href={`/${entry.category}/${entry.slug}`}
                className="block"
              >
                <div className="card bg-base-200 hover:bg-base-300 transition-all border border-base-300 hover:border-primary/30">
                  <div className="card-body p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xl mt-0.5">{categoryIcons[entry.category]}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold hover:text-primary transition-colors">
                            {entry.title}
                          </h3>
                          <span className="badge badge-primary badge-xs">{entry.category}</span>
                        </div>
                        <p className="text-sm text-base-content/60 line-clamp-2">
                          {entry.summary}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {entry.country.slice(0, 3).map((c) => (
                            <span key={c} className="badge badge-outline badge-xs">{c}</span>
                          ))}
                          {entry.date && (
                            <span className="text-xs text-base-content/40">
                              {new Date(entry.date).getFullYear()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


