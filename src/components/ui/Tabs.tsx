"use client";

import { useId, useRef, useState, type ReactNode } from "react";

export type Tab = { label: string; content: ReactNode };

/**
 * Zakładki karty produktu (opis / specyfikacja / zastosowania).
 * Klawiatura: strzałki przełączają zakładkę, Home i End skaczą na skraje —
 * wzorzec Tabs z WAI-ARIA.
 */
export default function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const listRef = useRef<HTMLDivElement>(null);

  const focusTab = (index: number) => {
    setActive(index);
    const buttons = listRef.current?.querySelectorAll("button");
    buttons?.[index]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") focusTab((active + 1) % tabs.length);
    if (e.key === "ArrowLeft") focusTab((active - 1 + tabs.length) % tabs.length);
    if (e.key === "Home") focusTab(0);
    if (e.key === "End") focusTab(tabs.length - 1);
  };

  return (
    <div className="w-full">
      <div
        ref={listRef}
        role="tablist"
        onKeyDown={onKeyDown}
        className="flex gap-6 overflow-x-auto border-b border-gray-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`-mb-px shrink-0 border-b-2 px-1 py-3 text-base font-medium transition-colors ${
              i === active
                ? "border-b-brand-700 text-gray-900"
                : "border-b-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="pt-6 text-base leading-relaxed text-gray-600"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
