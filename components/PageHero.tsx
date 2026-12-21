import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  titleId?: string;
  children?: ReactNode;
  image?: {
    src: string;
    alt: string;
    position?: string;
  };
};

/**
 * Shared editorial page opening: text on the left, one of Preetha's
 * practice photographs bleeding to the right edge.
 */
export default function PageHero({ eyebrow, title, titleId, children, image }: PageHeroProps) {
  return (
    <section
      aria-labelledby={titleId}
      className={`grid border-b border-[var(--line)] ${image ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}
    >
      <div
        className={`container-x flex flex-col justify-center py-16 lg:py-24 ${
          image ? "lg:max-w-none lg:pl-[max(4rem,calc((100vw-80rem)/2+4rem))] lg:pr-16" : ""
        }`}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={titleId} className="display-page mt-7 max-w-4xl">
          {title}
        </h1>
        {children ? (
          <div className="body-copy mt-8 max-w-2xl space-y-5 text-[var(--body)]">{children}</div>
        ) : null}
      </div>
      {image ? (
        <div className="relative h-[min(70vh,480px)] lg:h-auto lg:min-h-[600px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
            style={{ objectPosition: image.position ?? "50% 70%" }}
          />
        </div>
      ) : null}
    </section>
  );
}
