import { SourceReference } from "@/types/content";
import Citation from "./Citation";

interface SourceListProps {
  sources: SourceReference[];
}

export default function SourceList({ sources }: SourceListProps) {
  if (sources.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t border-base-300">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Sources &amp; References
      </h2>
      <div className="bg-base-200 rounded-lg p-4 space-y-1">
        {sources.map((source, i) => (
          <Citation key={i} source={source} index={i} />
        ))}
      </div>
    </div>
  );
}

