import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { KL_CITY_GUIDE_URL } from "@/components/site";

export const metadata: Metadata = {
  title: "About Preetha | Mindful Yogi",
  description:
    "Meet Rajini Preetha John: rooted in India, shaped by many cultures, and trained through a 200-hour Yoga Teacher Training with Bodhi School of Yoga.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--page)] text-[var(--ink)]">
      <SiteNav active="about" />
      <main id="main">
        <section className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="container-x flex flex-col justify-center py-16 lg:max-w-none lg:py-24 lg:pl-[max(4rem,calc((100vw-80rem)/2+4rem))] lg:pr-16">
            <p className="eyebrow">Meet Preetha</p>
            <h1 className="display-page mt-7">
              Rooted in India. Shaped by many <em className="italic">cultures.</em>
            </h1>
            <div className="body-copy mt-9 max-w-xl space-y-5 text-[var(--body)]">
              <p>
                I&apos;m Rajini Preetha John — half Kannadiga, half Malayali, raised in
                India and now living in Malaysia. After many years in China and
                building a family with my German husband, I bring a personal,
                cross-cultural perspective to yoga.
              </p>
              <p>
                I’ve completed my 200-hour Yoga Teacher Training with Bodhi School
                of Yoga, India. I also work as a data scientist and machine
                learning engineer. In a life spent largely in front of screens,
                yoga, breath and stillness give me space to pause and reconnect
                with myself. Having found that space in my own life, I’d love to
                share what I’ve learned and help others find a little of it in
                theirs.
              </p>
            </div>
          </div>
          <div className="relative h-[min(80vh,600px)] lg:h-auto lg:min-h-[760px]">
            <Image
              src="/poses/01Tadasana.webp"
              alt="Preetha standing in Tadasana, mountain pose"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 55%" }}
            />
          </div>
        </section>

        <section className="section bg-[var(--sand)]">
          <div className="container-x grid gap-12 lg:grid-cols-[0.35fr_0.65fr]">
            <p className="eyebrow">A little more about my journey</p>
            <div className="max-w-2xl">
              <h2 className="display-2">Language, place, and a love of philosophy.</h2>
              <div className="body-copy mt-8 space-y-6 text-[var(--body)]">
                <p>
                  I grew up with Kannada, Malayalam and Hindi around me, and
                  Sanskrit woven through vocabulary, philosophy and everyday
                  expression. Many yogic and Vedantic words have always felt
                  familiar — ideas I could feel my way into through language
                  itself. Later, German joined the mix.
                </p>
                <p>
                  Life later took me far beyond India. I spent many years in
                  China, built a family with a German husband, and now live in
                  Malaysia. Moving between these cultures has shaped how I
                  understand identity, tradition and everyday life.
                </p>
                <p>
                  What draws me most to yoga is the philosophy behind the
                  practice: its language, its roots, and how its ideas become
                  meaningful beyond textbooks or the mat. My scientific background
                  encourages me to question and explore, while my spiritual side
                  leaves room for wonder, meaning and a sense of the divine. Both
                  shape how I approach yoga—with curiosity, reverence and a
                  willingness to keep learning. Through Mindful Yogi, I hope to
                  share that spirit of exploration with you.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-[8%]">
            <div className="grid grid-cols-2 items-start gap-4 sm:gap-5">
              <div className="relative aspect-[9/16] overflow-hidden">
                <Image
                  src="/poses/22Siddhasana.webp"
                  alt="Preetha seated in Siddhasana, accomplished pose"
                  fill
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-16 aspect-[9/16] overflow-hidden sm:mt-24">
                <Image
                  src="/poses/45Parigasana.webp"
                  alt="Preetha in Parighasana, gate pose"
                  fill
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="max-w-xl">
              <p className="eyebrow">Beyond the mat</p>
              <h2 className="display-2 mt-6">Finding your bearings somewhere new.</h2>
              <p className="body-copy mt-7 text-[var(--body)]">
                Having made a home across different countries, I know how much it
                helps to find your bearings somewhere new. That experience,
                together with my love of creating practical digital tools, led me
                to create KL City Guide—a resource for fellow expats finding their
                way around Kuala Lumpur.
              </p>
              <div className="cta-group mt-9">
                <a
                  href={KL_CITY_GUIDE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button cta-secondary"
                >
                  Visit KL City Guide <span aria-hidden="true">↗</span>
                </a>
                <Link href="/programmes" className="cta-button cta-primary">
                  Work with me
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
