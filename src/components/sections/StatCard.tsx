"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Kolejne wartości licznika; ostatnia jest wartością docelową (wyróżniona). */
  steps: string[];
  text: string;
  unit: string;
};

/**
 * Karta statystyki z „przewijanym” licznikiem — w makiecie widoczne są dwie
 * poprzednie wartości wygaszone gradientem i wartość docelowa w kolorze marki.
 * Rolowanie startuje dopiero, gdy karta wejdzie w widok; przy `prefers-reduced-motion`
 * od razu pokazujemy stan docelowy.
 */
export default function StatCard({ steps, text, unit }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [rolled, setRolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Przy `prefers-reduced-motion` globalna reguła w globals.css skraca przejście
    // do zera — licznik pojawia się od razu w stanie docelowym.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRolled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const previous = steps.slice(0, -1);
  const target = steps[steps.length - 1];

  return (
    <div
      ref={ref}
      className="flex flex-1 items-center gap-4 rounded-lg border border-gray-50 bg-white p-3 shadow-card lg:gap-5"
    >
      <div
        className={`flex flex-col px-2 py-2 text-[44px] font-bold leading-[0.72] tracking-[-0.03em] tabular-nums transition-all duration-700 ease-out sm:text-[56px] lg:text-[64px] ${
          rolled ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {previous.map((step) => (
          <span
            key={step}
            aria-hidden
            className="bg-gradient-to-b from-[rgba(52,52,52,0.8)] to-white bg-clip-text text-transparent"
          >
            {step}
          </span>
        ))}
        <span className="font-semibold text-brand-700">{target}</span>
      </div>

      <p className="flex flex-col text-lg font-bold leading-[1.2] tracking-[-0.015em] lg:text-2xl lg:leading-7">
        <span className="whitespace-pre-line text-gray-500">{text}</span>
        <span className="text-brand-700">{unit}</span>
      </p>
    </div>
  );
}
