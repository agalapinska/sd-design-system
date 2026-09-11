"use client";

import { fmt, fmtPct, type Stan } from "@/lib/portfel/model";
import type { Obliczenia } from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Input, S } from "./ui";

export function Pozycje({
  obl,
  state,
  update,
}: {
  obl: Obliczenia;
  state: Stan;
  update: Aktualizacja;
}) {
  const setQuote = (ticker: string, pole: "cena" | "kurs", val: string) =>
    update((s) => ({
      ...s,
      quotes: { ...s.quotes, [ticker]: { ...(s.quotes[ticker] || {}), [pole]: val } },
    }));

  if (obl.pozycje.length === 0)
    return (
      <div style={{ color: S.muted, fontSize: 14, padding: 16 }}>
        Brak otwartych pozycji. Dodaj transakcje zakupu, a pozycje policzą się same (metoda średniego
        kosztu).
      </div>
    );

  const naglowki = [
    "Ticker",
    "Klasa",
    "Liczba",
    "Śr. koszt PLN",
    "Cena bieżąca",
    "Kurs waluty",
    "Wartość PLN",
    "Zysk PLN",
    "Zysk %",
  ];

  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ fontSize: 12, color: S.muted }}>
        Ceny bieżące i kursy walut aktualizujesz ręcznie w tabeli — bez nich wycena opiera się na
        ostatniej cenie transakcyjnej. Zmiany zapisują się od razu.
      </div>
      <div
        style={{
          overflowX: "auto",
          background: S.card,
          border: `1px solid ${S.line}`,
          borderRadius: 10,
        }}
      >
        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            minWidth: 760,
            fontSize: 13,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <thead>
            <tr style={{ textAlign: "right", color: S.muted }}>
              {naglowki.map((h, i) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 10px",
                    textAlign: i < 2 ? "left" : "right",
                    fontWeight: 600,
                    borderBottom: `1px solid ${S.line}`,
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {obl.pozycje.map((p) => (
              <tr key={p.ticker} style={{ borderBottom: `1px solid ${S.line}` }}>
                <td style={{ padding: "8px 10px" }}>
                  <b>{p.ticker}</b>
                  <div style={{ fontSize: 11, color: S.muted }}>
                    {p.nazwa} · {p.waluta}
                  </div>
                </td>
                <td style={{ padding: "8px 10px", fontSize: 12 }}>{p.klasa}</td>
                <td style={{ padding: "8px 10px", textAlign: "right" }}>
                  {fmt(p.qty, 4).replace(/[,.]?0+$/, "")}
                </td>
                <td style={{ padding: "8px 10px", textAlign: "right" }}>{fmt(p.avgPLN, 2)}</td>
                <td style={{ padding: "8px 10px", textAlign: "right", width: 90 }}>
                  <Input
                    aria-label={`Cena bieżąca ${p.ticker}`}
                    value={String(state.quotes[p.ticker]?.cena ?? "")}
                    placeholder={fmt(p.ostCena, 2)}
                    onChange={(e) => setQuote(p.ticker, "cena", e.target.value)}
                    style={{ padding: "6px 7px", fontSize: 16, textAlign: "right" }}
                  />
                </td>
                <td style={{ padding: "8px 10px", textAlign: "right", width: 78 }}>
                  <Input
                    aria-label={`Kurs waluty ${p.ticker}`}
                    value={String(state.quotes[p.ticker]?.kurs ?? "")}
                    placeholder={fmt(p.ostKurs, 4)}
                    onChange={(e) => setQuote(p.ticker, "kurs", e.target.value)}
                    style={{ padding: "6px 7px", fontSize: 16, textAlign: "right" }}
                  />
                </td>
                <td style={{ padding: "8px 10px", textAlign: "right", fontWeight: 700 }}>
                  {fmt(p.wartosc)}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    textAlign: "right",
                    color: p.zysk >= 0 ? S.up : S.down,
                    fontWeight: 600,
                  }}
                >
                  {fmt(p.zysk)}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    textAlign: "right",
                    color: p.zysk >= 0 ? S.up : S.down,
                  }}
                >
                  {fmtPct(p.zyskPct)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
