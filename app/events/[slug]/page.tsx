import { notFound } from "next/navigation";
import { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllSlugs, getEntryBySlug, getRelatedEntries } from "@/lib/content";
import { mdxComponents } from "@/components/content/MDXComponents";
import EntryHeader from "@/components/content/EntryHeader";
import SourceList from "@/components/content/SourceList";
import FurtherReading from "@/components/content/FurtherReading";
import Sidebar from "@/components/layout/Sidebar";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

export function generateStaticParams() {
  const slugs = getAllSlugs("events");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntryBySlug("events", slug);
  if (!entry) return { title: "Not Found" };
  return {
    title: `${entry.meta.title} — WW2 Archive`,
    description: entry.meta.summary,
  };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntryBySlug("events", slug);
  if (!entry) notFound();

  const relatedEntries = getRelatedEntries(entry.meta.relatedSlugs);

  const headings = entry.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace("## ", ""));

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <Breadcrumbs
        items={[
          { label: "Events", href: "/events" },
          { label: entry.meta.title },
        ]}
      />
      <div className="flex flex-col lg:flex-row gap-8">
        <article className="flex-1 min-w-0">
          <EntryHeader entry={entry.meta} />
          <div className="prose-archive">
            <MDXRemote
              source={entry.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug],
                },
              }}
            />
          </div>
          <SourceList sources={entry.meta.sources} />
          <FurtherReading sources={entry.meta.furtherReading} />
        </article>
        <Sidebar
          entry={entry.meta}
          relatedEntries={relatedEntries}
          headings={headings}
        />
      </div>
    </div>
  );
}

