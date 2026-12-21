import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteNav from "@/components/SiteNav";
import { ENQUIRY_EMAIL, enquiryHref } from "@/components/site";

export const metadata: Metadata = {
  title: "Work With Me | Mindful Yogi",
  description:
    "Explore yoga, breathwork, one-to-one guidance, and philosophy sessions with Preetha at Mindful Yogi.",
};

const offerings = [
  {
    name: "Private Yoga — 60 min",
    audience:
      "Beginners, returning students, and adults wanting individual attention.",
    happens:
      "Personalised yoga, breathwork, and mindful movement adapted to the individual.",
    duration: "60 minutes",
    price: "Price to be confirmed",
  },
  {
    name: "Beginner Foundations — 5 Sessions",
    audience:
      "Someone who wants to learn yoga properly rather than attend disconnected drop-in classes.",
    happens:
      "A structured introduction to essential postures, breath awareness, safe transitions, and home practice.",
    duration: "5 sessions",
    price: "Package price to be confirmed",
  },
  {
    name: "Yoga for Calm & Stress Relief",
    audience:
      "Busy adults seeking steadier routines, breath, movement, and rest.",
    happens:
      "A short structured programme combining breath, movement, relaxation, and simple everyday practices.",
    duration: "Short structured programme",
    price: "Price to be confirmed",
  },
  {
    name: "Yoga Beyond the Mat — 1:1 Philosophy",
    audience:
      "Curious students who want yoga philosophy, Sanskrit ideas, and daily life explored clearly.",
    happens:
      "Conversation-led study of yogic ideas, language, and reflection, grounded in Indian cultural familiarity.",
    duration: "60 minutes",
    price: "Price to be confirmed",
  },
] satisfies Array<{
  name: string;
  audience: string;
  happens: string;
  duration: string;
  price: string;
}>;

const steps = [
  "Tell me what you are looking for and what kind of support feels useful.",
  "We choose a session or package that suits your pace, schedule, and comfort.",
  "You receive a calendar invite and a Google Meet link when online.",
];

export default function ProgrammesPage() {
  return (
    <div className="bg-[var(--page)] text-[var(--ink)]">
      <SiteNav active="work" />
      <main id="main">
        <PageHero
          eyebrow="Work with Preetha"
          title={
            <>
              Choose a way to practise with <em className="italic">depth.</em>
            </>
          }
          image={{
            src: "/poses/36Baddhakonasana.webp",
            alt: "Preetha seated in Baddha Konasana, bound angle pose",
            position: "50% 82%",
          }}
        >
          <p>
            A small set of considered offers for private yoga, beginner
            foundations, calm, and philosophy beyond the mat.
          </p>
          <div className="cta-group pt-3">
            <a href="#offerings" className="cta-button cta-primary">
              Explore offerings
            </a>
            <a href={enquiryHref("Session enquiry")} className="cta-button cta-secondary">
              Send an enquiry
            </a>
          </div>
        </PageHero>

        <section id="offerings" className="section bg-[var(--sand)]">
          <div className="container-x">
            <div className="grid gap-8 lg:grid-cols-[0.34fr_0.66fr]">
              <p className="eyebrow">Work with me</p>
              <div>
                <h2 className="display-2">Four clear doorways into yoga.</h2>
                <p className="body-copy mt-6 max-w-2xl text-[var(--body)]">
                  Each offer is spacious, practical, and rooted in the connection
                  between philosophy and practice. No medical claims, no generic
                  drop-in menu.
                </p>
                <p className="mt-5 max-w-2xl border-l border-[var(--accent)] pl-4 text-[15px] leading-7 text-[var(--body)]">
                  Pricing for these offers is still being confirmed. You are
                  welcome to enquire in the meantime.
                </p>
              </div>
            </div>

            <ol className="mt-14 grid gap-6 md:grid-cols-2">
              {offerings.map((offering, index) => (
                <li
                  key={offering.name}
                  className="flex flex-col border border-[var(--line)] bg-[var(--card)] p-7 sm:p-9"
                >
                  <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="display-3 mt-4">{offering.name}</h3>
                  <dl className="mt-6 space-y-5 text-[15px] leading-7 text-[var(--body)]">
                    <div>
                      <dt className="eyebrow">Who it is for</dt>
                      <dd className="mt-1.5">{offering.audience}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow">What happens</dt>
                      <dd className="mt-1.5">{offering.happens}</dd>
                    </div>
                    <div className="grid gap-5 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
                      <div>
                        <dt className="eyebrow">Duration</dt>
                        <dd className="mt-1.5">{offering.duration}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow">Price</dt>
                        <dd className="mt-1.5">{offering.price}</dd>
                      </div>
                    </div>
                  </dl>
                  <a
                    href={enquiryHref(`Enquiry: ${offering.name}`)}
                    className="text-link mt-auto self-start pt-6"
                  >
                    Enquire about this offer <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="container-x grid gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <p className="eyebrow">How it works</p>
            <div>
              <h2 className="display-2">
                A simple start, then a steady <em className="italic">rhythm.</em>
              </h2>
              <ol className="mt-12 grid gap-10 md:grid-cols-3">
                {steps.map((step, index) => (
                  <li key={step} className="border-t border-[var(--line)] pt-6">
                    <p className="font-serif text-5xl text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="body-copy mt-4 text-[var(--body)]">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="grid bg-[var(--peach)] lg:grid-cols-2">
          <div className="relative h-[min(70vh,460px)] lg:h-auto lg:min-h-[560px]">
            <Image
              src="/poses/26Parvathasana.webp"
              alt="Preetha in Parvathasana, seated mountain pose"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 62%" }}
            />
          </div>
          <div className="flex items-center">
            <div className="max-w-[36rem] px-[clamp(1.25rem,6vw,5.5rem)] py-16 lg:py-24">
              <p className="eyebrow">Care note</p>
              <h2 className="display-2 mt-6">
                Supportive practice, held with <em className="italic">clear boundaries.</em>
              </h2>
              <p className="body-copy mt-6 text-[var(--body)]">
                These offerings support steadiness, movement, breath awareness,
                and reflection. They are not medical treatment, diagnosis, or a
                substitute for professional care.
              </p>
              <p className="mt-8 font-serif text-3xl italic leading-snug text-[var(--body)]">
                Choose what feels steady, spacious, and possible for real life.
              </p>
            </div>
          </div>
        </section>

        <section id="enquire" className="section">
          <div className="container-x max-w-3xl text-center">
            <p className="eyebrow">Begin</p>
            <h2 className="display-2 mt-6">Wondering where to begin?</h2>
            <p className="body-copy mx-auto mt-6 max-w-2xl text-[var(--body)]">
              Share what you are looking for, and we can find a considered next
              step together.
            </p>
            <div className="cta-group mt-9 justify-center">
              <a href={enquiryHref("Mindful Yogi enquiry")} className="cta-button cta-primary">
                Send an enquiry
              </a>
              <Link href="/" className="cta-button cta-secondary">
                Return home
              </Link>
            </div>
            <p className="mt-6 text-[15px] text-[var(--muted)]">{ENQUIRY_EMAIL}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
