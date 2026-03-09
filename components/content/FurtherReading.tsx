import { SourceReference } from "@/types/content";
import Citation from "./Citation";

interface FurtherReadingProps {
  sources: SourceReference[];
  title?: string;
}

export default function FurtherReading({
  sources,
  title = "Further Reading",
}: FurtherReadingProps) {
  if (sources.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t border-base-300">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        {title}
      </h2>
      <div className="bg-base-200 rounded-lg p-4 space-y-1">
        {sources.map((source, i) => (
          <Citation key={i} source={source} />
        ))}
      </div>
    </div>
  );
}

