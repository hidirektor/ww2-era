import { SourceReference } from "@/types/content";

interface CitationProps {
  source: SourceReference;
  index?: number;
}

export default function Citation({ source, index }: CitationProps) {
  return (
    <div className="flex gap-3 py-2">
      {index !== undefined && (
        <span className="text-primary font-mono text-sm font-bold min-w-[1.5rem]">
          [{index + 1}]
        </span>
      )}
      <div className="text-sm text-base-content/80">
        <span>{source.author}. </span>
        <em>{source.title}</em>
        {source.publisher && <span>. {source.publisher}</span>}
        <span>, {source.year}.</span>
        {source.isbn && (
          <span className="text-base-content/50"> ISBN: {source.isbn}.</span>
        )}
        {source.pages && (
          <span className="text-base-content/50"> pp. {source.pages}.</span>
        )}
        {source.url && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-primary hover:underline"
          >
            [Link]
          </a>
        )}
      </div>
    </div>
  );
}

