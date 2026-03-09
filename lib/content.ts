import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { ContentCategory, ContentEntry, EntryMeta, SearchableEntry, TimelineEvent } from "@/types/content";

const contentDirectory = path.join(process.cwd(), "content");

export function getContentDirectory(category: ContentCategory): string {
  return path.join(contentDirectory, category);
}

export function getAllSlugs(category: ContentCategory): string[] {
  const dir = getContentDirectory(category);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getEntryBySlug(
  category: ContentCategory,
  slug: string
): ContentEntry | null {
  const filePath = path.join(getContentDirectory(category), `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    meta: {
      slug,
      category,
      title: data.title || "",
      summary: data.summary || "",
      date: data.date || "",
      endDate: data.endDate,
      country: data.country || [],
      region: data.region,
      militaryBranch: data.militaryBranch,
      battleType: data.battleType,
      personRole: data.personRole,
      tags: data.tags || [],
      relatedSlugs: data.relatedSlugs || [],
      sources: data.sources || [],
      furtherReading: data.furtherReading || [],
      thumbnail: data.thumbnail,
      model3d: data.model3d,
      casualties: data.casualties,
      coordinates: data.coordinates,
    },
    content,
  };
}

export function getAllEntries(category?: ContentCategory): ContentEntry[] {
  const categories: ContentCategory[] = category
    ? [category]
    : ["events", "people", "countries", "operations", "equipment", "sources"];

  const entries: ContentEntry[] = [];

  for (const cat of categories) {
    const slugs = getAllSlugs(cat);
    for (const slug of slugs) {
      const entry = getEntryBySlug(cat, slug);
      if (entry) entries.push(entry);
    }
  }

  return entries.sort(
    (a, b) => new Date(a.meta.date).getTime() - new Date(b.meta.date).getTime()
  );
}

export function getAllMeta(category?: ContentCategory): EntryMeta[] {
  return getAllEntries(category).map((e) => e.meta);
}

export function getRelatedEntries(slugs: string[]): EntryMeta[] {
  const allEntries = getAllEntries();
  return allEntries
    .filter((e) => slugs.includes(e.meta.slug))
    .map((e) => e.meta);
}

export function getTimelineEvents(): TimelineEvent[] {
  const entries = getAllEntries();
  return entries
    .filter((e) => e.meta.date)
    .map((e) => ({
      slug: e.meta.slug,
      title: e.meta.title,
      date: e.meta.date,
      endDate: e.meta.endDate,
      summary: e.meta.summary,
      category: e.meta.category,
      country: e.meta.country,
      region: e.meta.region,
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function buildSearchIndex(): SearchableEntry[] {
  const entries = getAllEntries();
  return entries.map((e) => ({
    slug: e.meta.slug,
    title: e.meta.title,
    summary: e.meta.summary,
    category: e.meta.category,
    date: e.meta.date,
    country: e.meta.country,
    tags: e.meta.tags,
    region: e.meta.region,
    personRole: e.meta.personRole,
    militaryBranch: e.meta.militaryBranch,
    battleType: e.meta.battleType,
  }));
}

export function getSlugMap(): Record<string, ContentCategory> {
  const entries = getAllEntries();
  const map: Record<string, ContentCategory> = {};
  for (const entry of entries) {
    map[entry.meta.slug] = entry.meta.category;
  }
  return map;
}

export function getUniqueCountries(): string[] {
  const entries = getAllEntries();
  const countries = new Set<string>();
  entries.forEach((e) => e.meta.country.forEach((c) => countries.add(c)));
  return Array.from(countries).sort();
}

export function getUniqueTags(): string[] {
  const entries = getAllEntries();
  const tags = new Set<string>();
  entries.forEach((e) => e.meta.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getUniqueRegions(): string[] {
  const entries = getAllEntries();
  const regions = new Set<string>();
  entries.forEach((e) => {
    if (e.meta.region) regions.add(e.meta.region);
  });
  return Array.from(regions).sort();
}

export function filterEntries(
  entries: EntryMeta[],
  filters: {
    year?: string;
    country?: string;
    region?: string;
    battleType?: string;
    militaryBranch?: string;
    personRole?: string;
    tag?: string;
  }
): EntryMeta[] {
  let filtered = entries;

  if (filters.year) {
    filtered = filtered.filter((e) => e.date.startsWith(filters.year!));
  }
  if (filters.country) {
    filtered = filtered.filter((e) =>
      e.country.some(
        (c) => c.toLowerCase() === filters.country!.toLowerCase()
      )
    );
  }
  if (filters.region) {
    filtered = filtered.filter(
      (e) => e.region?.toLowerCase() === filters.region!.toLowerCase()
    );
  }
  if (filters.battleType) {
    filtered = filtered.filter(
      (e) => e.battleType?.toLowerCase() === filters.battleType!.toLowerCase()
    );
  }
  if (filters.militaryBranch) {
    filtered = filtered.filter(
      (e) =>
        e.militaryBranch?.toLowerCase() ===
        filters.militaryBranch!.toLowerCase()
    );
  }
  if (filters.personRole) {
    filtered = filtered.filter(
      (e) =>
        e.personRole?.toLowerCase() === filters.personRole!.toLowerCase()
    );
  }
  if (filters.tag) {
    filtered = filtered.filter((e) =>
      e.tags.some((t) => t.toLowerCase() === filters.tag!.toLowerCase())
    );
  }

  return filtered;
}

