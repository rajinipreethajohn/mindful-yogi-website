import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SiteNav from "@/components/SiteNav";
import { poses } from "./poses";

export const metadata: Metadata = {
  title: "Postures | Mindful Yogi",
  description: "Explore the Mindful Yogi asana library with photographs, Sanskrit names, and English names in their original learning sequence.",
};

export default function PracticePage() {
  return (
    <div className="bg-[var(--page)] text-[var(--ink)]">
      <SiteNav active="practice" />
      <main id="main">
        <PageHero
          eyebrow="Experiencing yoga"
          titleId="practice-title"
          title={
            <>
              A practice, one <em className="italic">posture at a time.</em>
            </>
          }
          image={{
            src: "/poses/08Veerabhadrasana3.webp",
            alt: "Preetha balancing in Veerabhadrasana III, warrior III",
            position: "50% 46%",
          }}
        >
          <p>Asana is the third of the eight limbs of Patanjali’s Ashtanga Yoga. It is one part of a whole path: ethical living, personal observances, posture, breath regulation, turning the senses inward, concentration, meditation, and samadhi — meditative absorption.</p>
          <p>Here, we approach asana as a practice of self-discipline, patience, and attention. Learning to meet the body with steadiness and ease helps prepare us for sitting, breathing, and meditation. This practice belongs within the wider eight-limbed path toward samadhi.</p>
          <p>The Yoga Sutras, commonly counted as 196 aphorisms, reach far beyond physical postures. Sutra 2.46 offers a concise definition of asana, followed by two sutras on its practice and effects (2.47–2.48).</p>
        </PageHero>

        <section className="bg-[var(--dark)] px-5 py-20 text-center text-[var(--on-dark)] sm:py-24">
          <figure className="mx-auto max-w-3xl">
            <figcaption className="eyebrow eyebrow-on-dark">Patanjali’s Yoga Sutra 2.46</figcaption>
            <blockquote className="mt-7">
              <p lang="sa" className="text-4xl leading-relaxed text-[var(--gold)] sm:text-5xl">स्थिरसुखमासनम् ॥२.४६॥</p>
              <p lang="sa-Latn" className="mt-3 text-xl italic text-[var(--on-dark-soft)]">sthira-sukham āsanam</p>
              <p className="mt-6 font-serif text-3xl italic leading-snug sm:text-[2.6rem]">“Posture should be steady and comfortable.”</p>
            </blockquote>
            <p className="body-copy mx-auto mt-6 max-w-xl text-[var(--on-dark)]">Steadiness and ease guide our practice: a foundation for the deeper work of yoga.</p>
            <p className="mt-4 text-sm text-[var(--on-dark-soft)]">Source: Krishnamacharya Yoga Mandiram</p>
          </figure>
        </section>

        <section className="section" aria-labelledby="asana-library">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
              <div>
                <p className="eyebrow">Asana</p>
                <h2 id="asana-library" className="display-2 mt-5">The asana library</h2>
              </div>
              <p className="text-[15px] text-[var(--body)]">{poses.length} postures to explore</p>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {poses.map((pose) => (
                <li key={pose.id}>
                  <article aria-labelledby={`${pose.id}-name`}>
                    <div className="relative aspect-[9/16] overflow-hidden bg-[var(--peach)]">
                      <Image
                        src={pose.src}
                        alt={`Preetha demonstrating ${pose.sanskrit}`}
                        fill
                        sizes="(min-width: 1024px) 18vw, (min-width: 640px) 44vw, 46vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-4 text-[12px] font-semibold tracking-[0.16em] text-[var(--muted)]">{pose.number}</p>
                    <h3 id={`${pose.id}-name`} className="mt-1 font-serif text-xl leading-snug sm:text-2xl">{pose.sanskrit}</h3>
                    <p className="mt-1 text-[14px] leading-6 text-[var(--body)] sm:text-[15px]">{pose.english}</p>
                  </article>
                </li>
              ))}
            </ul>
            <p className="body-copy mt-14 max-w-2xl text-[var(--body)]">This library is growing. Detailed pose guides with alignment, modifications, and mindful transitions are coming soon.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
