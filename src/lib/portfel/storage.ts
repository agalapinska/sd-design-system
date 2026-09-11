"use client";

/**
 * Trwały zapis danych trackera.
 *
 * Strona jest eksportem statycznym (GitHub Pages) — nie ma backendu, więc dane
 * trzymamy w `localStorage` przeglądarki. Źródłem prawdy jest sam localStorage,
 * a komponenty czytają go przez `useSyncExternalStore`: dzięki temu dwie
 * otwarte karty widzą te same liczby. Nic nie wychodzi na serwer i nic nie
 * synchronizuje się między urządzeniami — od tego jest eksport i import JSON.
 */

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { PUSTY, PUSTY_MIESIAC, STORAGE_KEY, type Stan, nowyId } from "./model";

export type StatusZapisu = "zapisano" | "błąd zapisu";

/** Uzupełnia braki w danych wczytanych ze starszej wersji aplikacji. */
export function scal(surowe: Partial<Stan> | null | undefined): Stan {
  const s: Stan = { ...PUSTY, ...(surowe || {}) };
  s.transactions = s.transactions || [];
  s.quotes = s.quotes || {};
  s.targets = { ...PUSTY.targets, ...(s.targets || {}) };
  s.snapshots = s.snapshots || [];
  s.cele = s.cele || [];
  s.konta = s.konta || [];
  s.zobowiazania = s.zobowiazania || [];
  s.oplatyStale = s.oplatyStale || [];
  s.pit = s.pit || {};
  s.budzet = s.budzet || {};

  // Stare, proste wpisy budżetowe → pełna struktura miesiąca.
  if (Array.isArray(s.budget) && s.budget.length) {
    const b = { ...s.budzet };
    for (const w of s.budget) {
      if (!w.miesiac || b[w.miesiac]) continue;
      b[w.miesiac] = {
        ...PUSTY_MIESIAC(),
        przychody: w.przychod
          ? [{ id: nowyId(), nazwa: "Przychód (migracja)", dzien: "", kwota: w.przychod }]
          : [],
        wydatki: w.koszty
          ? [
              {
                id: nowyId(),
                data: w.miesiac + "-15",
                kategoria: "Inne",
                opis: w.notatka || "migracja",
                kwota: w.koszty,
              },
            ]
          : [],
      };
    }
    s.budzet = b;
    s.budget = [];
  }

  for (const [klucz, m] of Object.entries(s.budzet)) {
    s.budzet[klucz] = { ...PUSTY_MIESIAC(), ...m };
  }

  return s;
}

/* --------------------------- magazyn zewnętrzny -------------------------- */

/** Wartownik na czas renderu serwerowego — przed hydracją nie ma localStorage. */
const SSR = "<ssr>";

const sluchacze = new Set<() => void>();

function powiadom() {
  for (const s of [...sluchacze]) s();
}

function subskrybuj(cb: () => void) {
  sluchacze.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    sluchacze.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function odczytaj(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

const odczytajNaSerwerze = () => SSR;

function zparsuj(surowe: string | null): Stan {
  if (!surowe) return scal(null);
  try {
    return scal(JSON.parse(surowe));
  } catch {
    return scal(null);
  }
}

export type Aktualizacja = (u: Stan | ((s: Stan) => Stan)) => void;

export function useTrwalyStan(): [Stan | null, Aktualizacja, StatusZapisu, () => void] {
  const surowe = useSyncExternalStore(subskrybuj, odczytaj, odczytajNaSerwerze);
  const [status, setStatus] = useState<StatusZapisu>("zapisano");

  // Przed hydracją nie znamy danych — komponent pokazuje wtedy ekran ładowania.
  const state = useMemo(() => (surowe === SSR ? null : zparsuj(surowe)), [surowe]);

  const update = useCallback<Aktualizacja>((updater) => {
    const poprzedni = zparsuj(odczytaj());
    const next = typeof updater === "function" ? updater(poprzedni) : updater;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStatus("zapisano");
    } catch {
      setStatus("błąd zapisu");
    }
    powiadom();
  }, []);

  return [state, update, status, powiadom];
}

/** Pobiera kopię danych jako plik JSON. */
export function eksportuj(state: Stan) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `finanse-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/** Wczytuje kopię danych z pliku JSON. */
export async function importuj(plik: File): Promise<Stan> {
  const tekst = await plik.text();
  return scal(JSON.parse(tekst));
}
