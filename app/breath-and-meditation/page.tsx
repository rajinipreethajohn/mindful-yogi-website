import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Breath & Meditation | Mindful Yogi",
  description:
    "Discover Pranayama and Yoga Nidra with Mindful Yogi. A growing space for breath awareness, guided relaxation, and meditation.",
};

function Sutra({
  caption,
  devanagari,
  iast,
  translation,
  note,
}: {
  caption: string;
  devanagari: string;
  iast: string;
  translation: string;
  note: string;
}) {
  return (
    <figure className="my-10 border-y border-[var(--line)] py-8">
      <figcaption className="eyebrow">{caption}</figcaption>
      <blockquote className="mt-5">
        <p lang="sa" className="text-2xl leading-relaxed sm:text-3xl">{devanagari}</p>
        <p lang="sa-Latn" className="mt-3 break-words text-lg italic leading-7 text-[var(--body)]">{iast}</p>
        <p className="mt-4 font-serif text-2xl italic leading-snug">{translation}</p>
      </blockquote>
      <p className="body-copy mt-4 text-[var(--body)]">{note}</p>
    </figure>
  );
}

export default function BreathAndMeditationPage() {
  return (
    <div className="bg-[var(--page)] text-[var(--ink)]">
      <SiteNav active="breath" />
      <main id="main">
        <PageHero
          eyebrow="Breath & Meditation"
          titleId="breath-title"
          title={
            <>
              Pranayama &amp; <em className="italic">Yoga Nidra</em>
            </>
          }
          image={{
            src: "/poses/22Siddhasana.webp",
            alt: "Preetha seated in Siddhasana, accomplished pose",
            position: "50% 80%",
          }}
        >
          <p>
            A space to explore the breath, settle into stillness, and turn attention inward. Here, we introduce two distinct practices with care and context.
          </p>
        </PageHero>

        <section className="section">
          <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-[7%]">
            <article>
              <p className="eyebrow">01 · Exploring the breath</p>
              <h2 className="display-2 mt-5">Pranayama: from posture to breath</h2>
              <p className="body-copy mt-7 text-[var(--body)]">
                Pranayama is the fourth limb of Maharishi Patanjali’s eight-limbed path, following asana. In the yogic tradition, prana refers to life energy; the breath is a way of working with it consciously. This traditional understanding gives the practice a wider purpose than breathing exercises alone.
              </p>
              <p className="body-copy mt-5 text-[var(--body)]">The practice encompasses inhalation (puraka), exhalation (rechaka), and retention (kumbhaka). We begin with awareness and ease, developing attention to the breath as preparation for inward practice. Retention is introduced with appropriate guidance, rather than treated as a requirement for beginners.</p>
              <Sutra
                caption="Maharishi Patanjali · Yoga Sutra 2.49"
                devanagari="तस्मिन् सति श्वासप्रश्वासयोर्गतिविच्छेदः प्राणायामः ॥२.४९॥"
                iast="tasmin sati śvāsa-praśvāsayor gati-vicchedaḥ prāṇāyāmaḥ"
                translation="“With that established, pranayama is the interruption of the movement of inhalation and exhalation.”"
                note="Here, “that” refers to the preceding practice of asana. This is a philosophical definition, not an instruction to force or hold the breath."
              />
              <p className="body-copy text-[var(--body)]">Our future library will introduce practices including Ujjayi, Nadi Shodhana, Bhastrika, and Bhramari, with the purpose and preparation for each explained separately.</p>
              <div className="mt-8 border border-[var(--line)] bg-[var(--sand)] p-6">
                <p className="eyebrow">Breath awareness and regulation</p>
                <p className="body-copy mt-3 text-[var(--body)]">
                  An introduction to working consciously with the breath. This space will explore the meaning behind each practice, with clear guidance on preparation, pacing, and when to adapt or pause.
                </p>
                <p className="mt-4 text-[15px] font-semibold text-[var(--accent)]">Practice guides and demonstrations are coming soon.</p>
              </div>
            </article>

            <article>
              <p className="eyebrow">02 · An invitation to stillness</p>
              <h2 className="display-2 mt-5">Yoga Nidra: rest with awareness</h2>
              <p className="body-copy mt-7 text-[var(--body)]">
                Yoga Nidra is often described as yogic sleep, or sleep with awareness: a guided practice that invites physical, mental, and emotional relaxation while maintaining a thread of awareness. The body rests as attention follows the guidance.
              </p>
              <p className="body-copy mt-5 text-[var(--body)]">The practice can progress from awareness of different parts of the body to a fuller practice with sankalpa — a short, positive resolve — rotation of awareness, observation of the natural breath, visualisation, and a gradual return to the surroundings.</p>
              <Sutra
                caption="Maharishi Patanjali · Yoga Sutra 1.2"
                devanagari="योगश्चित्तवृत्तिनिरोधः ॥१.२॥"
                iast="yogaś citta-vṛtti-nirodhaḥ"
                translation="“Yoga is the stilling of the fluctuations of the mind.”"
                note="This sutra describes the wider purpose of yoga. It offers context for our inward practice; it does not specifically define Yoga Nidra or prescribe its guided sequence."
              />
              <p className="body-copy text-[var(--body)]">Here, the invitation is to rest and remain gently aware. Future recordings will guide the practice step by step, with space to settle at the beginning and return gradually at the end.</p>
              <div className="mt-8 border border-[var(--line)] bg-[var(--sand)] p-6">
                <p className="eyebrow">Guided relaxation and meditative awareness</p>
                <p className="body-copy mt-3 text-[var(--body)]">
                  A space for guided practice, with time to settle and listen. This section will introduce Yoga Nidra, explain how to prepare a comfortable resting space, and offer recordings to follow at your own pace.
                </p>
                <p className="mt-4 text-[15px] font-semibold text-[var(--accent)]">Guided recordings and preparation notes are coming soon.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-[var(--peach)]">
          <div className="container-x flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">Practise together</p>
              <p className="display-3 mt-3">Breathe &amp; Rest, a live online workshop on 14 January 2027.</p>
            </div>
            <Link href="/#workshop" className="cta-button cta-primary shrink-0">
              Workshop details
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
