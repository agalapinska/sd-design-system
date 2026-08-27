"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/content/home";

export default function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  // Aktywna kropka wynika z realnej pozycji przewijania — działa też przy geście na telefonie.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let distance = Number.POSITIVE_INFINITY;
      children.forEach((child, i) => {
        const childCenter = child.offsetLeft - track.offsetLeft + child.clientWidth / 2;
        const d = Math.abs(childCenter - center);
        if (d < distance) {
          distance = d;
          closest = i;
        }
      });
      setActive(closest);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const move = (delta: number) => {
    const next = Math.min(Math.max(active + delta, 0), testimonials.items.length - 1);
    scrollToIndex(next);
  };

  return (
    <section aria-labelledby="opinie-tytul" className="bg-white">
      <div className="container-page section-y flex flex-col gap-10 lg:gap-16">
        <div className="flex flex-col gap-3 lg:gap-4">
          <h2
            id="opinie-tytul"
            className="max-w-xl text-[28px] font-bold leading-[1.2] text-black sm:text-[36px] lg:text-[48px]"
          >
            {testimonials.title}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-gray-600 lg:text-lg">
            {testimonials.lead}
          </p>
        </div>

        <div className="relative flex flex-col items-center gap-8">
          <ul
            ref={trackRef}
            className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:gap-6 lg:gap-8 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.items.map((item) => (
              <li
                key={item.author}
                className="w-[85%] shrink-0 snap-center sm:w-[60%] lg:w-[422px]"
              >
                {/* Adnotacja z Figmy: opinia jest linkowana do wpisu w Google i ma stan hover. */}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col gap-6 rounded-lg border border-gray-200 bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-card lg:gap-8 lg:p-8"
                >
                  <Image
                    src="/img/stars.svg"
                    alt={`Ocena ${item.rating} na 5`}
                    width={116}
                    height={19}
                    className="h-[19px] w-[116px]"
                  />
                  <p className="flex-1 text-base leading-relaxed text-gray-600 lg:text-lg">
                    {item.quote}
                  </p>

                  {/* Część opinii pochodzi z Google i nie ma zdjęcia ani stanowiska —
                      wtedy ten wiersz się nie renderuje. */}
                  {(item.avatar || item.author) && (
                    <div className="flex items-center gap-4">
                      {item.avatar && (
                        <Image
                          src={item.avatar}
                          alt=""
                          width={56}
                          height={56}
                          className="size-14 rounded-full object-cover"
                        />
                      )}
                      <span className="flex flex-col text-base leading-relaxed text-black">
                        <span className="font-semibold">{item.author}</span>
                        {item.role && <span>{item.role}</span>}
                      </span>
                    </div>
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Strzałki — od tabletu w górę, na telefonie wystarcza gest przewijania. */}
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={active === 0}
            className="absolute -left-3 top-[140px] hidden size-14 items-center justify-center rounded-full border border-gray-200 bg-white transition disabled:opacity-40 md:flex lg:-left-7"
          >
            <span className="sr-only">Poprzednia opinia</span>
            <Image src="/img/arrow-left.svg" alt="" width={24} height={24} className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={active === testimonials.items.length - 1}
            className="absolute -right-3 top-[140px] hidden size-14 items-center justify-center rounded-full border border-gray-200 bg-white transition disabled:opacity-40 md:flex lg:-right-7"
          >
            <span className="sr-only">Następna opinia</span>
            <Image src="/img/arrow-right.svg" alt="" width={24} height={24} className="size-6" />
          </button>

          <ul className="flex items-center gap-3">
            {testimonials.items.map((item, i) => (
              <li key={item.author}>
                <button
                  type="button"
                  onClick={() => scrollToIndex(i)}
                  aria-current={i === active}
                  className={`block size-2.5 rounded-full transition-colors ${
                    i === active ? "bg-gray-800" : "bg-gray-200"
                  }`}
                >
                  <span className="sr-only">{`Opinia ${i + 1}`}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
