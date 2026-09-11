"use client";

import {
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { KOLORY, fmt, fmtZl, type Stan } from "@/lib/portfel/model";
import {
  majatek,
  miesieczneZobowiazania,
  projekcjaKonta,
  type Obliczenia,
} from "@/lib/portfel/obliczenia";
import { PasekProgu } from "./PasekProgu";
import { Btn, Kafel, S, siatka, type Zakladka } from "./ui";

export function Dashboard({
  obl,
  state,
  rok,
  setTab,
}: {
  obl: Obliczenia;
  state: Stan;
  rok: string;
  setTab: (t: Zakladka) => void;
}) {
  const pieData = obl.alokacja
    .filter((a) => a.wartosc > 0)
    .map((a) => ({ name: a.klasa, value: a.wartosc }));
  const odCelu = obl.alokacja
    .filter((a) => a.cel > 0 || a.wartosc > 0)
    .map((a) => ({ name: a.klasa.replace("Obligacje ", "Obl. "), odCelu: Math.round(a.odCelu) }));
  const walData = Object.entries(obl.waluty).filter(([, v]) => Math.abs(v) > 0.01);
  const brakDanych = obl.wartosc === 0 && obl.wplatyNetto === 0 && (state.konta || []).length === 0;

  const m = majatek(state, obl.wartosc);
  const zob = miesieczneZobowiazania(state);
  const odsetkiZKont = (state.konta || []).reduce(
    (s, k) => s + projekcjaKonta(k).odsetkiRokNetto,
    0,
  );

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {brakDanych && (
        <div
          style={{
            background: S.card,
            border: `1px dashed ${S.line}`,
            borderRadius: 10,
            padding: 18,
            color: S.muted,
            fontSize: 14,
            lineHeight: 1.5,
          }}
        >
          <div style={{ marginBottom: 10 }}>
            Pusto. Zacznij od wpłaty gotówki i zakupów w zakładce Transakcje albo od kont
            oszczędnościowych i zobowiązań — reszta policzy się sama. Dane zostają w tej
            przeglądarce.
          </div>
          <Btn onClick={() => setTab("Transakcje")}>Dodaj pierwszą transakcję</Btn>
        </div>
      )}

      <PasekProgu state={state} rok={rok} />

      <div style={siatka(150)}>
        <Kafel
          label="Majątek netto"
          value={fmtZl(m.netto)}
          tone={m.netto >= 0 ? "up" : "down"}
          sub="portfel + oszczędności − dług"
        />
        <Kafel label="Portfel inwestycyjny" value={fmtZl(m.portfel)} />
        <Kafel
          label="Konta oszczędnościowe"
          value={fmtZl(m.oszczednosci)}
          sub={odsetkiZKont > 0 ? `odsetki netto/rok: ${fmt(odsetkiZKont)} zł` : undefined}
        />
        <Kafel
          label="Zadłużenie"
          value={fmtZl(m.dlug)}
          tone={m.dlug > 0 ? "down" : undefined}
          sub={zob.ratyRazem > 0 ? `raty: ${fmt(zob.ratyRazem)} zł/mies.` : undefined}
        />
        <Kafel
          label="Stałe obciążenia"
          value={fmtZl(zob.razem)}
          sub="raty + opłaty stałe, miesięcznie"
        />
      </div>

      <div style={siatka(150)}>
        <Kafel label="Wpłaty netto" value={fmtZl(obl.wplatyNetto)} />
        <Kafel label="Otwarte pozycje" value={fmtZl(obl.otwarte)} />
        <Kafel
          label="Gotówka"
          value={fmtZl(obl.gotowka)}
          tone={obl.gotowka < 0 ? "down" : undefined}
          sub={obl.gotowka < 0 ? "ujemna — sprawdź wpłaty" : undefined}
        />
        <Kafel
          label="Zysk niezrealizowany"
          value={fmtZl(obl.niezrealizowany)}
          tone={obl.niezrealizowany >= 0 ? "up" : "down"}
        />
        <Kafel
          label="Zysk zrealizowany"
          value={fmtZl(obl.zrealizowany)}
          tone={obl.zrealizowany >= 0 ? "up" : "down"}
          sub="brutto, przed podatkiem Belki 19%"
        />
        <Kafel label="Dywidendy i odsetki" value={fmtZl(obl.dywidendy)} />
        <Kafel
          label="Prowizje i koszty"
          value={fmtZl(obl.koszty)}
          tone={obl.koszty > 0 ? "down" : undefined}
        />
        <Kafel
          label="Wynik łączny"
          value={fmtZl(obl.niezrealizowany + obl.zrealizowany + obl.dywidendy - obl.koszty)}
          tone={
            obl.niezrealizowany + obl.zrealizowany + obl.dywidendy - obl.koszty >= 0 ? "up" : "down"
          }
        />
      </div>

      {pieData.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 14,
          }}
        >
          <div
            style={{
              background: S.card,
              border: `1px solid ${S.line}`,
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Struktura portfela</div>
            <div style={{ height: 240 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={1}
                  >
                    {pieData.map((d) => (
                      <Cell key={d.name} fill={KOLORY[d.name] || "#999"} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => fmtZl(Number(v))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "4px 12px",
                fontSize: 12,
                color: S.muted,
              }}
            >
              {pieData.map((d) => (
                <span key={d.name}>
                  <span
                    style={{
                      display: "inline-block",
                      width: 9,
                      height: 9,
                      borderRadius: 2,
                      background: KOLORY[d.name],
                      marginRight: 5,
                    }}
                  />
                  {d.name} · {fmt((d.value / obl.wartosc) * 100, 1)}%
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              background: S.card,
              border: `1px solid ${S.line}`,
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Odchylenie od celu</div>
            <div style={{ fontSize: 12, color: S.muted, marginBottom: 6 }}>
              ile brakuje (+) lub jest za dużo (−) względem docelowej alokacji
            </div>
            <div style={{ height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={odCelu} layout="vertical" margin={{ left: 8, right: 16 }}>
                  <XAxis type="number" tickFormatter={(v) => fmt(Number(v))} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11 }} />
                  <ReferenceLine x={0} stroke={S.muted} />
                  <Tooltip formatter={(v) => fmtZl(Number(v))} />
                  <Bar dataKey="odCelu" radius={3}>
                    {odCelu.map((d) => (
                      <Cell key={d.name} fill={d.odCelu >= 0 ? S.up : S.down} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {walData.length > 0 && (
        <div
          style={{ background: S.card, border: `1px solid ${S.line}`, borderRadius: 10, padding: 14 }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Waluty w portfelu</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {walData.map(([w, v]) => (
              <div
                key={w}
                style={{
                  border: `1px solid ${S.line}`,
                  borderRadius: 8,
                  padding: "8px 12px",
                  fontSize: 13,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <b>{w}</b> · {fmtZl(v)} · {fmt((v / obl.wartosc) * 100, 1)}%
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
