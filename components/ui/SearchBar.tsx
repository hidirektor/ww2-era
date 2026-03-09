"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { SearchableEntry } from "@/types/content";

const categoryIcons: Record<string, string> = {
  events: "📅",
  people: "👤",
  countries: "🏳️",
  operations: "⚔️",
  equipment: "🔧",
  sources: "📚",
};

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchableEntry[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState<Fuse<SearchableEntry> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/search-index")
      .then((res) => res.json())
      .then((data: SearchableEntry[]) => {
        const fuse = new Fuse(data, {
          keys: ["title", "summary", "tags", "country"],
          threshold: 0.3,
          includeScore: true,
        });
        setIndex(fuse);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (!index || value.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    const searchResults = index.search(value).slice(0, 8);
    setResults(searchResults.map((r) => r.item));
    setIsOpen(true);
  };

  const handleSelect = (entry: SearchableEntry) => {
    setIsOpen(false);
    setQuery("");
    router.push(`/${entry.category}/${entry.slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && query.length >= 2) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="form-control">
        <div className="input input-sm input-bordered flex items-center gap-2 bg-base-300/50 w-48 lg:w-64">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 opacity-50"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search archive..."
            className="grow bg-transparent outline-none text-sm"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => results.length > 0 && setIsOpen(true)}
          />
        </div>
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-base-200 rounded-lg shadow-xl border border-base-300 z-50 max-h-96 overflow-y-auto">
          <ul className="menu p-2">
            {results.map((entry) => (
              <li key={`${entry.category}-${entry.slug}`}>
                <button
                  onClick={() => handleSelect(entry)}
                  className="flex flex-col items-start gap-0.5 py-2"
                >
                  <div className="flex items-center gap-2 w-full">
                    <span className="text-xs">{categoryIcons[entry.category]}</span>
                    <span className="font-medium text-sm truncate">{entry.title}</span>
                    <span className="badge badge-xs badge-primary ml-auto">{entry.category}</span>
                  </div>
                  <span className="text-xs text-base-content/50 line-clamp-1 pl-5">
                    {entry.summary}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-base-300 p-2">
            <button
              onClick={() => {
                setIsOpen(false);
                router.push(`/search?q=${encodeURIComponent(query)}`);
              }}
              className="btn btn-ghost btn-sm btn-block text-xs"
            >
              View all results →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

