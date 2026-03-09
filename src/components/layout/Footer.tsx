import Link from "next/link";

const footerLinks = [
  {
    title: "Archive",
    links: [
      { label: "Timeline", href: "/timeline" },
      { label: "Events", href: "/events" },
      { label: "Countries", href: "/countries" },
      { label: "People", href: "/people" },
    ],
  },
  {
    title: "Military",
    links: [
      { label: "Operations", href: "/operations" },
      { label: "Equipment", href: "/equipment" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Sources & Media", href: "/sources" },
      { label: "Search", href: "/search" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ww2-bg-sec border-t border-ww2-steel/40 font-body">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="text-xl font-bold tracking-wider font-heading">
              <span className="text-ww2-olive">WW2</span>
              <span className="text-ww2-text-sec">Archive</span>
            </Link>
            <p className="mt-3 text-sm text-ww2-text-sec leading-relaxed">
              A neutral, academically structured digital archive documenting
              World War II through verified historical sources. This project
              aims to present factual historical information without ideological
              bias or political positioning.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ww2-olive mb-4 font-heading">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ww2-text-sec hover:text-ww2-khaki transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="divider my-8 before:bg-ww2-steel/30 after:bg-ww2-steel/30"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ww2-text-muted">
          <p>
            © {new Date().getFullYear()} WW2 Archive. Historical research and
            documentation project.
          </p>
          <p>
            All content is presented for educational and research purposes.
            Sources are cited where available.
          </p>
        </div>
      </div>
    </footer>
  );
}

