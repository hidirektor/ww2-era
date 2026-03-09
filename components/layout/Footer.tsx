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
    <footer className="bg-base-200 border-t border-base-300">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="text-xl font-bold tracking-wider">
              <span className="text-primary">WW2</span>
              <span className="text-base-content/70">Archive</span>
            </Link>
            <p className="mt-3 text-sm text-base-content/60 leading-relaxed">
              A neutral, academically structured digital archive documenting
              World War II through verified historical sources. This project
              aims to present factual historical information without ideological
              bias or political positioning.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-base-content/60 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="divider my-8"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-base-content/50">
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

