"use client";

import { useMemo } from "react";

import { fmt, fmtZl, type Stan } from "@/lib/portfel/model";
import { policzPodatek, projekcjaKonta } from "@/lib/portfel/obliczenia";
import { S } from "./ui";

export function Podatek({ state }: { state: Stan }) {
  const lata = useMemo(() => policzPodatek(state), [state]);
  const belkaZKont = (state.konta || []).reduce((s, k) => s + projekcjaKonta(k).podatekRok, 0);

  if (lata.length === 0 && belkaZKont === 0)
    return (
      <div style={{ color: S.muted, fontSize: 14, padding: 16 }}>
        Brak transakcji do rozliczenia. Podatek liczy się z transakcji sprzedaży i zagranicznych
        dywidend na kontach opodatkowanych (nazwy kont zawierające „IKE” lub „IKZE” są automatycznie
        pomijane jako zwolnione).
      </div>
    );

  const naglowki = [
    "Rok",
    "Przychód (sprzedaż)",
    "Koszty (FIFO + prowizje)",
    "Dochód / strata",
    "Podatek 19%",
    "Dyw. zagr. brutto",
    "Zapłacone u źródła",
    "Dopłata od dywidend",
    "Razem do zapłaty",
  ];

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {lata.length > 0 && (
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
              minWidth: 820,
              fontSize: 13,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <thead>
              <tr style={{ color: S.muted }}>
                {naglowki.map((h, i) => (
                  <th
                    key={h}
                    style={{
                      padding: "9px 10px",
                      textAlign: i === 0 ? "left" : "right",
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
              {lata.map((y) => (
                <tr key={y.rok} style={{ borderBottom: `1px solid ${S.line}` }}>
                  <td style={{ padding: "8px 10px", fontWeight: 700 }}>{y.rok}</td>
                  <td style={{ padding: "8px 10px", textAlign: "right" }}>{fmt(y.przychod, 2)}</td>
                  <td style={{ padding: "8px 10px", textAlign: "right" }}>{fmt(y.koszty, 2)}</td>
                  <td
                    style={{
                      padding: "8px 10px",
                      textAlign: "right",
                      color: y.dochod >= 0 ? S.up : S.down,
                      fontWeight: 600,
                    }}
                  >
                    {fmt(y.dochod, 2)}
                  </td>
                  <td style={{ padding: "8px 10px", textAlign: "right" }}>{fmt(y.podGielda, 2)}</td>
                  <td style={{ padding: "8px 10px", textAlign: "right" }}>{fmt(y.dywBrutto, 2)}</td>
                  <td style={{ padding: "8px 10px", textAlign: "right" }}>{fmt(y.dywWht, 2)}</td>
                  <td style={{ padding: "8px 10px", textAlign: "right" }}>
                    {fmt(y.podDywDoDoplaty, 2)}
                  </td>
                  <td style={{ padding: "8px 10px", textAlign: "right", fontWeight: 700 }}>
                    {fmtZl(y.razem, 2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {belkaZKont > 0 && (
        <div
          style={{
            background: S.card,
            border: `1px solid ${S.line}`,
            borderRadius: 10,
            padding: 12,
            fontSize: 13,
          }}
        >
          Konta oszczędnościowe: prognozowany podatek Belki na najbliższe 12 miesięcy to{" "}
          <b>{fmtZl(belkaZKont, 2)}</b>. Bank pobiera go sam przy kapitalizacji — nie wpisujesz tego
          do żadnej deklaracji.
        </div>
      )}

      {lata.some((y) => y.ikeZwolnione > 0) && (
        <div
          style={{
            background: S.card,
            border: `1px solid ${S.line}`,
            borderRadius: 10,
            padding: 12,
            fontSize: 13,
          }}
        >
          Pominięte jako zwolnione (IKE/IKZE):{" "}
          {lata
            .filter((y) => y.ikeZwolnione > 0)
            .map((y) => `${y.rok}: ${fmtZl(y.ikeZwolnione)}`)
            .join(" · ")}{" "}
          — sprzedaż i dywidendy na tych kontach nie wchodzą do PIT-38.
        </div>
      )}

      {lata.some((y) => y.dywPL > 0) && (
        <div style={{ fontSize: 12, color: S.muted }}>
          Dywidendy i odsetki polskie ({fmtZl(lata.reduce((s, y) => s + y.dywPL, 0))} łącznie) mają
          podatek pobrany automatycznie przez płatnika — nie deklarujesz ich w PIT-38.
        </div>
      )}

      <div
        style={{
          background: S.card,
          border: `1px solid ${S.line}`,
          borderRadius: 10,
          padding: 14,
          fontSize: 13,
          lineHeight: 1.6,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Jak czytać tę tabelę (zasady z PIT-38)</div>
        Koszty zakupu liczone są metodą FIFO i stają się kosztem podatkowym dopiero w roku sprzedaży
        — dlatego portfel (średni koszt) i podatek (FIFO) mogą pokazywać inny zysk z tej samej
        sprzedaży. Kursy walut w transakcjach wpisuj po kursie NBP z dnia roboczego poprzedzającego
        transakcję (D-1), bo tak wymaga ustawa. Strata z danego roku obniża dochód giełdowy w
        kolejnych 5 latach (max 50% straty rocznie albo jednorazowo do 5 mln zł) — jeśli widzisz rok
        ze stratą, pamiętaj o polu 28 w PIT-38 w latach zyskownych. Dochodów z PIT-38 nie łączy się z
        dochodami ze skali podatkowej: nie wpływają na drugi próg i nie rozlicza się ich wspólnie z
        małżonkiem. Dane z PIT-8C od polskich maklerów mają pierwszeństwo przed tym szacunkiem;
        transakcje u zagranicznych brokerów rozliczasz sam, dokładnie tak jak liczy ta tabela. To
        narzędzie pomocnicze, nie porada podatkowa — przy wątpliwościach skonsultuj się z doradcą.
      </div>
    </div>
  );
}
