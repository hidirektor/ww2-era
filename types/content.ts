export type ContentCategory =
  | "events"
  | "people"
  | "countries"
  | "operations"
  | "equipment"
  | "sources";

export interface SourceReference {
  author: string;
  title: string;
  year: number;
  publisher?: string;
  url?: string;
  isbn?: string;
  pages?: string;
}

export interface EntryMeta {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date string
  endDate?: string;
  category: ContentCategory;
  country: string[];
  region?: string;
  militaryBranch?: string;
  battleType?: string;
  personRole?: string;
  tags: string[];
  relatedSlugs: string[];
  sources: SourceReference[];
  furtherReading: SourceReference[];
  thumbnail?: string;
  model3d?: string;
  casualties?: {
    military?: string;
    civilian?: string;
    total?: string;
  };
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface ContentEntry {
  meta: EntryMeta;
  content: string; // raw MDX content
}

export interface SearchableEntry {
  slug: string;
  title: string;
  summary: string;
  category: ContentCategory;
  date: string;
  country: string[];
  tags: string[];
  region?: string;
  personRole?: string;
  militaryBranch?: string;
  battleType?: string;
}

export interface TimelineEvent {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  summary: string;
  category: ContentCategory;
  country: string[];
  region?: string;
}

