import Link from "next/link";
import YogicMark from "./YogicMark";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Work With Me", href: "/programmes" },
  { label: "Philosophy", href: "/philosophy" },
  { label: "Practice", href: "/practice" },
  { label: "Breath & Meditation", href: "/breath-and-meditation" },
];

const labelStyle = "mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#dfbf89]";
const linkStyle =
  "inline-flex min-h-11 items-center text-base transition-colors hover:text-[#dfbf89] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfbf89]";

export default function Footer() {
  return (
    <footer className="bg-[var(--cta-chestnut)] text-[var(--cta-ivory)] antialiased">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:pt-16 lg:px-10">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_0.8fr] md:gap-10">
          <div>
            <p className="flex items-center gap-3 font-serif text-3xl">
              <YogicMark symbol="lotus" className="h-10 w-10 text-[#dfbf89]" />
              Mindful Yogi
            </p>
            <p className="body-copy mt-4 text-[#eee2d3]">
              Rooted in ancient wisdom.
              <br />
              Informed by modern science.
              <br />
              Lived mindfully.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className={labelStyle}>Explore</h2>
            <ul>
              {exploreLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={linkStyle}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={labelStyle}>Connect</h2>
            <ul>
              <li>
                <Link href="/#contact" className={linkStyle}>
                  Contact
                </Link>
              </li>
              <li>
                <a href="https://www.youtube.com/@MindfulYogiOfficial" className={linkStyle}>
                  YouTube <span aria-hidden="true" className="ml-2">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-[#dfbf89]/30 pt-6 text-[#e2d3c1] md:mt-12 md:flex-row md:items-start md:justify-between md:gap-10">
          <p className="text-sm leading-6">© {new Date().getFullYear()} Mindful Yogi</p>
          <p className="max-w-xl text-xs leading-6">
            Mindful Yogi offers supportive wellbeing practices. They are not
            medical treatment, diagnosis, or a substitute for professional care.
          </p>
        </div>
      </div>
    </footer>
  );
}
