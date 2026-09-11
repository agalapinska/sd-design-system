"use client";

import { useState } from "react";

import {
  KLASY,
  RODZAJE,
  dzisiaj,
  fmt,
  num,
  nowyId,
  type Stan,
  type Transakcja,
} from "@/lib/portfel/model";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Btn, Input, S, Select } from "./ui";

type Formularz = Omit<Transakcja, "id">;

const PUSTA = (): Formularz => ({
  konto: "",
  data: dzisiaj(),
  ticker: "",
  nazwa: "",
  klasa: "Akcje zagraniczne",
  waluta: "PLN",
  rodzaj: "Zakup",
  liczba: "",
  cena: "",
  prowizja: "",
  kurs: "1",
  wht: "",
  komentarz: "",
});

export function Transakcje({ state, update }: { state: Stan; update: Aktualizacja }) {
  const [f, setF] = useState<Formularz>(PUSTA);
  const [dodano, setDodano] = useState(false);
  const set = <K extends keyof Formularz>(k: K, v: Formularz[K]) =>
    setF((x) => ({ ...x, [k]: v }));

  const gotowkowa = ["Wpłata", "Wypłata", "Dywidenda", "Odsetki", "Koszt"].includes(f.rodzaj);

  const brakuje = !f.data
    ? "Podaj datę."
    : !gotowkowa && !f.ticker
      ? "Podaj ticker."
      : !f.cena
        ? gotowkowa
          ? "Podaj kwotę."
          : "Podaj cenę."
        : !gotowkowa && !f.liczba
          ? "Podaj liczbę."
          : "";

  const dodaj = () => {
    if (brakuje) return;
    update((s) => ({ ...s, transactions: [...s.transactions, { ...f, id: nowyId() }] }));
    setF({ ...PUSTA(), konto: f.konto, data: f.data });
    setDodano(true);
    setTimeout(() => setDodano(false), 2500);
  };

  const usun = (t: Transakcja) => {
    if (
      window.confirm(
        `Usunąć transakcję: ${t.rodzaj} ${t.ticker || ""} z ${t.data}? Tej operacji nie można cofnąć.`,
      )
    )
      update((s) => ({ ...s, transactions: s.transactions.filter((x) => x.id !== t.id) }));
  };

  const lista = [...state.transactions].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  const etykieta = { fontSize: 11, color: S.muted, marginBottom: 3 } as const;

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") dodaj();
        }}
        style={{ background: S.card, border: `1px solid ${S.line}`, borderRadius: 10, padding: 14 }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Nowa transakcja</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: 8,
          }}
        >
          <div>
            <div style={etykieta}>Rodzaj</div>
            <Select value={f.rodzaj} onChange={(e) => set("rodzaj", e.target.value)}>
              {RODZAJE.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </Select>
          </div>
          <div>
            <div style={etykieta}>Data</div>
            <Input type="date" value={f.data} onChange={(e) => set("data", e.target.value)} />
          </div>
          <div>
            <div style={etykieta}>Konto</div>
            <Input
              value={f.konto}
              placeholder="np. IKE, XTB"
              onChange={(e) => set("konto", e.target.value)}
            />
          </div>
          {!gotowkowa && (
            <>
              <div>
                <div style={etykieta}>Ticker</div>
                <Input
                  value={f.ticker}
                  placeholder="np. VWCE"
                  onChange={(e) => set("ticker", e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <div style={etykieta}>Nazwa</div>
                <Input value={f.nazwa} onChange={(e) => set("nazwa", e.target.value)} />
              </div>
              <div>
                <div style={etykieta}>Klasa aktywów</div>
                <Select value={f.klasa} onChange={(e) => set("klasa", e.target.value)}>
                  {KLASY.filter((k) => k !== "Gotówka").map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </Select>
              </div>
              <div>
                <div style={etykieta}>Liczba</div>
                <Input
                  inputMode="decimal"
                  value={String(f.liczba ?? "")}
                  onChange={(e) => set("liczba", e.target.value)}
                />
              </div>
            </>
          )}
          {(f.rodzaj === "Dywidenda" || f.rodzaj === "Odsetki") && (
            <>
              <div>
                <div style={etykieta}>Ticker (opcjonalnie)</div>
                <Input
                  value={f.ticker}
                  onChange={(e) => set("ticker", e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <div style={etykieta}>Podatek u źródła % (zagr.)</div>
                <Input
                  inputMode="decimal"
                  value={String(f.wht ?? "")}
                  placeholder="np. 15"
                  onChange={(e) => set("wht", e.target.value)}
                />
              </div>
            </>
          )}
          <div>
            <div style={etykieta}>{gotowkowa ? "Kwota" : "Cena (w walucie)"}</div>
            <Input
              inputMode="decimal"
              value={String(f.cena ?? "")}
              onChange={(e) => set("cena", e.target.value)}
            />
          </div>
          <div>
            <div style={etykieta}>Waluta</div>
            <Input value={f.waluta} onChange={(e) => set("waluta", e.target.value.toUpperCase())} />
          </div>
          <div>
            <div style={etykieta}>Kurs PLN</div>
            <Input
              inputMode="decimal"
              value={String(f.kurs ?? "")}
              onChange={(e) => set("kurs", e.target.value)}
            />
          </div>
          <div>
            <div style={etykieta}>Prowizja PLN</div>
            <Input
              inputMode="decimal"
              value={String(f.prowizja ?? "")}
              onChange={(e) => set("prowizja", e.target.value)}
            />
          </div>
        </div>
        <div
          style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
        >
          <Btn
            onClick={dodaj}
            disabled={!!brakuje}
            style={{ opacity: brakuje ? 0.5 : 1, cursor: brakuje ? "not-allowed" : "pointer" }}
          >
            Dodaj transakcję
          </Btn>
          {brakuje ? (
            <span style={{ fontSize: 12, color: S.muted }}>{brakuje}</span>
          ) : dodano ? (
            <span role="status" style={{ fontSize: 13, color: S.up, fontWeight: 600 }}>
              Dodano ✓
            </span>
          ) : null}
        </div>
      </div>

      <div
        style={{
          overflowX: "auto",
          background: S.card,
          border: `1px solid ${S.line}`,
          borderRadius: 10,
        }}
      >
        {lista.length === 0 ? (
          <div style={{ padding: 16, color: S.muted, fontSize: 14 }}>
            Brak transakcji. Zacznij od wpłaty gotówki.
          </div>
        ) : (
          <table
            style={{
              borderCollapse: "collapse",
              width: "100%",
              minWidth: 720,
              fontSize: 13,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <thead>
              <tr style={{ color: S.muted }}>
                {["Data", "Rodzaj", "Ticker", "Liczba", "Cena", "Kurs", "Prowizja", "Total PLN", ""].map(
                  (h, i) => (
                    <th
                      key={i}
                      style={{
                        padding: "9px 10px",
                        textAlign: i >= 3 && i <= 7 ? "right" : "left",
                        fontWeight: 600,
                        borderBottom: `1px solid ${S.line}`,
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {lista.map((t) => {
                const total = (num(t.liczba) || 1) * num(t.cena) * (num(t.kurs) || 1);
                return (
                  <tr key={t.id} style={{ borderBottom: `1px solid ${S.line}` }}>
                    <td style={{ padding: "7px 10px", whiteSpace: "nowrap" }}>{t.data}</td>
                    <td style={{ padding: "7px 10px" }}>
                      {t.rodzaj}
                      {t.konto ? (
                        <span style={{ color: S.muted, fontSize: 11 }}> · {t.konto}</span>
                      ) : (
                        ""
                      )}
                    </td>
                    <td style={{ padding: "7px 10px" }}>{t.ticker}</td>
                    <td style={{ padding: "7px 10px", textAlign: "right" }}>{t.liczba}</td>
                    <td style={{ padding: "7px 10px", textAlign: "right" }}>
                      {t.cena} {t.waluta !== "PLN" ? t.waluta : ""}
                    </td>
                    <td style={{ padding: "7px 10px", textAlign: "right" }}>{t.kurs}</td>
                    <td style={{ padding: "7px 10px", textAlign: "right" }}>{t.prowizja}</td>
                    <td style={{ padding: "7px 10px", textAlign: "right", fontWeight: 600 }}>
                      {fmt(total, 2)}
                    </td>
                    <td style={{ padding: "7px 6px" }}>
                      <Btn
                        kind="danger"
                        style={{ padding: "8px 12px", fontSize: 12, minHeight: 36 }}
                        onClick={() => usun(t)}
                      >
                        Usuń
                      </Btn>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
