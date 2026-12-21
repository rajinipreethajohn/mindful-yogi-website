"use client";

import Link from "next/link";
import { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import YogicMark from "./YogicMark";
import { navItems, type NavKey } from "./site";

export default function SiteNav({ active }: { active?: NavKey }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--card)] focus:p-4"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <header
        className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--page)]/95 backdrop-blur-sm"
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <nav
          aria-label="Main"
          className="container-x flex h-[var(--nav-height)] items-center justify-between gap-6"
        >
          <Link
            href="/"
            onClick={close}
            className="flex min-h-11 shrink-0 items-center gap-2.5 text-[var(--ink)]"
            aria-current={active === "home" ? "page" : undefined}
          >
            <YogicMark symbol="lotus" className="h-8 w-8 text-[var(--accent)]" />
            <span className="font-serif text-[1.65rem] leading-none">Mindful Yogi</span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navItems.map((item) => {
              const isActive = active === item.key;
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center border-b text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[var(--accent)] ${
                      isActive
                        ? "border-[var(--accent)] text-[var(--accent)]"
                        : "border-transparent text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/#workshop"
              className="cta-button cta-secondary hidden min-h-11 px-5 sm:inline-flex"
            >
              Workshop
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--line)] text-[var(--ink)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!open}
          className="border-t border-[var(--line)] bg-[var(--page)] lg:hidden"
        >
          <ul className="container-x flex flex-col py-3">
            {[{ key: "home" as const, label: "Home", href: "/" }, ...navItems].map(
              (item) => (
                <li key={item.key} className="border-b border-[var(--line)]/70 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active === item.key ? "page" : undefined}
                    className={`flex min-h-14 items-center font-serif text-2xl ${
                      active === item.key ? "text-[var(--accent)]" : "text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li className="pt-4 pb-2 sm:hidden">
              <Link href="/#workshop" onClick={close} className="cta-button cta-primary w-full">
                Breathe &amp; Rest workshop
              </Link>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
