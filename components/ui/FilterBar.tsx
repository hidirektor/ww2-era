"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface FilterBarProps {
  countries?: string[];
  regions?: string[];
  years?: string[];
  battleTypes?: string[];
  branches?: string[];
  roles?: string[];
  showYears?: boolean;
  showCountries?: boolean;
  showRegions?: boolean;
  showBattleTypes?: boolean;
  showBranches?: boolean;
  showRoles?: boolean;
}

export default function FilterBar({
  countries = [],
  regions = [],
  years = [],
  battleTypes = [],
  branches = [],
  roles = [],
  showYears = true,
  showCountries = true,
  showRegions = true,
  showBattleTypes = false,
  showBranches = false,
  showRoles = false,
}: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const defaultYears = years.length > 0 ? years : ["1939", "1940", "1941", "1942", "1943", "1944", "1945"];

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`?${params.toString()}`);
    },
    [router, searchParams]
  );

  const clearFilters = () => {
    router.push("?");
  };

  const hasActiveFilters = searchParams.toString().length > 0;

  return (
    <div className="bg-base-200 rounded-lg p-4 mb-6 border border-base-300">
      <div className="flex flex-wrap gap-3 items-end">
        {showYears && (
          <div className="form-control w-full sm:w-auto">
            <label className="label py-1">
              <span className="label-text text-xs uppercase tracking-wider">Year</span>
            </label>
            <select
              className="select select-sm select-bordered bg-base-300 w-full sm:w-32"
              value={searchParams.get("year") || ""}
              onChange={(e) => updateFilter("year", e.target.value)}
            >
              <option value="">All Years</option>
              {defaultYears.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        )}

        {showCountries && countries.length > 0 && (
          <div className="form-control w-full sm:w-auto">
            <label className="label py-1">
              <span className="label-text text-xs uppercase tracking-wider">Country</span>
            </label>
            <select
              className="select select-sm select-bordered bg-base-300 w-full sm:w-40"
              value={searchParams.get("country") || ""}
              onChange={(e) => updateFilter("country", e.target.value)}
            >
              <option value="">All Countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        )}

        {showRegions && regions.length > 0 && (
          <div className="form-control w-full sm:w-auto">
            <label className="label py-1">
              <span className="label-text text-xs uppercase tracking-wider">Region</span>
            </label>
            <select
              className="select select-sm select-bordered bg-base-300 w-full sm:w-40"
              value={searchParams.get("region") || ""}
              onChange={(e) => updateFilter("region", e.target.value)}
            >
              <option value="">All Regions</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        )}

        {showBattleTypes && battleTypes.length > 0 && (
          <div className="form-control w-full sm:w-auto">
            <label className="label py-1">
              <span className="label-text text-xs uppercase tracking-wider">Battle Type</span>
            </label>
            <select
              className="select select-sm select-bordered bg-base-300 w-full sm:w-40"
              value={searchParams.get("battleType") || ""}
              onChange={(e) => updateFilter("battleType", e.target.value)}
            >
              <option value="">All Types</option>
              {battleTypes.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        )}

        {showBranches && branches.length > 0 && (
          <div className="form-control w-full sm:w-auto">
            <label className="label py-1">
              <span className="label-text text-xs uppercase tracking-wider">Branch</span>
            </label>
            <select
              className="select select-sm select-bordered bg-base-300 w-full sm:w-40"
              value={searchParams.get("militaryBranch") || ""}
              onChange={(e) => updateFilter("militaryBranch", e.target.value)}
            >
              <option value="">All Branches</option>
              {branches.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        )}

        {showRoles && roles.length > 0 && (
          <div className="form-control w-full sm:w-auto">
            <label className="label py-1">
              <span className="label-text text-xs uppercase tracking-wider">Role</span>
            </label>
            <select
              className="select select-sm select-bordered bg-base-300 w-full sm:w-40"
              value={searchParams.get("personRole") || ""}
              onChange={(e) => updateFilter("personRole", e.target.value)}
            >
              <option value="">All Roles</option>
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        )}

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="btn btn-sm btn-ghost text-error"
          >
            ✕ Clear
          </button>
        )}
      </div>
    </div>
  );
}

