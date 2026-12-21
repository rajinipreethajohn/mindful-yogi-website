import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteNav from "@/components/SiteNav";
import { YOUTUBE_URL } from "@/components/site";

export const metadata: Metadata = {
  title: "Philosophy | Mindful Yogi",
  description:
    "Explore yoga philosophy with Preetha through video lessons, Sanskrit terms, and questions for everyday reflection.",
};

type Lesson = {
  title: string;
  videoId?: string;
  duration?: string;
  summary?: string;
  sanskrit?: string;
  reflection?: string;
};

const lessons: Lesson[] = [
  {
    title: "What Is Yoga, Really?",
    videoId: "FgWXeB0_Rxk",
    duration: "9:49",
    summary:
      "An exploration of the true meaning of yoga, beyond physical postures and into everyday life.",
    sanskrit: "योग — Yoga",
    reflection: "Can I practise yoga even when I am not on my yoga mat?",
  },
  { title: "Yama — How We Relate to the World" },
  { title: "Niyama — How We Relate to Ourselves" },
  { title: "Asana — Why the Body Matters" },
  { title: "Pranayama — More Than Breathing" },
  { title: "Pratyahara — Turning the Senses Inward" },
  { title: "Dharana, Dhyana and Samadhi" },
  { title: "Who Was Patanjali?" },
  { title: "The Eight Limbs of Yoga" },
  { title: "Yoga Beyond Asana" },
  { title: "Karma and Dharma" },
  { title: "Vairagya — Detachment Without Indifference" },
  { title: "Aham, Atman and the Nature of Self" },
  { title: "Maya — What Does “Illusion” Mean?" },
  { title: "Yoga in Everyday Life" },
];

const publishedLessons = lessons
  .map((lesson, index) => ({ ...lesson, number: index + 1 }))
  .filter((lesson) => lesson.videoId);

export default function PhilosophyPage() {
  return (
    <div className="bg-[var(--page)] text-[var(--ink)]">
      <SiteNav active="philosophy" />
      <main id="main">
        <PageHero
          eyebrow="Understanding yoga"
          title={
            <>
              Philosophy as a living <em className="italic">library.</em>
            </>
          }
          image={{
            src: "/poses/28Gomukhasana.webp",
            alt: "Preetha seated in Gomukhasana, cow face pose",
            position: "50% 80%",
          }}
        >
          <p>
            Explore yoga philosophy with Preetha through video lessons that
            connect Sanskrit terms and yogic ideas to everyday life.
          </p>
          <div className="grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
            {[
              ["Watch", "the video lesson"],
              ["Read", "the summary and Sanskrit notes"],
              ["Reflect", "with one question for your day"],
            ].map(([verb, rest]) => (
              <p key={verb} className="text-[15px] leading-6">
                <span className="block font-serif text-2xl text-[var(--ink)]">{verb}</span>
                {rest}
              </p>
            ))}
          </div>
        </PageHero>

        <section className="section bg-[var(--sand)]">
          <div className="container-x">
            <div className="grid gap-8 lg:grid-cols-[0.34fr_0.66fr]">
              <p className="eyebrow">Curriculum</p>
              <div>
                <h2 className="display-2">A sequence for learning yoga beyond asana.</h2>
                <p className="body-copy mt-6 max-w-2xl text-[var(--body)]">
                  Start with the first lesson and reflect on how yoga can show up
                  in the moments you spend away from the mat.
                </p>
              </div>
            </div>

            <div className="mt-14 space-y-8">
              {publishedLessons.map((lesson) => (
                <article
                  key={lesson.title}
                  className="grid gap-8 border border-[var(--line)] bg-[var(--card)] p-6 sm:p-9 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12"
                >
                  <div className="min-w-0">
                    <iframe
                      className="aspect-video w-full border-0"
                      src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}`}
                      title={lesson.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--muted)]">
                      <span>{lesson.duration}</span>
                      <a
                        href={`https://www.youtube.com/watch?v=${lesson.videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        Watch on YouTube <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <p className="eyebrow">
                      Lesson {String(lesson.number).padStart(2, "0")}
                    </p>
                    <h3 className="display-3 mt-4">{lesson.title}</h3>
                    <p className="body-copy mt-5 text-[var(--body)]">{lesson.summary}</p>
                    <div className="mt-6 border-t border-[var(--line)] pt-5">
                      <p className="eyebrow">Sanskrit</p>
                      <p className="mt-2 text-2xl">
                        <span lang="sa">{lesson.sanskrit?.split(" — ")[0]}</span>
                        {lesson.sanskrit?.includes(" — ") ? (
                          <span className="font-serif"> — {lesson.sanskrit.split(" — ")[1]}</span>
                        ) : null}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[var(--line)] pt-5">
                      <p className="eyebrow">Reflection</p>
                      <p className="mt-2 font-serif text-2xl italic leading-snug text-[var(--body)]">
                        {lesson.reflection}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="body-copy mt-10 text-[var(--body)]">
              New lessons are added to the{" "}
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
              >
                Mindful Yogi YouTube channel ↗
              </a>{" "}
              as they are published.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
