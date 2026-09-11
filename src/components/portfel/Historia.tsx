"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { dzisiaj, fmt, fmtZl, type Stan } from "@/lib/portfel/model";
import { majatek, type Obliczenia } from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Btn, S } from "./ui";

export function Historia({
  obl,
  state,
  update,
}: {
  obl: Obliczenia;
  state: Stan;
  update: Aktualizacja;
}) {
  const snap = () => {
    const dzis = dzisiaj();
    const m = majatek(state, obl.wartosc);
    update((s) => ({
      ...s,
      snapshots: [
        ...s.snapshots.filter((x) => x.data !== dzis),
        {
          data: dzis,
          wartosc: Math.round(obl.wartosc),
          wplaty: Math.round(obl.wplatyNetto),
          gotowka: Math.round(obl.gotowka),
          zysk: Math.round(
            obl.niezrealizowany + obl.zrealizowany + obl.dywidendy - obl.koszty,
          ),
          oszczednosci: Math.round(m.oszczednosci),
          dlug: Math.round(m.dlug),
        },
      ].sort((a, b) => a.data.localeCompare(b.data)),
    }));
  };

  const usun = (data: string) => {
    if (window.confirm(`Usunąć zapis z ${data}?`))
      update((s) => ({ ...s, snapshots: s.snapshots.filter((x) => x.data !== data) }));
  };

  const dane = state.snapshots.map((s) => ({
    ...s,
    netto: Math.round(s.wartosc + (s.oszczednosci || 0) - (s.dlug || 0)),
  }));

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <Btn onClick={snap}>Zapisz stan na dziś</Btn>
        <span style={{ fontSize: 12, color: S.muted }}>
          Zapisuj np. raz w miesiącu — z tego powstaje wykres majątku, wartości portfela i wpłat.
        </span>
      </div>

      {dane.length > 1 && (
        <div
          style={{
            background: S.card,
            border: `1px solid ${S.line}`,
            borderRadius: 10,
            padding: 14,
            height: 300,
          }}
        >
          <ResponsiveContainer>
            <LineChart data={dane} margin={{ left: 8, right: 12, top: 8 }}>
              <CartesianGrid stroke={S.line} strokeDasharray="3 3" />
              <XAxis dataKey="data" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={(v) => fmt(Number(v) / 1000) + "k"} tick={{ fontSize: 11 }} width={44} />
              <Tooltip formatter={(v) => fmtZl(Number(v))} />
              <Legend />
              <Line
                type="monotone"
                dataKey="netto"
                name="Majątek netto"
                stroke={S.accent}
                strokeWidth={2.2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="wartosc"
                name="Wartość portfela"
                stroke={S.up}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="wplaty"
                name="Wpłaty netto"
                stroke={S.muted}
                strokeWidth={1.6}
                strokeDasharray="5 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {dane.length > 0 && (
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
              minWidth: 640,
              fontSize: 13,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <thead>
              <tr style={{ color: S.muted }}>
                {["Data", "Majątek netto", "Wartość", "Oszczędności", "Dług", "Wpłaty netto", "Wynik", ""].map(
                  (h, i) => (
                    <th
                      key={i}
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
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[...dane].reverse().map((x) => (
                <tr key={x.data} style={{ borderBottom: `1px solid ${S.line}` }}>
                  <td style={{ padding: "7px 10px" }}>{x.data}</td>
                  <td style={{ padding: "7px 10px", textAlign: "right", fontWeight: 700 }}>
                    {fmt(x.netto)}
                  </td>
                  <td style={{ padding: "7px 10px", textAlign: "right" }}>{fmt(x.wartosc)}</td>
                  <td style={{ padding: "7px 10px", textAlign: "right" }}>
                    {fmt(x.oszczednosci || 0)}
                  </td>
                  <td style={{ padding: "7px 10px", textAlign: "right", color: S.down }}>
                    {fmt(x.dlug || 0)}
                  </td>
                  <td style={{ padding: "7px 10px", textAlign: "right" }}>{fmt(x.wplaty)}</td>
                  <td
                    style={{
                      padding: "7px 10px",
                      textAlign: "right",
                      color: x.zysk >= 0 ? S.up : S.down,
                    }}
                  >
                    {fmt(x.zysk)}
                  </td>
                  <td style={{ padding: "7px 6px", textAlign: "right" }}>
                    <Btn
                      kind="danger"
                      style={{ padding: "8px 12px", fontSize: 12, minHeight: 36 }}
                      onClick={() => usun(x.data)}
                    >
                      Usuń
                    </Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
