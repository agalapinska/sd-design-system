"use client";

import { useMemo, useRef, useState } from "react";

import { biezacyRok, fmtPct, fmtZl, type Stan } from "@/lib/portfel/model";
import { majatek, policz } from "@/lib/portfel/obliczenia";
import { eksportuj, importuj, useTrwalyStan } from "@/lib/portfel/storage";
import { Budzet } from "./Budzet";
import { Cele } from "./Cele";
import { Dashboard } from "./Dashboard";
import { Historia } from "./Historia";
import { Oszczednosci } from "./Oszczednosci";
import { Pit } from "./Pit";
import { Podatek } from "./Podatek";
import { Pozycje } from "./Pozycje";
import { Transakcje } from "./Transakcje";
import { Zobowiazania } from "./Zobowiazania";
import { Btn, S, ZAKLADKI, type Zakladka } from "./ui";

export default function App() {
  const [state, update, sync, odswiez] = useTrwalyStan();
  const [tab, setTab] = useState<Zakladka>("Dashboard");
  const [rok, setRok] = useState(biezacyRok());
  const plik = useRef<HTMLInputElement>(null);

  const obl = useMemo(() => (state ? policz(state) : null), [state]);

  if (!state || !obl)
    return (
      <div
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          background: S.bg,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          color: S.muted,
        }}
      >
        Wczytywanie danych…
      </div>
    );

  const m = majatek(state, obl.wartosc);

  const wczytajPlik = async (f: File | undefined) => {
    if (!f) return;
    if (
      !window.confirm(
        "Wczytanie kopii nadpisze dane zapisane w tej przeglądarce. Kontynuować?",
      )
    )
      return;
    try {
      const dane: Stan = await importuj(f);
      update(dane);
    } catch {
      window.alert("Nie udało się odczytać pliku — sprawdź, czy to kopia z tej aplikacji.");
    }
  };

  return (
    <div
      style={{
        fontFamily: "var(--font-inter), system-ui, -apple-system, sans-serif",
        background: S.bg,
        minHeight: "100vh",
        color: S.ink,
      }}
    >
      <style>{`
        .portfel * { touch-action: manipulation; }
        .portfel input:focus, .portfel select:focus { outline: 2px solid ${S.up}33; border-color: ${S.up}; }
        .portfel button:focus-visible, .portfel input[type=checkbox]:focus-visible { outline: 2px solid ${S.up}; outline-offset: 2px; }
        .portfel button { transition: opacity 150ms ease, background 150ms ease; }
        .portfel button:active { opacity: 0.7; }
        .portfel label { display: block; }
        @media (prefers-reduced-motion: reduce) { .portfel button { transition: none; } }
      `}</style>

      <div className="portfel">
        <header style={{ padding: "18px 16px 10px", maxWidth: 1080, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div style={{ fontSize: 13, color: S.muted }}>Majątek netto</div>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "-0.5px",
                }}
              >
                {fmtZl(m.netto)}
              </div>
              <div style={{ fontSize: 13, marginTop: 3, color: S.muted }}>
                portfel {fmtZl(m.portfel)} · oszczędności {fmtZl(m.oszczednosci)} · dług{" "}
                {fmtZl(m.dlug)}
              </div>
              {obl.wplatyNetto > 0 && (
                <div
                  style={{
                    fontSize: 13,
                    marginTop: 3,
                    color: obl.wartosc - obl.wplatyNetto >= 0 ? S.up : S.down,
                    fontWeight: 600,
                  }}
                >
                  {fmtZl(obl.wartosc - obl.wplatyNetto)} vs wpłaty (
                  {fmtPct((obl.wartosc / obl.wplatyNetto - 1) * 100)}, nominalnie)
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: sync === "błąd zapisu" ? S.down : S.muted }}>
                {sync === "zapisano" ? "● zapisano w przeglądarce" : sync}
              </span>
              <Btn kind="ghost" style={{ padding: "6px 10px", fontSize: 12, minHeight: 36 }} onClick={odswiez}>
                Odśwież
              </Btn>
              <Btn
                kind="ghost"
                style={{ padding: "6px 10px", fontSize: 12, minHeight: 36 }}
                onClick={() => eksportuj(state)}
              >
                Kopia (JSON)
              </Btn>
              <Btn
                kind="ghost"
                style={{ padding: "6px 10px", fontSize: 12, minHeight: 36 }}
                onClick={() => plik.current?.click()}
              >
                Wczytaj kopię
              </Btn>
              <input
                ref={plik}
                type="file"
                accept="application/json"
                style={{ display: "none" }}
                onChange={(e) => {
                  void wczytajPlik(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
          </div>

          <nav
            role="tablist"
            aria-label="Sekcje aplikacji"
            style={{
              display: "flex",
              gap: 4,
              marginTop: 14,
              overflowX: "auto",
              borderBottom: `1px solid ${S.line}`,
              position: "sticky",
              top: 0,
              background: S.bg,
              zIndex: 5,
            }}
          >
            {ZAKLADKI.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "12px 14px",
                  fontSize: 14,
                  minHeight: 44,
                  fontFamily: "inherit",
                  fontWeight: tab === t ? 700 : 500,
                  color: tab === t ? S.ink : S.muted,
                  borderBottom: tab === t ? `2.5px solid ${S.up}` : "2.5px solid transparent",
                  whiteSpace: "nowrap",
                }}
              >
                {t}
              </button>
            ))}
          </nav>
        </header>

        <main style={{ padding: "12px 16px 40px", maxWidth: 1080, margin: "0 auto" }}>
          {tab === "Dashboard" && <Dashboard obl={obl} state={state} rok={rok} setTab={setTab} />}
          {tab === "Pozycje" && <Pozycje obl={obl} state={state} update={update} />}
          {tab === "Transakcje" && <Transakcje state={state} update={update} />}
          {tab === "Cele" && <Cele obl={obl} state={state} update={update} />}
          {tab === "Oszczędności" && <Oszczednosci state={state} update={update} />}
          {tab === "Zobowiązania" && <Zobowiazania state={state} update={update} />}
          {tab === "Budżet" && <Budzet state={state} update={update} />}
          {tab === "PIT roczny" && <Pit state={state} update={update} rok={rok} setRok={setRok} />}
          {tab === "Podatek giełdowy" && <Podatek state={state} />}
          {tab === "Historia" && <Historia obl={obl} state={state} update={update} />}

          <p style={{ marginTop: 28, fontSize: 11, color: S.muted, lineHeight: 1.6 }}>
            Dane zapisują się wyłącznie w pamięci tej przeglądarki (localStorage) — nie wychodzą na
            żaden serwer i nie synchronizują się między urządzeniami. Wyczyszczenie danych witryny je
            skasuje, dlatego co jakiś czas rób kopię przyciskiem „Kopia (JSON)”.
          </p>
        </main>
      </div>
    </div>
  );
}
