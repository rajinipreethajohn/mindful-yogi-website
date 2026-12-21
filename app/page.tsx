import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import {
  ENQUIRY_EMAIL,
  WORKSHOP_FLYER,
  WORKSHOP_FORM_URL,
  YOUTUBE_URL,
  enquiryHref,
} from "@/components/site";
import { poses } from "./practice/poses";

function pose(id: string) {
  const found = poses.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown pose: ${id}`);
  return found;
}

const offerings = [
  {
    number: "01",
    title: "Practice",
    subtitle: "The asana library",
    text: `${poses.length} postures, photographed one at a time, with Sanskrit and English names in their original learning sequence.`,
    href: "/practice",
    link: "Explore the postures",
    pose: pose("09Natarajasana"),
    position: "50% 45%",
  },
  {
    number: "02",
    title: "Philosophy",
    subtitle: "Yoga beyond asana",
    text: "Video lessons that connect Sanskrit terms and yogic ideas to everyday life, with one question to take into your day.",
    href: "/philosophy",
    link: "Begin the lessons",
    pose: pose("23Padmasana"),
    position: "50% 80%",
  },
  {
    number: "03",
    title: "Breath & Meditation",
    subtitle: "Prāṇāyāma & Yoga Nidrā",
    text: "An introduction to working consciously with the breath, and to resting with awareness.",
    href: "/breath-and-meditation",
    link: "Read about the practices",
    pose: pose("40Shishuasana"),
    position: "50% 85%",
  },
  {
    number: "04",
    title: "Work With Me",
    subtitle: "Private sessions",
    text: "Private yoga, beginner foundations, calm and stress relief, and 1:1 philosophy, offered with care.",
    href: "/programmes",
    link: "See the offerings",
    pose: pose("02Samasthiti"),
    position: "50% 60%",
  },
];

const gallery = [
  { pose: pose("10Veerabhadrasana1"), offset: "" },
  { pose: pose("39Ustrasana"), offset: "sm:mt-20" },
  { pose: pose("44Anjaneyasana"), offset: "" },
];

const hero = pose("21Sukhasana");
const workshopPose = pose("34Vajrasana");

export default function HomePage() {
  return (
    <div className="bg-[var(--page)] text-[var(--ink)]">
      <SiteNav active="home" />
      <main id="main">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="grid lg:min-h-[min(860px,calc(100svh-var(--nav-height)-2.5rem))] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="container-x flex flex-col justify-center py-16 lg:max-w-none lg:py-20 lg:pl-[max(4rem,calc((100vw-80rem)/2+4rem))] lg:pr-16">
            <p className="eyebrow">Yoga, breath and mindful living with Preetha</p>
            <h1 className="display-1 mt-7">
              Yoga, beyond
              <br />
              the <em className="italic">mat.</em>
            </h1>
            <p className="body-copy mt-7 max-w-[30rem] text-[var(--body)]">
              Rooted in Indian tradition, shaped by life across cultures. A
              gentle invitation to connect with movement, breath and yourself.
            </p>
            <div className="cta-group mt-9">
              <Link href="#workshop" className="cta-button cta-primary">
                January workshop
              </Link>
              <Link href="/about" className="cta-button cta-secondary">
                Meet Preetha
              </Link>
            </div>
            <p
              aria-label="Movement, breath, reflection"
              className="mt-12 flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]"
            >
              <span>Movement</span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--line)]" />
              <span>Breath</span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--line)]" />
              <span>Reflection</span>
            </p>
          </div>
          <figure className="relative m-0 h-[min(78vh,560px)] lg:h-auto">
            <Image
              src={hero.src}
              alt="Preetha seated in Sukhasana, easy pose, on a cork mat in warm light"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 78%" }}
            />
            <figcaption className="absolute bottom-5 left-5 bg-[var(--card)]/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Sukhasana · easy pose
            </figcaption>
          </figure>
        </section>

        {/* ── Meet Preetha ───────────────────────────────────── */}
        <section id="about" className="section">
          <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-[8%]">
            <div className="max-w-xl">
              <p className="eyebrow">Meet Preetha</p>
              <h2 className="display-2 mt-6">
                Rooted in India. Shaped by many cultures.
              </h2>
              <div className="body-copy mt-7 space-y-5 text-[var(--body)]">
                <p>
                  I&apos;m Rajini Preetha John — half Kannadiga, half Malayali,
                  raised in India and now living in Malaysia. I bring a
                  personal, cross-cultural perspective to yoga.
                </p>
                <p>
                  I’ve completed my 200-hour Yoga Teacher Training with Bodhi
                  School of Yoga, India. I also work as a data scientist and
                  machine learning engineer. In a life spent largely in front of
                  screens, yoga, breath and stillness give me space to pause and
                  reconnect with myself.
                </p>
              </div>
              <dl className="mt-9 grid gap-6 border-t border-[var(--line)] pt-7 text-[15px] sm:grid-cols-2">
                <div>
                  <dt className="eyebrow">Training</dt>
                  <dd className="mt-2 text-[var(--body)]">
                    200-hour YTT, Bodhi School of Yoga, India
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Teaching</dt>
                  <dd className="mt-2 text-[var(--body)]">
                    Online, from Malaysia
                  </dd>
                </div>
              </dl>
              <Link href="/about" className="text-link mt-8">
                Read Preetha’s story <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 items-start gap-4 sm:gap-5">
              <div className="relative aspect-[9/16] overflow-hidden">
                <Image
                  src={pose("07Vrikshasana").src}
                  alt="Preetha in Vrikshasana, tree pose"
                  fill
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-16 aspect-[9/16] overflow-hidden sm:mt-24">
                <Image
                  src={pose("12Trikonasana").src}
                  alt="Preetha in Trikonasana, triangle pose"
                  fill
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Ways into the practice ─────────────────────────── */}
        <section id="explore" className="section bg-[var(--sand)]">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Explore Mindful Yogi</p>
              <h2 className="display-2 mt-6">Four ways into the practice.</h2>
              <p className="body-copy mt-6 text-[var(--body)]">
                Movement, breath, and reflection — guided with warmth, care, and
                space for your own pace.
              </p>
            </div>
            <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {offerings.map((item) => (
                <li key={item.number}>
                  <Link href={item.href} className="photo-zoom group block">
                    <div className="relative aspect-[3/4] overflow-hidden bg-[var(--peach)]">
                      <Image
                        src={item.pose.src}
                        alt={`Preetha in ${item.pose.sanskrit}, ${item.pose.english.toLowerCase()}`}
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: item.position }}
                      />
                    </div>
                    <p className="eyebrow mt-6">
                      {item.number} · {item.subtitle}
                    </p>
                    <h3 className="display-3 mt-3 group-hover:text-[var(--accent)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-[var(--body)]">
                      {item.text}
                    </p>
                    <span className="text-link mt-3">
                      {item.link} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Workshop ───────────────────────────────────────── */}
        <section id="workshop" className="grid bg-[var(--peach)] lg:grid-cols-2">
          <div className="relative h-[min(80vh,520px)] lg:h-auto lg:min-h-[680px]">
            <Image
              src={workshopPose.src}
              alt="Preetha kneeling in Vajrasana, thunderbolt pose"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 80%" }}
            />
          </div>
          <div className="flex items-center">
            <div className="w-full max-w-[36rem] px-[clamp(1.25rem,6vw,5.5rem)] py-16 lg:py-24">
              <p className="eyebrow">Breathe &amp; Rest · January 2027</p>
              <h2 className="display-2 mt-6">Begin the year with intention.</h2>
              <p className="mt-4 font-serif text-3xl italic text-[var(--body)]">
                Prāṇāyāma &amp; Yoga Nidrā
              </p>
              <p className="body-copy mt-6 text-[var(--body)]">
                Make space for a gentle pause. Join Preetha online for breath
                awareness and guided rest, with time to settle and turn your
                attention inward.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[var(--accent)]/25 py-6 text-[15px]">
                <div>
                  <dt className="eyebrow">Date</dt>
                  <dd className="mt-1.5">Thursday, 14 January 2027</dd>
                </div>
                <div>
                  <dt className="eyebrow">Time</dt>
                  <dd className="mt-1.5">
                    8:45–9:30 a.m. Malaysian time (MYT) · 45 minutes
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Where</dt>
                  <dd className="mt-1.5">Online via Zoom</dd>
                </div>
                <div>
                  <dt className="eyebrow">Fee</dt>
                  <dd className="mt-1.5">
                    RM30 per person · pay after attending, no advance payment
                  </dd>
                </div>
              </dl>
              <div className="cta-group mt-8">
                <a
                  href={WORKSHOP_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button cta-primary"
                >
                  Register for the workshop <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens a Google Form in a new tab)</span>
                </a>
                <a
                  href={WORKSHOP_FLYER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link px-2"
                >
                  View the flyer <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="mt-7 text-[15px] leading-7 text-[var(--body)]">
                <span className="font-semibold text-[var(--ink)]">After you register: </span>
                once your registration is confirmed, we’ll share the Zoom link
                via WhatsApp one day before the workshop.
              </p>
            </div>
          </div>
        </section>

        {/* ── Sutra ──────────────────────────────────────────── */}
        <section className="bg-[var(--dark)] px-5 py-20 text-center text-[var(--on-dark)] sm:py-24">
          <figure className="mx-auto max-w-3xl">
            <figcaption className="eyebrow eyebrow-on-dark">
              Patanjali’s Yoga Sutra 2.46
            </figcaption>
            <blockquote className="mt-7">
              <p lang="sa" className="text-4xl leading-relaxed text-[var(--gold)] sm:text-5xl">
                स्थिरसुखमासनम्
              </p>
              <p lang="sa-Latn" className="mt-3 text-xl italic text-[var(--on-dark-soft)]">
                sthira-sukham āsanam
              </p>
              <p className="mt-6 font-serif text-3xl italic leading-snug sm:text-[2.6rem]">
                “Posture should be steady and comfortable.”
              </p>
            </blockquote>
            <p className="mt-6 text-sm text-[var(--on-dark-soft)]">
              Source: Krishnamacharya Yoga Mandiram
            </p>
          </figure>
        </section>

        {/* ── From the asana library ─────────────────────────── */}
        <section className="section">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="eyebrow">From the asana library</p>
                <h2 className="display-2 mt-6">
                  A practice, one <em className="italic">posture at a time.</em>
                </h2>
              </div>
              <Link href="/practice" className="text-link">
                See all {poses.length} postures <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="-mx-5 mt-14 grid snap-x snap-mandatory scroll-px-5 auto-cols-[72%] grid-flow-col gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-[1.05fr_0.85fr_1.05fr] sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
              {gallery.map(({ pose: item, offset }) => (
                <li key={item.id} className={`snap-start ${offset}`}>
                  <figure className="m-0">
                    <div className="relative aspect-[9/16] overflow-hidden">
                      <Image
                        src={item.src}
                        alt={`Preetha in ${item.sanskrit}, ${item.english.toLowerCase()}`}
                        fill
                        sizes="(min-width: 640px) 32vw, 72vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-4 flex items-baseline gap-3">
                      <span className="text-[12px] font-semibold tracking-[0.16em] text-[var(--muted)]">
                        {item.number}
                      </span>
                      <span>
                        <span className="font-serif text-2xl">{item.sanskrit}</span>
                        <span className="block text-[15px] text-[var(--body)]">
                          {item.english}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────── */}
        <section id="contact" className="section border-t border-[var(--line)]">
          <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[7%]">
            <div className="max-w-xl">
              <p className="eyebrow">Practise with Preetha</p>
              <h2 className="display-2 mt-6">Wondering where to begin?</h2>
              <p className="body-copy mt-6 text-[var(--body)]">
                Share what you are looking for, and we can find a considered
                next step together.
              </p>
              <div className="cta-group mt-9">
                <a href={enquiryHref("Mindful Yogi enquiry")} className="cta-button cta-primary">
                  Send an enquiry
                </a>
                <Link href="/programmes" className="cta-button cta-secondary">
                  Ways to work together
                </Link>
              </div>
            </div>
            <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)] bg-[var(--sand)] px-7 sm:px-9">
              <div className="py-6">
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2">
                  <a href={enquiryHref()} className="font-serif text-2xl underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]">
                    {ENQUIRY_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="py-6">
                <dt className="eyebrow">January workshop</dt>
                <dd className="mt-2 text-[15px] leading-7 text-[var(--body)]">
                  Breathe &amp; Rest, Thursday 14 January 2027, online.{" "}
                  <a
                    href={WORKSHOP_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Register ↗<span className="sr-only"> (opens a Google Form in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className="py-6">
                <dt className="eyebrow">Sessions</dt>
                <dd className="mt-2 text-[15px] leading-7 text-[var(--body)]">
                  Private and guided sessions, online. Pricing is still to be
                  confirmed, so please enquire.
                </dd>
              </div>
              <div className="py-6">
                <dt className="eyebrow">Watch</dt>
                <dd className="mt-2">
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-semibold underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Mindful Yogi on YouTube ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
    </div>
  );
}
