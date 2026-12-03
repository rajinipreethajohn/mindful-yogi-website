import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <div className={`${styles.paper} bg-[#f5efe2] text-[#2d241d] antialiased`}>
      <a href="#home" className="sr-only focus:not-sr-only focus:p-4">
        Skip to content
      </a>
      <SiteNav active="home" />
      <main id="home">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 pt-8 sm:px-8 lg:grid-cols-[1.3fr_0.7fr] lg:px-10 lg:py-20">
          <div>
            <p className="text-base font-normal leading-7 text-[#7b5d49] sm:text-lg">
              Yoga, breath and mindful living with Preetha
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
              Yoga, beyond
              <br />
              the <em>mat.</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#574739]">
              Rooted in Indian tradition, shaped by life across cultures. A
              gentle invitation to connect with movement, breath and yourself.
            </p>
            <div className="cta-group mt-7">
              <a href="#workshop" className="cta-button cta-primary">
                January workshop
              </a>
            </div>
          </div>
          <Image
            src="/mindful-yogi-meditation-line-art-brown-transparent.png"
            alt=""
            width={829}
            height={780}
            priority
            className="mx-auto h-auto w-40 opacity-80 sm:w-56 lg:w-full"
          />
        </section>
        <section
          id="about"
          className="mx-auto max-w-6xl scroll-mt-6 border-t border-[#d8c7b6] px-5 py-14 sm:px-8 lg:px-10 lg:py-20"
        >
          <p className="text-lg font-normal leading-7 text-[#7b5d49]">
            Meet Preetha
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
            Rooted in India. Shaped by many cultures.
          </h2>
          <div className="mt-5 max-w-2xl space-y-6 text-lg leading-8 text-[#56473d]">
            <p>
              I'm Rajini Preetha John — half Kannadiga, half Malayali, raised in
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
            <p>
              Having made a home across different countries, I know how much it
              helps to find your bearings somewhere new. That experience,
              together with my love of creating practical digital tools, led me
              to create KL City Guide—a resource for fellow expats finding their
              way around Kuala Lumpur.
            </p>
            <a
              href="https://klcityguide.it.com/"
              className="cta-button cta-secondary gap-2"
            >
              Visit KL City Guide <span aria-hidden="true">↗</span>
            </a>
          </div>
          <details className="mt-6 max-w-2xl border-y border-[#d8c7b6] py-4 text-[#56473d]">
            <summary className="cursor-pointer py-2 text-lg font-normal">
              A little more about my journey
            </summary>
            <div className="mt-4 space-y-4 text-base leading-8">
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
          </details>
        </section>
        <section
          id="workshop"
          className="scroll-mt-6 border-y border-[#d8c7b6] bg-[#ede6d7]"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
            <p className="text-xl font-semibold leading-8 text-[#6b4b36] sm:text-2xl">
              January 2027 · Live online workshop
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Begin the year with intention.
            </h2>
            <p className="mt-4 font-serif text-2xl">
              Prāṇāyāma &amp; Yoga Nidrā
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#56473d]">
              Make space for a gentle pause. Join Preetha online for breath
              awareness and guided rest, with time to settle and turn your
              attention inward.
            </p>
            <div className="mt-6 max-w-2xl border-l-4 border-[#7b5d49] bg-[#f5efe2] p-5 text-lg leading-8 text-[#453329]">
              <p className="font-semibold">Thursday, 14 January 2027</p>
              <p>8:45–9:30 a.m. Malaysian time (MYT) · 45 minutes</p>
              <p className="mt-2">
                Introductory price: <strong>RM30 per person</strong>
              </p>
              <p className="text-base">
                Pay after attending the session. No advance payment.
              </p>
            </div>
            <p className="mt-7 font-medium">
              Registration of interest will open soon.
            </p>
            <figure className="mx-auto mt-10 max-w-2xl">
              <Image
                src="/workshop-preview.png"
                alt="Breathe & Rest workshop flyer featuring Preetha seated in meditation, with Pranayama and Yoga Nidra workshop information."
                width={1199}
                height={1312}
                sizes="(max-width: 767px) calc(100vw - 40px), 672px"
                className="h-auto w-full border border-[#d8c7b6] shadow-sm"
              />
              <figcaption className="mt-3 text-sm leading-6 text-[#56473d]">
                Draft artwork preview — the flyer still shows 75 minutes. The
                planned workshop is 45 minutes; the wording and event details
                will be updated before sharing.
              </figcaption>
            </figure>
          </div>
        </section>
        <section
          id="contact"
          className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 lg:px-10 lg:py-20"
        >
          <p className="text-lg font-normal leading-7 text-[#7b5d49]">
            Join Breathe &amp; Rest
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            Register your interest.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#56473d]">
            The interest form will be available here soon. Workshop updates will
            be shared through WhatsApp, with an optional email subscription for
            future workshops.
          </p>
        </section>
      </main>
      <footer className="border-t border-[#d8c7b6] px-5 pb-20 pt-8 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="font-serif text-xl">Mindful Yogi</p>
          <nav
            aria-label="Footer"
            className="my-4 flex flex-wrap gap-x-6 gap-y-3 text-sm"
          >
            <a href="#home" className="py-2">
              Home
            </a>
            <a href="#about" className="py-2">
              Meet Preetha
            </a>
            <a href="#workshop" className="py-2">
              Workshop
            </a>
            <a href="#contact" className="py-2">
              Contact
            </a>
          </nav>
          <p className="max-w-3xl text-xs leading-6 text-[#5d473d]">
            Mindful Yogi offers supportive wellbeing practices. They are not
            medical treatment, diagnosis, or a substitute for professional care.
          </p>
        </div>
      </footer>
    </div>
  );
}
