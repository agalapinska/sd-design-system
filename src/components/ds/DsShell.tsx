"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { sections } from "@/content/design-system";

/**
 * Rama dokumentacji: stała nawigacja boczna, poniżej `lg` rozwijana spod
 * paska jako nakładka (nie spycha treści). System ma jeden zestaw tokenów
 * dla obu marek, więc nie ma tu przełącznika motywu.
 */
export default function DsShell({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(sections[0].id);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-96px 0px -70% 0px" },
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Escape zamyka rozwinięte menu — nakładka musi dać się zamknąć z klawiatury.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#161616]">
      <header className="sticky top-0 z-40 border-b border-[#e0e0e0] bg-white">
        <div className="mx-auto flex h-16 max-w-[1584px] items-center gap-4 px-4 lg:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/img/logo-sportdata.svg"
              alt="Sport Data"
              width={120}
              height={30}
              className="h-6 w-auto"
            />
          </Link>
          <span aria-hidden className="h-6 w-px bg-[#e0e0e0]" />
          <span className="text-sm font-medium tracking-tight">Design System</span>

          <button
            type="button"
            onClick={() => setNavOpen((v) => !v)}
            aria-expanded={navOpen}
            aria-controls="ds-nav"
            className="ml-auto inline-flex size-10 items-center justify-center border border-[#e0e0e0] lg:hidden"
          >
            <span className="sr-only">{navOpen ? "Zamknij spis treści" : "Spis treści"}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden
            >
              {navOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </header>

      {/* Tło pod rozwiniętym menu — tylko na mobile, zamyka je kliknięciem. */}
      {navOpen && (
        <button
          type="button"
          aria-hidden
          tabIndex={-1}
          onClick={() => setNavOpen(false)}
          className="fixed inset-0 top-16 z-20 cursor-default bg-black/20 lg:hidden"
        />
      )}

      <div className="mx-auto flex max-w-[1584px] px-4 lg:px-6">
        {/*
          Poniżej `lg` spis treści jest nakładką rozwijaną spod paska —
          nie wchodzi w układ, więc nie spycha treści w dół.
        */}
        <nav
          id="ds-nav"
          aria-label="Spis treści"
          className={`${
            navOpen ? "block" : "hidden"
          } fixed inset-x-0 top-16 z-30 max-h-[70vh] overflow-y-auto border-b border-[#e0e0e0] bg-white py-2 shadow-lg lg:sticky lg:z-auto lg:block lg:h-[calc(100vh-4rem)] lg:max-h-none lg:w-64 lg:shrink-0 lg:overflow-visible lg:border-r lg:border-b-0 lg:bg-transparent lg:py-8 lg:pr-6 lg:shadow-none`}
        >
          <ul className="flex flex-col px-4 lg:px-0">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setNavOpen(false)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`block border-l-2 py-2 pl-4 text-sm transition-colors ${
                    active === s.id
                      ? "border-l-[#161616] bg-[#f4f4f4] font-medium text-[#161616]"
                      : "border-l-transparent text-[#525252] hover:bg-[#f4f4f4] hover:text-[#161616]"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 flex-1 pb-24 lg:pl-12">{children}</div>
      </div>
    </div>
  );
}
