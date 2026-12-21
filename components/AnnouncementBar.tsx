"use client";

import { useEffect, useRef } from "react";
import { WORKSHOP_ENDS_AT, WORKSHOP_FORM_URL } from "./site";

export default function AnnouncementBar() {
  const barRef = useRef<HTMLDivElement>(null);

  // The page is static, so check the visitor's clock and quietly hide the
  // bar once the workshop has finished.
  useEffect(() => {
    if (barRef.current && Date.now() > new Date(WORKSHOP_ENDS_AT).getTime()) {
      barRef.current.hidden = true;
    }
  }, []);

  return (
    <div ref={barRef} className="bg-[var(--dark)] text-[var(--on-dark)]">
      <p className="container-x flex min-h-10 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[12px] leading-5 tracking-[0.06em] sm:text-[13px]">
        <span>
          <span className="text-[var(--gold)]">Breathe &amp; Rest</span>
          <span className="hidden sm:inline"> · Prāṇāyāma &amp; Yoga Nidrā</span>{" "}
          · Thu 14 January 2027 · online · RM30, pay after attending
        </span>
        <a
          href={WORKSHOP_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-8 items-center gap-1 font-semibold uppercase tracking-[0.16em] text-[var(--gold)] underline decoration-[var(--gold)]/40 underline-offset-4 hover:decoration-[var(--gold)]"
        >
          Register <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens a Google Form in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
