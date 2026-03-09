import { MDXRemoteProps } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";

function H2(props: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      className="text-2xl font-bold mt-10 mb-4 pb-2 border-b border-base-300 text-base-content scroll-mt-20"
      {...props}
    />
  );
}

function H3(props: ComponentPropsWithoutRef<"h3">) {
  return (
    <h3
      className="text-xl font-semibold mt-8 mb-3 text-base-content scroll-mt-20"
      {...props}
    />
  );
}

function H4(props: ComponentPropsWithoutRef<"h4">) {
  return (
    <h4
      className="text-lg font-semibold mt-6 mb-2 text-base-content/90 scroll-mt-20"
      {...props}
    />
  );
}

function P(props: ComponentPropsWithoutRef<"p">) {
  return (
    <p className="text-base leading-relaxed mb-4 text-base-content/80" {...props} />
  );
}

function Strong(props: ComponentPropsWithoutRef<"strong">) {
  return <strong className="font-semibold text-base-content" {...props} />;
}

function Em(props: ComponentPropsWithoutRef<"em">) {
  return <em className="italic text-base-content/90" {...props} />;
}

function Blockquote(props: ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      className="border-l-4 border-primary pl-5 py-2 my-6 bg-base-200/50 rounded-r-lg text-base-content/75 italic"
      {...props}
    />
  );
}

function Ul(props: ComponentPropsWithoutRef<"ul">) {
  return (
    <ul className="list-disc list-inside space-y-2 mb-4 ml-2 text-base-content/80" {...props} />
  );
}

function Ol(props: ComponentPropsWithoutRef<"ol">) {
  return (
    <ol className="list-decimal list-inside space-y-2 mb-4 ml-2 text-base-content/80" {...props} />
  );
}

function Li(props: ComponentPropsWithoutRef<"li">) {
  return <li className="leading-relaxed" {...props} />;
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="overflow-x-auto my-6 rounded-lg border border-base-300">
      <table className="table table-zebra w-full" {...props} />
    </div>
  );
}

function Th(props: ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className="bg-base-300 text-base-content font-semibold text-sm uppercase tracking-wider"
      {...props}
    />
  );
}

function Td(props: ComponentPropsWithoutRef<"td">) {
  return <td className="text-sm text-base-content/80" {...props} />;
}

function Hr() {
  return <hr className="my-8 border-base-300" />;
}

function A(props: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    />
  );
}

export const mdxComponents: MDXRemoteProps["components"] = {
  h2: H2,
  h3: H3,
  h4: H4,
  p: P,
  strong: Strong,
  em: Em,
  blockquote: Blockquote,
  ul: Ul,
  ol: Ol,
  li: Li,
  table: Table,
  th: Th,
  td: Td,
  hr: Hr,
  a: A,
};

