import Link from "next/link";
import YogicMark from "./YogicMark";
import { ENQUIRY_EMAIL, YOUTUBE_URL, enquiryHref, navItems } from "./site";

const exploreLinks = [{ label: "Home", href: "/" }, ...navItems];

const labelStyle = "eyebrow eyebrow-on-dark mb-4";
const linkStyle =
  "inline-flex min-h-11 items-center text-[15px] text-[var(--on-dark)] transition-colors hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]";

export default function Footer() {
  return (
    <footer className="bg-[var(--dark)] text-[var(--on-dark)] antialiased">
      <div className="container-x pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10">
          <div>
            <p className="flex items-center gap-3 font-serif text-4xl text-[var(--card)]">
              <YogicMark symbol="lotus" className="h-11 w-11 text-[var(--gold)]" />
              Mindful Yogi
            </p>
            <p className="mt-6 font-serif text-2xl italic leading-snug text-[var(--on-dark-soft)]">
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
                <Link href="/#workshop" className={linkStyle}>
                  Breathe &amp; Rest workshop
                </Link>
              </li>
              <li>
                <Link href="/#contact" className={linkStyle}>
                  Contact
                </Link>
              </li>
              <li>
                <a href={enquiryHref()} className={linkStyle}>
                  {ENQUIRY_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                >
                  YouTube <span aria-hidden="true" className="ml-2">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--gold)]/25 pt-6 text-[var(--on-dark-soft)] md:flex-row md:items-start md:justify-between md:gap-10">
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
