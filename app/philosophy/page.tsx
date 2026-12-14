import type { Metadata } from "next";
import Image from "next/image";
import HomeShellAccent from "@/components/HomeShellAccent";
import SiteNav from "@/components/SiteNav";
import YogicMark from "@/components/YogicMark";
import styles from "../home.module.css";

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

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-xs font-medium uppercase text-[#827565]">{children}</p>
  );
}

export default function PhilosophyPage() {
  return (
    <main
      className={`${styles.paper} overflow-hidden bg-[#f5efe2] text-[#2d241d] antialiased [&_*]:tracking-normal`}
    >
      <SiteNav active="philosophy" />

      <section className="relative mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="grid items-end gap-14 lg:grid-cols-[1fr_0.82fr]">
          <div className="relative pt-40 sm:pt-48">
            <Image
              src="/tree.png"
              alt=""
              width={400}
              height={400}
              preload
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 -top-14 h-auto w-36 opacity-80 sm:-left-6 sm:w-44 lg:-top-28 lg:w-48"
            />
            <p className="mb-8 max-w-md text-xs font-medium uppercase text-[#7b5d49]">
              Understanding yoga
            </p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.94] text-[#1d1714] sm:text-6xl lg:text-[5rem]">
              Philosophy as a living <em className="italic">library.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#574739]">
              Explore yoga philosophy with Preetha through video lessons that
              connect Sanskrit terms and yogic ideas to everyday life.
            </p>
          </div>

          <aside className="relative mx-auto aspect-[4/5] w-full max-w-[28rem] rounded-t-[48%] bg-[#e8e1d2] lg:mr-0">
            <HomeShellAccent
              kind="spiral"
              className="left-5 top-[20%] h-10 w-10 rotate-[-18deg] opacity-55"
            />
            <HomeShellAccent
              kind="fan"
              className="bottom-5 right-6 h-10 w-10 rotate-[22deg] opacity-60"
            />
            <div className="absolute inset-x-0 bottom-0 px-8 pb-10 text-[#5b4d43] sm:px-12 sm:pb-14 lg:px-10">
              <p className="text-[10px] font-medium uppercase text-[#7b5d49]">
                Inside each lesson
              </p>
              <p className="mt-4 max-w-sm font-serif text-3xl leading-snug text-[#2d241d] sm:text-4xl">
                Term, meaning, <em>reflection.</em>
              </p>
              <p className="mt-5 max-w-sm text-sm leading-6">
                Watch the video, read the summary and Sanskrit notes, and take
                one question into your day.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative border-y border-[#ded6c8] bg-[#ede6d7] py-20 lg:py-28">
        <HomeShellAccent
          kind="fan"
          className="-left-5 top-8 h-16 w-16 rotate-[24deg] opacity-75 sm:-left-7 sm:h-20 sm:w-20"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.34fr_0.66fr]">
            <SectionLabel>Curriculum</SectionLabel>
            <div>
              <h2 className="font-serif text-4xl leading-tight text-[#221b18] sm:text-5xl">
                A sequence for learning yoga beyond asana.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#574739]">
                Start with the first lesson and reflect on how yoga can show up
                in the moments you spend away from the mat.
              </p>
            </div>
          </div>

          <div className="grid max-w-4xl gap-5 md:grid-cols-2">
            {publishedLessons.map((lesson) => (
              <article
                key={lesson.title}
                className="flex min-w-0 flex-col border border-[#d9d0bf] bg-[#fcf9f1] p-6 only:max-w-xl sm:p-7 md:only:col-span-2"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <p className="text-xs font-medium uppercase text-[#7d5a49]">
                    Lesson {String(lesson.number).padStart(2, "0")}
                  </p>

                  <YogicMark
                    symbol="mandala"
                    className="h-8 w-8 shrink-0 text-[#a58e73]/70"
                  />
                </div>

                <h3 className="font-serif text-2xl leading-tight text-[#261d19]">
                  {lesson.title}
                </h3>

                <iframe
                  className="mt-6 aspect-video min-h-[200px] w-full border-0"
                  src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}`}
                  title={lesson.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7b5d49]">
                  <span>{lesson.duration}</span>

                  <a
                    href={`https://www.youtube.com/watch?v=${lesson.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#261d19]"
                  >
                    Watch on YouTube
                  </a>
                </div>

                <p className="mt-6 text-sm leading-7 text-[#55473e]">
                  {lesson.summary}
                </p>

                <div className="mt-6 border-t border-[#e1d9cc] pt-4">
                  <p className="font-serif text-xl text-[#261d19]">
                    {lesson.sanskrit}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#e1d9cc] pt-4">
                  <p className="text-xs font-medium uppercase text-[#827565]">
                    Reflection
                  </p>

                  <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#574739]">
                    {lesson.reflection}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
