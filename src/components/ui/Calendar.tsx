"use client";

import { useState } from "react";

/*
 * Kalendarz i wybór godziny — umawianie wizji lokalnej, planowanie przeglądu
 * serwisowego, rezerwacja terminu montażu.
 *
 * Siatka to <table> z nagłówkami dni, dzięki czemu czytnik ekranu ogłasza
 * „wtorek, 12”. Wybrany dzień niesie aria-pressed, dziś ma obrys, nie sam kolor.
 */

const DAYS = ["pn", "wt", "śr", "cz", "pt", "so", "nd"];
const MONTHS = [
  "styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec",
  "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień",
];

function buildMonth(year: number, month: number) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // poniedziałek pierwszy
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= days; d += 1) cells.push(d);
  while (cells.length % 7) cells.push(null);
  return cells;
}

export function Calendar({
  year,
  month,
  today,
  selected,
  onSelect,
}: {
  year: number;
  month: number;
  /** Dzień oznaczony jako dzisiejszy — podajemy z zewnątrz, żeby widok był deterministyczny. */
  today?: number;
  selected?: number;
  onSelect?: (day: number) => void;
}) {
  const [current, setCurrent] = useState({ year, month });
  const cells = buildMonth(current.year, current.month);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  const sameMonth = current.year === year && current.month === month;

  const step = (delta: number) => {
    const next = new Date(current.year, current.month + delta, 1);
    setCurrent({ year: next.getFullYear(), month: next.getMonth() });
  };

  return (
    <div className="w-full max-w-80 border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => step(-1)}
          className="inline-flex size-11 items-center justify-center text-gray-500 hover:text-gray-900"
        >
          <span className="sr-only">Poprzedni miesiąc</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>
        <p aria-live="polite" className="text-base font-medium text-gray-900">
          {MONTHS[current.month]} {current.year}
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          className="inline-flex size-11 items-center justify-center text-gray-500 hover:text-gray-900"
        >
          <span className="sr-only">Następny miesiąc</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            {DAYS.map((d) => (
              <th key={d} scope="col" className="pb-2 text-xs font-medium uppercase text-gray-400">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => (
                <td key={j} className="p-0.5 text-center">
                  {day && (
                    <button
                      type="button"
                      aria-pressed={selected === day && sameMonth}
                      onClick={() => onSelect?.(day)}
                      className={`inline-flex size-9 items-center justify-center text-sm transition-colors ${
                        selected === day && sameMonth
                          ? "bg-brand-700 font-medium text-white"
                          : "text-gray-800 hover:bg-brand-50"
                      } ${today === day && sameMonth && selected !== day ? "border border-brand-700" : ""}`}
                    >
                      {day}
                    </button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Wybór godziny — siatka slotów zamiast pola tekstowego; mniej błędów wprowadzania. */
export function TimePicker({
  slots,
  selected,
  onSelect,
  taken = [],
}: {
  slots: string[];
  selected?: string;
  onSelect?: (slot: string) => void;
  taken?: string[];
}) {
  return (
    <fieldset className="w-full max-w-80">
      <legend className="mb-2 text-base font-medium text-gray-800">Godzina</legend>
      <ul className="grid grid-cols-3 gap-2">
        {slots.map((slot) => {
          const disabled = taken.includes(slot);
          const active = selected === slot;
          return (
            <li key={slot}>
              <button
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => onSelect?.(slot)}
                className={`w-full border px-2 py-2.5 text-sm transition-colors ${
                  active
                    ? "border-brand-700 bg-brand-700 font-medium text-white"
                    : disabled
                      ? "cursor-not-allowed border-gray-100 text-gray-200 line-through"
                      : "border-gray-200 text-gray-800 hover:border-brand-700"
                }`}
              >
                {slot}
                {disabled && <span className="sr-only"> — termin zajęty</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
