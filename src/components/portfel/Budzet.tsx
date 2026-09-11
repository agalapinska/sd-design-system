"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  KATEGORIE,
  PUSTY_MIESIAC,
  biezacyMiesiac,
  fmt,
  fmtZl,
  jest,
  num,
  nowyId,
  type Miesiac,
  type Stan,
  type Wydatek,
} from "@/lib/portfel/model";
import { harmonogram, oplataWMiesiacu } from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { PasekProgu } from "./PasekProgu";
import { Btn, Input, Kafel, MiniBtn, S, Sekcja, Select, UsunBtn, inpS, siatka } from "./ui";

type ListyMiesiaca = "przychody" | "oplaty" | "kredyty" | "dlugi" | "wplatyCele" | "wydatki";

export function Budzet({ state, update }: { state: Stan; update: Aktualizacja }) {
  const [mies, setMies] = useState(biezacyMiesiac());
  const m: Miesiac = { ...PUSTY_MIESIAC(), ...((state.budzet || {})[mies] || {}) };

  const setM = (zmiana: Partial<Miesiac>) =>
    update((s) => ({
      ...s,
      budzet: {
        ...(s.budzet || {}),
        [mies]: { ...PUSTY_MIESIAC(), ...((s.budzet || {})[mies] || {}), ...zmiana },
      },
    }));

  const editRow = (pole: ListyMiesiaca, id: string | number, k: string, v: unknown) =>
    setM({
      [pole]: (m[pole] as { id: string | number }[]).map((r) =>
        r.id === id ? { ...r, [k]: v } : r,
      ),
    } as Partial<Miesiac>);

  const addRow = (pole: ListyMiesiaca, wzor: Record<string, unknown>) =>
    setM({ [pole]: [...(m[pole] as object[]), { id: nowyId(), ...wzor }] } as Partial<Miesiac>);

  const delRow = (pole: ListyMiesiaca, id: string | number) =>
    setM({
      [pole]: (m[pole] as { id: string | number }[]).filter((r) => r.id !== id),
    } as Partial<Miesiac>);

  const kopiujPoprzedni = () => {
    const klucze = Object.keys(state.budzet || {})
      .filter((k) => k < mies)
      .sort();
    if (!klucze.length) return;
    const p = state.budzet[klucze[klucze.length - 1]];
    setM({
      oplaty: p.oplaty.map((o) => ({ ...o, id: nowyId(), zaplacone: false })),
      kredyty: p.kredyty.map((o) => ({ ...o, id: nowyId(), splata: "" })),
      przychody: p.przychody.map((o) => ({ ...o, id: nowyId() })),
      planKat: { ...p.planKat },
    });
  };

  /** Opłaty stałe zdefiniowane globalnie → wiersze tego miesiąca (bez duplikatów po nazwie). */
  const wczytajOplatyStale = () => {
    const juzSa = new Set(m.oplaty.map((o) => (o.nazwa || "").toLowerCase()));
    const nowe = (state.oplatyStale || [])
      .filter((o) => oplataWMiesiacu(o, mies) > 0)
      .filter((o) => !juzSa.has((o.nazwa || "").toLowerCase()))
      .map((o) => ({
        id: nowyId(),
        nazwa: o.nazwa,
        dzien: o.dzien,
        kwota: oplataWMiesiacu(o, mies),
        zaplacone: false,
      }));
    if (nowe.length) setM({ oplaty: [...m.oplaty, ...nowe] });
  };

  /** Raty kredytów i zakupów ratalnych → wiersze tego miesiąca, z podziałem na odsetki. */
  const wczytajRaty = () => {
    const juzSa = new Set(m.kredyty.map((k) => (k.nazwa || "").toLowerCase()));
    const nowe = (state.zobowiazania || [])
      .filter((z) => !juzSa.has((z.nazwa || "").toLowerCase()))
      .map((z) => {
        const h = harmonogram(z);
        return {
          id: nowyId(),
          nazwa: z.nazwa,
          dzien: z.dzien,
          plan: Math.round(h.rata * 100) / 100,
          splata: "",
          odsetki: Math.round(h.odsetkiMies * 100) / 100,
        };
      });
    if (nowe.length) setM({ kredyty: [...m.kredyty, ...nowe] });
  };

  /* --- przepływy: plan vs rzeczywistość --- */
  const kwotaPocz = num(m.kwotaPocz);
  const przychod = m.przychody.reduce((s, r) => s + num(r.kwota), 0);
  const przychodPlan = m.przychody.reduce(
    (s, r) => s + (jest(r.plan) ? num(r.plan) : num(r.kwota)),
    0,
  );
  const oplatyPlan = m.oplaty.reduce((s, r) => s + num(r.kwota), 0);
  const oplatyZapl = m.oplaty.reduce((s, r) => s + (r.zaplacone ? num(r.kwota) : 0), 0);
  const kredytyPlan = m.kredyty.reduce((s, r) => s + num(r.plan), 0);
  const kredytySplata = m.kredyty.reduce((s, r) => s + num(r.splata), 0);
  // Kosztem jest tylko część odsetkowa tego, co faktycznie spłacone; jeśli
  // odsetki nie są podane — konserwatywnie cała rata.
  const kredytyKoszt = m.kredyty.reduce((s, r) => {
    const splata = num(r.splata);
    if (splata <= 0) return s;
    return s + (jest(r.odsetki) ? Math.min(num(r.odsetki), splata) : splata);
  }, 0);
  const kredytyKapital = kredytySplata - kredytyKoszt;
  const dlugiSplacone = m.dlugi.reduce((s, r) => s + (r.splacony ? num(r.kwota) : 0), 0);
  const dlugiSuma = m.dlugi.reduce((s, r) => s + num(r.kwota), 0);
  const wydatki = m.wydatki.reduce((s, r) => s + num(r.kwota), 0);
  const wydatkiPlan = Object.values(m.planKat).reduce<number>((s, v) => s + num(v), 0);
  const naCele = m.wplatyCele.reduce((s, r) => s + num(r.kwota), 0);

  const pozostaloPlan =
    kwotaPocz + przychodPlan - oplatyPlan - wydatkiPlan - kredytyPlan - dlugiSuma - naCele;
  const pozostalo =
    kwotaPocz + przychod - oplatyZapl - wydatki - kredytySplata - dlugiSplacone - naCele;

  const kosztyZycia = oplatyZapl + wydatki + kredytyKoszt + dlugiSplacone;
  const stopa = przychod > 0 ? ((przychod - kosztyZycia) / przychod) * 100 : 0;

  const wydKat: Record<string, number> = {};
  for (const w of m.wydatki) wydKat[w.kategoria || "Inne"] = (wydKat[w.kategoria || "Inne"] || 0) + num(w.kwota);
  const katList = [...new Set([...KATEGORIE, ...Object.keys(m.planKat), ...Object.keys(wydKat)])];

  const wplatyNaCel = (nazwa?: string) =>
    Object.values(state.budzet || {}).reduce(
      (s, mm) =>
        s + (mm.wplatyCele || []).filter((w) => w.cel === nazwa).reduce((x, w) => x + num(w.kwota), 0),
      0,
    );

  const [nowyWyd, setNowyWyd] = useState<Omit<Wydatek, "id">>({
    data: "",
    kategoria: "Jedzenie",
    opis: "",
    kwota: "",
  });

  const dodajWydatek = () => {
    if (!nowyWyd.kwota) return;
    addRow("wydatki", { ...nowyWyd, data: nowyWyd.data || mies + "-01" });
    setNowyWyd((x) => ({ ...x, opis: "", kwota: "" }));
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end", flexWrap: "wrap" }}>
        <label style={{ fontSize: 11, color: S.muted }}>
          Miesiąc
          <Input type="month" value={mies} onChange={(e) => setMies(e.target.value)} style={{ width: 160 }} />
        </label>
        <label style={{ fontSize: 11, color: S.muted }}>
          Kwota początkowa
          <Input
            inputMode="decimal"
            value={String(m.kwotaPocz ?? "")}
            onChange={(e) => setM({ kwotaPocz: e.target.value })}
            style={{ width: 130 }}
          />
        </label>
        <MiniBtn onClick={kopiujPoprzedni}>Kopiuj układ z poprzedniego miesiąca</MiniBtn>
        <MiniBtn onClick={wczytajOplatyStale}>Wczytaj opłaty stałe</MiniBtn>
        <MiniBtn onClick={wczytajRaty}>Wczytaj raty i kredyty</MiniBtn>
      </div>

      <PasekProgu state={state} rok={mies.slice(0, 4)} />

      <div style={siatka(150)}>
        <Kafel label="Przychód" value={fmtZl(przychod)} sub={`plan: ${fmt(przychodPlan)}`} />
        <Kafel label="Koszty życia" value={fmtZl(kosztyZycia)} sub="odsetki z rat, bez części kapitałowej" />
        <Kafel label="Spłata kapitału kredytów" value={fmtZl(kredytyKapital)} sub="buduje majątek netto" />
        <Kafel label="Wpłaty na cele" value={fmtZl(naCele)} />
        <Kafel
          label="Pozostało w budżecie"
          value={fmtZl(pozostalo)}
          tone={pozostalo >= 0 ? "up" : "down"}
          sub={`plan: ${fmt(pozostaloPlan)}`}
        />
        <Kafel
          label="Stopa oszczędności"
          value={fmt(stopa, 1) + "%"}
          tone={stopa >= 0 ? "up" : "down"}
          sub="główny sterownik FIRE"
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
        <Sekcja
          tytul="Przychód"
          prawa={
            <MiniBtn onClick={() => addRow("przychody", { nazwa: "", dzien: "", plan: "", kwota: "" })}>
              + Dodaj
            </MiniBtn>
          }
        >
          {m.przychody.length === 0 && (
            <div style={{ fontSize: 12, color: S.muted }}>
              Wpłaty z dniem miesiąca — pensja, zlecenia, inne dochody.
            </div>
          )}
          {m.przychody.map((r) => (
            <div
              key={r.id}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 52px 72px 72px 36px",
                gap: 6,
                marginBottom: 6,
                alignItems: "center",
              }}
            >
              <Input
                aria-label="Nazwa przychodu"
                placeholder="np. Wypłata"
                value={r.nazwa ?? ""}
                onChange={(e) => editRow("przychody", r.id, "nazwa", e.target.value)}
                style={inpS}
              />
              <Input
                aria-label="Dzień"
                placeholder="dz."
                inputMode="numeric"
                value={String(r.dzien ?? "")}
                onChange={(e) => editRow("przychody", r.id, "dzien", e.target.value)}
                style={inpS}
              />
              <Input
                aria-label="Plan"
                placeholder="plan"
                inputMode="decimal"
                value={String(r.plan ?? "")}
                onChange={(e) => editRow("przychody", r.id, "plan", e.target.value)}
                style={{ ...inpS, textAlign: "right" }}
              />
              <Input
                aria-label="Kwota"
                placeholder="kwota"
                inputMode="decimal"
                value={String(r.kwota ?? "")}
                onChange={(e) => editRow("przychody", r.id, "kwota", e.target.value)}
                style={{ ...inpS, textAlign: "right" }}
              />
              <UsunBtn onClick={() => delRow("przychody", r.id)} label={`Usuń przychód ${r.nazwa || ""}`} />
            </div>
          ))}
        </Sekcja>

        <Sekcja
          tytul="Opłaty stałe"
          prawa={
            <MiniBtn onClick={() => addRow("oplaty", { nazwa: "", dzien: "", kwota: "", zaplacone: false })}>
              + Dodaj
            </MiniBtn>
          }
        >
          {m.oplaty.length === 0 && (
            <div style={{ fontSize: 12, color: S.muted }}>
              Czynsz, prąd, internet, subskrypcje. Odhaczaj po zapłacie — albo wczytaj listę z
              zakładki Zobowiązania.
            </div>
          )}
          {m.oplaty.map((r) => (
            <div
              key={r.id}
              style={{
                display: "grid",
                gridTemplateColumns: "22px 1fr 48px 80px 36px",
                gap: 6,
                marginBottom: 6,
                alignItems: "center",
              }}
            >
              <input
                type="checkbox"
                aria-label={`Zapłacone: ${r.nazwa || "opłata"}`}
                checked={!!r.zaplacone}
                onChange={(e) => editRow("oplaty", r.id, "zaplacone", e.target.checked)}
                style={{ accentColor: S.up, width: 16, height: 16 }}
              />
              <Input
                aria-label="Nazwa opłaty"
                placeholder="np. Czynsz"
                value={r.nazwa ?? ""}
                onChange={(e) => editRow("oplaty", r.id, "nazwa", e.target.value)}
                style={inpS}
              />
              <Input
                aria-label="Dzień"
                placeholder="dz."
                inputMode="numeric"
                value={String(r.dzien ?? "")}
                onChange={(e) => editRow("oplaty", r.id, "dzien", e.target.value)}
                style={inpS}
              />
              <Input
                aria-label="Kwota"
                placeholder="kwota"
                inputMode="decimal"
                value={String(r.kwota ?? "")}
                onChange={(e) => editRow("oplaty", r.id, "kwota", e.target.value)}
                style={{ ...inpS, textAlign: "right" }}
              />
              <UsunBtn onClick={() => delRow("oplaty", r.id)} label={`Usuń opłatę ${r.nazwa || ""}`} />
            </div>
          ))}
          {m.oplaty.length > 0 && (
            <div style={{ fontSize: 12, color: S.muted, textAlign: "right" }}>
              zapłacone {fmt(oplatyZapl)} / plan {fmt(oplatyPlan)}
            </div>
          )}
        </Sekcja>

        <Sekcja
          tytul="Kredyty i raty"
          prawa={
            <MiniBtn
              onClick={() => addRow("kredyty", { nazwa: "", dzien: "", plan: "", splata: "", odsetki: "" })}
            >
              + Dodaj
            </MiniBtn>
          }
        >
          {m.kredyty.length === 0 && (
            <div style={{ fontSize: 12, color: S.muted }}>
              Raty z tego miesiąca. Część odsetkowa jest kosztem, kapitał buduje majątek — przycisk
              „Wczytaj raty i kredyty” wypełni to z harmonogramów.
            </div>
          )}
          {m.kredyty.map((r) => (
            <div key={r.id} style={{ borderBottom: `1px solid ${S.line}`, padding: "6px 0", marginBottom: 6 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 56px 36px",
                  gap: 6,
                  marginBottom: 6,
                  alignItems: "center",
                }}
              >
                <Input
                  aria-label="Nazwa kredytu"
                  placeholder="np. hipoteka"
                  value={r.nazwa ?? ""}
                  onChange={(e) => editRow("kredyty", r.id, "nazwa", e.target.value)}
                  style={inpS}
                />
                <Input
                  aria-label="Dzień zapłaty"
                  placeholder="dz."
                  inputMode="numeric"
                  value={String(r.dzien ?? "")}
                  onChange={(e) => editRow("kredyty", r.id, "dzien", e.target.value)}
                  style={inpS}
                />
                <UsunBtn onClick={() => delRow("kredyty", r.id)} label={`Usuń kredyt ${r.nazwa || ""}`} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                <Input
                  aria-label="Planowana rata"
                  placeholder="plan raty"
                  inputMode="decimal"
                  value={String(r.plan ?? "")}
                  onChange={(e) => editRow("kredyty", r.id, "plan", e.target.value)}
                  style={{ ...inpS, textAlign: "right" }}
                />
                <Input
                  aria-label="Faktyczna spłata"
                  placeholder="spłata"
                  inputMode="decimal"
                  value={String(r.splata ?? "")}
                  onChange={(e) => editRow("kredyty", r.id, "splata", e.target.value)}
                  style={{ ...inpS, textAlign: "right" }}
                />
                <Input
                  aria-label="Część odsetkowa raty"
                  placeholder="w tym odsetki"
                  inputMode="decimal"
                  value={String(r.odsetki ?? "")}
                  onChange={(e) => editRow("kredyty", r.id, "odsetki", e.target.value)}
                  style={{ ...inpS, textAlign: "right" }}
                />
              </div>
            </div>
          ))}
          {m.kredyty.length > 0 && kredytyKapital > 0 && (
            <div style={{ fontSize: 12, color: S.muted, textAlign: "right" }}>
              kapitał: {fmt(kredytyKapital)} · odsetki (koszt): {fmt(kredytyKoszt)}
            </div>
          )}
        </Sekcja>

        <Sekcja
          tytul="Długi osobiste"
          prawa={
            <MiniBtn
              onClick={() => addRow("dlugi", { przedmiot: "", wierzyciel: "", kwota: "", splacony: false })}
            >
              + Dodaj
            </MiniBtn>
          }
        >
          {m.dlugi.length === 0 && (
            <div style={{ fontSize: 12, color: S.muted }}>
              Pożyczki od znajomych i rodziny. Odhaczaj po spłacie.
            </div>
          )}
          {m.dlugi.map((r) => (
            <div
              key={r.id}
              style={{
                display: "grid",
                gridTemplateColumns: "22px 1fr 86px 80px 36px",
                gap: 6,
                marginBottom: 6,
                alignItems: "center",
              }}
            >
              <input
                type="checkbox"
                aria-label={`Spłacony: ${r.przedmiot || "dług"}`}
                checked={!!r.splacony}
                onChange={(e) => editRow("dlugi", r.id, "splacony", e.target.checked)}
                style={{ accentColor: S.up, width: 16, height: 16 }}
              />
              <Input
                aria-label="Przedmiot długu"
                placeholder="przedmiot długu"
                value={r.przedmiot ?? ""}
                onChange={(e) => editRow("dlugi", r.id, "przedmiot", e.target.value)}
                style={inpS}
              />
              <Input
                aria-label="Wierzyciel"
                placeholder="wierzyciel"
                value={r.wierzyciel ?? ""}
                onChange={(e) => editRow("dlugi", r.id, "wierzyciel", e.target.value)}
                style={inpS}
              />
              <Input
                aria-label="Kwota"
                placeholder="kwota"
                inputMode="decimal"
                value={String(r.kwota ?? "")}
                onChange={(e) => editRow("dlugi", r.id, "kwota", e.target.value)}
                style={{ ...inpS, textAlign: "right" }}
              />
              <UsunBtn onClick={() => delRow("dlugi", r.id)} label={`Usuń dług ${r.przedmiot || ""}`} />
            </div>
          ))}
        </Sekcja>
      </div>

      <Sekcja
        tytul="Cele oszczędnościowe"
        prawa={
          <MiniBtn
            onClick={() =>
              update((s) => ({ ...s, cele: [...(s.cele || []), { id: nowyId(), nazwa: "", start: "", cel: "" }] }))
            }
          >
            + Nowy cel
          </MiniBtn>
        }
      >
        {(state.cele || []).length === 0 && (
          <div style={{ fontSize: 12, color: S.muted }}>
            Np. poduszka bezpieczeństwa, wakacje. Cel jest wspólny dla wszystkich miesięcy; wpłaty
            dopisujesz w danym miesiącu.
          </div>
        )}
        {(state.cele || []).map((c) => {
          const zebrano = num(c.start) + wplatyNaCel(c.nazwa);
          const pct = num(c.cel) > 0 ? Math.min(100, (zebrano / num(c.cel)) * 100) : 0;
          const wTym = m.wplatyCele.find((w) => w.cel === c.nazwa);
          return (
            <div key={c.id} style={{ display: "grid", gap: 6, marginBottom: 12 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 80px 80px 92px 36px",
                  gap: 6,
                  alignItems: "center",
                }}
              >
                <Input
                  aria-label="Nazwa celu"
                  placeholder="nazwa celu"
                  value={c.nazwa ?? ""}
                  onChange={(e) =>
                    update((s) => ({
                      ...s,
                      cele: s.cele.map((x) => (x.id === c.id ? { ...x, nazwa: e.target.value } : x)),
                    }))
                  }
                  style={inpS}
                />
                <Input
                  aria-label="Kwota startowa"
                  placeholder="start"
                  inputMode="decimal"
                  value={String(c.start ?? "")}
                  onChange={(e) =>
                    update((s) => ({
                      ...s,
                      cele: s.cele.map((x) => (x.id === c.id ? { ...x, start: e.target.value } : x)),
                    }))
                  }
                  style={{ ...inpS, textAlign: "right" }}
                />
                <Input
                  aria-label="Kwota docelowa"
                  placeholder="cel"
                  inputMode="decimal"
                  value={String(c.cel ?? "")}
                  onChange={(e) =>
                    update((s) => ({
                      ...s,
                      cele: s.cele.map((x) => (x.id === c.id ? { ...x, cel: e.target.value } : x)),
                    }))
                  }
                  style={{ ...inpS, textAlign: "right" }}
                />
                <Input
                  aria-label="Wpłata w tym miesiącu"
                  placeholder="wpłata w tym mies."
                  inputMode="decimal"
                  value={String(wTym ? wTym.kwota ?? "" : "")}
                  onChange={(e) => {
                    const v = e.target.value;
                    setM({
                      wplatyCele: wTym
                        ? m.wplatyCele.map((w) => (w.cel === c.nazwa ? { ...w, kwota: v } : w))
                        : [...m.wplatyCele, { id: nowyId(), cel: c.nazwa, kwota: v }],
                    });
                  }}
                  style={{ ...inpS, textAlign: "right" }}
                />
                <UsunBtn
                  onClick={() => {
                    if (
                      window.confirm(
                        `Usunąć cel „${c.nazwa || "bez nazwy"}”? Historia wpłat w miesiącach zostanie bez celu.`,
                      )
                    )
                      update((s) => ({ ...s, cele: s.cele.filter((x) => x.id !== c.id) }));
                  }}
                  label={`Usuń cel ${c.nazwa || ""}`}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 8, background: S.line, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ width: pct + "%", height: "100%", background: S.accent }} />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: S.muted,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                  }}
                >
                  {fmt(zebrano)} / {fmt(num(c.cel))} zł ({fmt(pct, 0)}%)
                </span>
              </div>
            </div>
          );
        })}
      </Sekcja>

      <Sekcja tytul="Wydatki w kategoriach — plan vs rzeczywiste">
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              borderCollapse: "collapse",
              width: "100%",
              minWidth: 420,
              fontSize: 13,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <thead>
              <tr style={{ color: S.muted }}>
                {["Kategoria", "Plan", "Rzeczywiste", "Różnica"].map((h, i) => (
                  <th
                    key={h}
                    style={{
                      padding: "8px 10px",
                      textAlign: i === 0 ? "left" : "right",
                      fontWeight: 600,
                      borderBottom: `1px solid ${S.line}`,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {katList.map((k) => {
                const plan = num(m.planKat[k]);
                const rz = wydKat[k] || 0;
                const dif = plan - rz;
                return (
                  <tr key={k} style={{ borderBottom: `1px solid ${S.line}` }}>
                    <td style={{ padding: "6px 10px" }}>{k}</td>
                    <td style={{ padding: "6px 10px", textAlign: "right", width: 100 }}>
                      <Input
                        aria-label={`Plan dla kategorii ${k}`}
                        inputMode="decimal"
                        value={String(m.planKat[k] ?? "")}
                        onChange={(e) => setM({ planKat: { ...m.planKat, [k]: e.target.value } })}
                        style={{ ...inpS, textAlign: "right" }}
                      />
                    </td>
                    <td style={{ padding: "6px 10px", textAlign: "right" }}>{fmt(rz)}</td>
                    <td style={{ padding: "6px 10px", textAlign: "right", color: dif >= 0 ? S.up : S.down }}>
                      {plan || rz ? fmt(dif) : ""}
                    </td>
                  </tr>
                );
              })}
              <tr>
                <td style={{ padding: "8px 10px", fontWeight: 700 }}>Suma</td>
                <td style={{ padding: "8px 10px", textAlign: "right", fontWeight: 700 }}>{fmt(wydatkiPlan)}</td>
                <td style={{ padding: "8px 10px", textAlign: "right", fontWeight: 700 }}>{fmt(wydatki)}</td>
                <td
                  style={{
                    padding: "8px 10px",
                    textAlign: "right",
                    fontWeight: 700,
                    color: wydatkiPlan - wydatki >= 0 ? S.up : S.down,
                  }}
                >
                  {fmt(wydatkiPlan - wydatki)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Sekcja>

      <Sekcja tytul="Wydatki — transakcje">
        <div
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") dodajWydatek();
          }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: 8,
            marginBottom: 10,
          }}
        >
          <label style={{ fontSize: 11, color: S.muted }}>
            Data
            <Input
              type="date"
              value={nowyWyd.data ?? ""}
              onChange={(e) => setNowyWyd((x) => ({ ...x, data: e.target.value }))}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Kategoria
            <Select
              value={nowyWyd.kategoria}
              onChange={(e) => setNowyWyd((x) => ({ ...x, kategoria: e.target.value }))}
            >
              {katList.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </Select>
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Opis
            <Input
              value={nowyWyd.opis ?? ""}
              onChange={(e) => setNowyWyd((x) => ({ ...x, opis: e.target.value }))}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Kwota
            <Input
              inputMode="decimal"
              value={String(nowyWyd.kwota ?? "")}
              onChange={(e) => setNowyWyd((x) => ({ ...x, kwota: e.target.value }))}
            />
          </label>
        </div>
        <Btn onClick={dodajWydatek}>Dodaj wydatek</Btn>
        {m.wydatki.length > 0 && (
          <div style={{ marginTop: 10 }}>
            {[...m.wydatki]
              .sort((a, b) => (b.data || "").localeCompare(a.data || ""))
              .map((w) => (
                <div
                  key={w.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "72px 1fr 86px 36px",
                    gap: 6,
                    alignItems: "center",
                    padding: "5px 0",
                    borderBottom: `1px solid ${S.line}`,
                    fontSize: 13,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  <span style={{ color: S.muted }}>{(w.data || "").slice(5)}</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {w.kategoria}
                    {w.opis ? <span style={{ color: S.muted }}> · {w.opis}</span> : ""}
                  </span>
                  <span style={{ textAlign: "right", fontWeight: 600 }}>{fmt(num(w.kwota), 2)}</span>
                  <UsunBtn
                    onClick={() => delRow("wydatki", w.id)}
                    label={`Usuń wydatek ${w.opis || w.kategoria || ""}`}
                  />
                </div>
              ))}
          </div>
        )}
      </Sekcja>

      <BudzetHistoria state={state} />
    </div>
  );
}

function BudzetHistoria({ state }: { state: Stan }) {
  const rows = Object.entries(state.budzet || {})
    .map(([mies, m]) => {
      const p = (m.przychody || []).reduce((s, r) => s + num(r.kwota), 0);
      const k =
        (m.oplaty || []).reduce((s, r) => s + (r.zaplacone ? num(r.kwota) : 0), 0) +
        (m.wydatki || []).reduce((s, r) => s + num(r.kwota), 0) +
        (m.kredyty || []).reduce(
          (s, r) => s + (num(r.splata) > 0 ? (jest(r.odsetki) ? Math.min(num(r.odsetki), num(r.splata)) : num(r.splata)) : 0),
          0,
        ) +
        (m.dlugi || []).reduce((s, r) => s + (r.splacony ? num(r.kwota) : 0), 0);
      return { mies, p, k, stopa: p > 0 ? ((p - k) / p) * 100 : 0 };
    })
    .filter((r) => r.p || r.k)
    .sort((a, b) => a.mies.localeCompare(b.mies));

  if (rows.length < 2) return null;
  const sr = rows.reduce((s, r) => s + r.stopa, 0) / rows.length;
  const srK = rows.reduce((s, r) => s + r.k, 0) / rows.length;

  return (
    <Sekcja tytul="Miesiąc po miesiącu">
      <div style={{ ...siatka(150), marginBottom: 12 }}>
        <Kafel label="Średnia stopa oszczędności" value={fmt(sr, 1) + "%"} tone={sr >= 0 ? "up" : "down"} />
        <Kafel label="Śr. miesięczne koszty" value={fmtZl(srK)} />
        <Kafel
          label="Liczba FI (koszty × 12)"
          value={`${fmt((srK * 12 * 25) / 1000)}–${fmt((srK * 12 * 33) / 1000)} tys. zł`}
          sub="mnożnik 25 (reguła 4%) do 33 (długi horyzont)"
        />
      </div>
      <div style={{ height: 240 }}>
        <ResponsiveContainer>
          <BarChart
            data={rows.map((r) => ({ m: r.mies.slice(2), Przychód: r.p, Koszty: r.k }))}
            margin={{ left: 8, right: 12, top: 8 }}
          >
            <CartesianGrid stroke={S.line} strokeDasharray="3 3" />
            <XAxis dataKey="m" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={(v) => fmt(Number(v) / 1000) + "k"} tick={{ fontSize: 11 }} width={40} />
            <Tooltip formatter={(v) => fmtZl(Number(v))} />
            <Legend />
            <Bar dataKey="Przychód" fill={S.up} radius={3} />
            <Bar dataKey="Koszty" fill={S.down} radius={3} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Sekcja>
  );
}
