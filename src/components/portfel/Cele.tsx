"use client";

import { KLASY, KOLORY, fmt, fmtZl, num, type Stan } from "@/lib/portfel/model";
import type { Obliczenia } from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Input, S } from "./ui";

export function Cele({
  obl,
  state,
  update,
}: {
  obl: Obliczenia;
  state: Stan;
  update: Aktualizacja;
}) {
  const suma = KLASY.reduce((s, k) => s + num(state.targets[k]), 0);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div
        style={{ background: S.card, border: `1px solid ${S.line}`, borderRadius: 10, padding: 14 }}
      >
        <div style={{ fontSize: 14, fontWeight: 700 }}>Docelowa alokacja</div>
        <div style={{ fontSize: 12, color: S.muted, margin: "4px 0 12px" }}>
          Suma celów:{" "}
          <b style={{ color: Math.abs(suma - 100) < 0.01 ? S.up : S.down }}>{fmt(suma, 1)}%</b>
          {Math.abs(suma - 100) >= 0.01 ? " — powinna wynosić 100%" : ""}
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {obl.alokacja.map((a) => (
            <div
              key={a.klasa}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 76px 90px 110px",
                gap: 8,
                alignItems: "center",
                fontSize: 13,
              }}
            >
              <div
                style={{
                  minWidth: 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: KOLORY[a.klasa],
                    marginRight: 6,
                  }}
                />
                {a.klasa}
              </div>
              <Input
                aria-label={`Cel dla ${a.klasa}`}
                inputMode="decimal"
                value={String(state.targets[a.klasa] ?? 0)}
                onChange={(e) =>
                  update((s) => ({ ...s, targets: { ...s.targets, [a.klasa]: e.target.value } }))
                }
                style={{ textAlign: "right", padding: "6px 8px" }}
              />
              <div style={{ textAlign: "right", color: S.muted, fontVariantNumeric: "tabular-nums" }}>
                {fmt(a.udzial, 1)}% teraz
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontVariantNumeric: "tabular-nums",
                  color: a.odCelu >= 0 ? S.up : S.down,
                  fontWeight: 600,
                }}
              >
                {a.odCelu >= 0 ? "dokup " : "nadwyżka "}
                {fmtZl(Math.abs(a.odCelu))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.5 }}>
        Kolumna po prawej to gotowy plan rebalancingu przy obecnej wartości portfela (
        {fmtZl(obl.wartosc)}). Pamiętaj: rebalancing przez dokupowanie nowymi wpłatami nie generuje
        podatku Belki — sprzedaż tak.
      </div>
    </div>
  );
}
