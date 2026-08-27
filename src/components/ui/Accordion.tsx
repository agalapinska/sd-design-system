"use client";

import { useId, useState } from "react";

export type AccordionItem = { question: string; answer: string };

/**
 * Składana lista pytań. Na stronie głównej FAQ jest rozwinięte w całości
 * (tak jest w makiecie), ale na podstronach i w centrum pomocy lista bywa
 * długa — wtedy używamy tego wariantu.
 *
 * Dostępność: nagłówek to `button` w `h3`, panel powiązany przez
 * aria-controls, stan przez aria-expanded.
 */
export default function Accordion({
  items,
  defaultOpen = -1,
}: {
  items: AccordionItem[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const base = useId();

  return (
    <div className="w-full border-t border-gray-200">
      {items.map((item, i) => {
        const expanded = open === i;
        const panelId = `${base}-panel-${i}`;
        const buttonId = `${base}-button-${i}`;

        return (
          <div key={item.question} className="border-b border-gray-200">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold leading-7 text-gray-900 transition-colors hover:text-brand-700"
              >
                {item.question}
                <svg
                  aria-hidden
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className={`shrink-0 transition-transform duration-200 ${
                    expanded ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
              <p className="pb-5 pr-8 text-base leading-relaxed text-gray-600">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
