"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { navLinks, contact } from "@/content/site";

/*
 * Uwaga projektowa z Figmy (Navbar / 5 / → Content):
 * docelowo dojdzie wyszukiwarka, przełącznik języka i rozwijane menu pod każdą
 * pozycją. Struktura poniżej zostawia na to miejsce (lista `navLinks` przyjmuje
 * pole `children`), ale w tej wersji renderujemy dokładnie to, co jest w makiecie.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Zablokuj scroll tła, gdy otwarte jest menu mobilne.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 rounded-b-[20px] bg-white shadow-navbar">
      <div className="container-page flex items-center justify-between gap-6 py-4 lg:py-8 lg:pb-8">
        <Link href="/" className="shrink-0" aria-label="Sport Data — strona główna">
          <Image
            src="/img/logo-sportdata.svg"
            alt="Sport Data"
            width={188}
            height={48}
            priority
            className="h-9 w-auto lg:h-12"
          />
        </Link>

        {/* Nawigacja desktop */}
        <nav aria-label="Główna" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-8 xl:gap-14">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="-my-2 inline-flex items-center py-2 text-lg font-medium tracking-[0.04em] text-black transition-colors hover:text-brand-700 xl:text-xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex xl:gap-8">
          <Button href="/kontakt" variant="secondary">
            Zapytaj o ofertę
          </Button>
          <Button href={`tel:${contact.phoneRaw}`}>Zadzwoń</Button>
        </div>

        {/* Przełącznik menu — tylko mobile / tablet */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobilne"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-800 lg:hidden"
        >
          <span className="sr-only">{open ? "Zamknij menu" : "Otwórz menu"}</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M5 5l14 14" />
                <path d="M19 5L5 19" />
              </>
            ) : (
              <>
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Panel mobilny */}
      <div
        id="menu-mobilne"
        hidden={!open}
        className="border-t border-gray-100 lg:hidden"
      >
        <nav aria-label="Główna — mobilna" className="container-page py-4">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="block border-b border-gray-100 py-3.5 text-lg font-medium text-gray-800"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 pb-2" onClick={close}>
            <Button href={`tel:${contact.phoneRaw}`}>Zadzwoń</Button>
            <Button href="/kontakt" variant="secondary">
              Zapytaj o ofertę
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
