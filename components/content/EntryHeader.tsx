import { EntryMeta } from "@/types/content";

interface EntryHeaderProps {
  entry: EntryMeta;
}

const categoryLabels: Record<string, string> = {
  events: "Historical Event",
  people: "Historical Figure",
  countries: "Country Profile",
  operations: "Military Operation",
  equipment: "Military Equipment",
  sources: "Source Document",
};

export default function EntryHeader({ entry }: EntryHeaderProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <header className="mb-8 pb-6 border-b border-base-300">
      <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">
        {categoryLabels[entry.category]}
      </div>

      <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
        {entry.title}
      </h1>

      <p className="text-lg text-base-content/70 leading-relaxed mb-4 max-w-3xl">
        {entry.summary}
      </p>

      <div className="flex flex-wrap items-center gap-3 text-sm text-base-content/60">
        <div className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatDate(entry.date)}</span>
          {entry.endDate && (
            <span> — {formatDate(entry.endDate)}</span>
          )}
        </div>

        {entry.region && (
          <div className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{entry.region}</span>
          </div>
        )}

        {entry.sources.length > 0 && (
          <div className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span>{entry.sources.length} source{entry.sources.length !== 1 ? "s" : ""} cited</span>
          </div>
        )}
      </div>
    </header>
  );
}

