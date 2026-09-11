"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import {
  PUSTY_PIT,
  fmt,
  fmtZl,
  num,
  type PitOsoba,
  type PitRok,
  type Stan,
} from "@/lib/portfel/model";
import {
  LIMIT_IKZE,
  LIMIT_IKZE_B2B,
  LIMIT_ULGI_MLODZI,
  PROG_2,
  ulgaNaDzieci,
  symulacjaPit,
} from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Input, Kafel, Ostrzezenie, S, Sekcja, Select, inpS, siatka } from "./ui";
import { PasekProgu } from "./PasekProgu";

const lata = () => {
  const r = new Date().getFullYear();
  return [r + 1, r, r - 1, r - 2].map(String);
};

export function Pit({
  state,
  update,
  rok,
  setRok,
}: {
  state: Stan;
  update: Aktualizacja;
  rok: string;
  setRok: (r: string) => void;
}) {
  const dane: PitRok = state.pit?.[rok] || PUSTY_PIT();

  const setRokPit = (zmiana: Partial<PitRok>) =>
    update((s) => ({
      ...s,
      pit: { ...(s.pit || {}), [rok]: { ...(s.pit?.[rok] || PUSTY_PIT()), ...zmiana } },
    }));

  const setOsoba = (i: 0 | 1, pole: keyof PitOsoba, wartosc: string | boolean) => {
    const osoby = [...dane.osoby] as [PitOsoba, PitOsoba];
    osoby[i] = { ...osoby[i], [pole]: wartosc };
    setRokPit({ osoby });
  };

  const sym = symulacjaPit(dane);
  const wspolnie = !!dane.wspolnie;

  const porownanie = [
    { nazwa: "Osobno", podatek: Math.round(sym.podatekOsobno) },
    { nazwa: "Wspólnie", podatek: Math.round(sym.podatekWspolnie) },
  ];

  const pola: { pole: keyof PitOsoba; label: string; podpowiedz?: string }[] = [
    { pole: "przychodEtat", label: "Przychód z etatu (brutto)" },
    { pole: "kupMies", label: "Koszty uzyskania / mies.", podpowiedz: "250 zł, dojazdy 300 zł" },
    { pole: "skladkiSpoleczne", label: "Składki społeczne ZUS", podpowiedz: "z PIT-11, poz. składki" },
    { pole: "przychodInne", label: "Inne przychody (zlecenie, dzieło)" },
    { pole: "kupInneProc", label: "Koszty do innych %", podpowiedz: "20% zlecenie, 50% prawa autorskie" },
    { pole: "ikze", label: "Wpłata na IKZE" },
    { pole: "odliczeniaOdDochodu", label: "Inne odliczenia od dochodu", podpowiedz: "darowizny, ulga rehabilitacyjna, internet" },
    { pole: "zaliczki", label: "Zaliczki pobrane przez płatnika" },
  ];

  const kolumna = (i: 0 | 1) => {
    const o = dane.osoby[i];
    const w = sym.osoby[i];
    const prog = sym.progi[i];
    return (
      <Sekcja
        key={i}
        tytul={i === 0 ? "Ty" : "Małżonek / małżonka"}
        opis={
          i === 1 && !wspolnie
            ? "Wypełnij, żeby zobaczyć, ile dałoby wspólne rozliczenie — dopóki nie zaznaczysz opcji wyżej, wynik liczy się osobno."
            : undefined
        }
      >
        <div style={{ display: "grid", gap: 8 }}>
          <label style={{ fontSize: 11, color: S.muted }}>
            Imię (opcjonalnie)
            <Input
              value={o.imie ?? ""}
              onChange={(e) => setOsoba(i, "imie", e.target.value)}
              style={inpS}
            />
          </label>

          {pola.map(({ pole, label, podpowiedz }) => (
            <label key={String(pole)} style={{ fontSize: 11, color: S.muted }}>
              {label}
              {podpowiedz && <span style={{ opacity: 0.75 }}> · {podpowiedz}</span>}
              <Input
                inputMode="decimal"
                value={String((o[pole] as string | number | undefined) ?? "")}
                onChange={(e) => setOsoba(i, pole, e.target.value)}
                style={{ ...inpS, textAlign: "right" }}
              />
            </label>
          ))}

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              padding: "6px 0",
            }}
          >
            <input
              type="checkbox"
              checked={!!o.ulgaMlodych}
              onChange={(e) => setOsoba(i, "ulgaMlodych", e.target.checked)}
              style={{ accentColor: S.up, width: 16, height: 16 }}
            />
            Ulga dla młodych (do 26 lat, limit {fmt(LIMIT_ULGI_MLODZI)} zł przychodu)
          </label>
        </div>

        <div
          style={{
            marginTop: 10,
            paddingTop: 10,
            borderTop: `1px solid ${S.line}`,
            fontSize: 12,
            color: S.muted,
            display: "grid",
            gap: 3,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span>
            dochód: <b style={{ color: S.ink }}>{fmt(w.dochod)} zł</b>
            {w.zwolnioneMlodzi > 0 && ` · zwolnione ulgą: ${fmt(w.zwolnioneMlodzi)} zł`}
          </span>
          <span>
            podstawa opodatkowania: <b style={{ color: S.ink }}>{fmt(w.podstawa)} zł</b>
          </span>
          <span>
            podatek rozliczany osobno: <b style={{ color: S.ink }}>{fmt(w.podatekSam)} zł</b>
          </span>
          <span
            style={{
              color:
                prog.status === "przekroczony" ? S.down : prog.status === "blisko" ? S.accent : S.up,
              fontWeight: 600,
            }}
          >
            {prog.status === "przekroczony"
              ? `II próg przekroczony o ${fmt(prog.nadwyzka)} zł (+${fmt(prog.dodatkowyPodatek)} zł podatku)`
              : prog.status === "blisko"
                ? `do II progu zostało ${fmt(prog.doProgu)} zł`
                : `do II progu daleko: ${fmt(prog.doProgu)} zł zapasu`}
          </span>
        </div>
      </Sekcja>
    );
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
        <label style={{ fontSize: 11, color: S.muted }}>
          Rok podatkowy
          <Select value={rok} onChange={(e) => setRok(e.target.value)} style={{ width: 140 }}>
            {lata().map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Select>
        </label>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 14,
            fontWeight: 600,
            minHeight: 44,
          }}
        >
          <input
            type="checkbox"
            checked={wspolnie}
            onChange={(e) => setRokPit({ wspolnie: e.target.checked })}
            style={{ accentColor: S.up, width: 18, height: 18 }}
          />
          Rozliczenie wspólne z małżonkiem
        </label>
      </div>

      <PasekProgu state={state} rok={rok} naPit />

      <div style={siatka(150)}>
        <Kafel
          label={wspolnie ? "Podatek wspólnie" : "Podatek osobno"}
          value={fmtZl(sym.podatekPrzedUlgami)}
          sub="przed ulgami odliczanymi od podatku"
        />
        <Kafel label="Ulgi od podatku" value={fmtZl(sym.ulgi)} sub="w tym prorodzinna" />
        <Kafel label="Podatek należny" value={fmtZl(sym.podatekPoUlgach)} />
        <Kafel label="Zaliczki pobrane" value={fmtZl(sym.zaliczki)} />
        <Kafel
          label={sym.doZaplaty > 0 ? "Dopłata do US" : "Zwrot z US"}
          value={fmtZl(sym.doZaplaty > 0 ? sym.doZaplaty : sym.zwrot)}
          tone={sym.doZaplaty > 0 ? "down" : "up"}
          sub={sym.danina > 0 ? `w tym danina solidarnościowa ${fmt(sym.danina)} zł` : undefined}
        />
        <Kafel
          label="Efektywna stawka"
          value={fmt(sym.efektywna, 1) + "%"}
          sub="podatek / przychód razem"
        />
      </div>

      {sym.korzyscWspolnie > 0 && (
        <Ostrzezenie ton={wspolnie ? "info" : "uwaga"} tytul={
          wspolnie
            ? `Wspólne rozliczenie oszczędza ${fmtZl(sym.korzyscWspolnie)}`
            : `Wspólne rozliczenie dałoby ${fmtZl(sym.korzyscWspolnie)} mniej podatku`
        }>
          Przy wspólnym rozliczeniu podatek liczy się od połowy łącznej podstawy i mnoży przez dwa,
          więc część dochodu wraca z 32% do 12%. Warunki: małżeństwo i wspólność majątkowa przez cały
          rok (albo zawarte w trakcie roku, jeśli trwało do jego końca), oboje rozliczani według
          skali — podatek liniowy, ryczałt lub karta podatkowa to wykluczają.
        </Ostrzezenie>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
        {kolumna(0)}
        {kolumna(1)}
      </div>

      <Sekcja tytul="Wspólne dla obojga">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8 }}>
          <label style={{ fontSize: 11, color: S.muted }}>
            Liczba dzieci (ulga prorodzinna)
            <Input
              inputMode="numeric"
              value={String(dane.dzieci ?? "")}
              onChange={(e) => setRokPit({ dzieci: e.target.value })}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Inne ulgi odliczane od podatku
            <Input
              inputMode="decimal"
              value={String(dane.ulgiOdPodatku ?? "")}
              onChange={(e) => setRokPit({ ulgiOdPodatku: e.target.value })}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
        </div>
        <div style={{ fontSize: 12, color: S.muted, marginTop: 8, lineHeight: 1.55 }}>
          Ulga prorodzinna dla {num(dane.dzieci) || 0} dzieci to {fmt(ulgaNaDzieci(num(dane.dzieci)), 2)} zł.
          Przy jednym dziecku obowiązuje limit dochodu: 112 000 zł łącznie dla małżeństwa, 56 000 zł
          dla osoby samotnej — symulacja go nie sprawdza, więc zweryfikuj to sama.
        </div>
      </Sekcja>

      <Sekcja tytul="Osobno czy wspólnie — porównanie">
        <div style={{ height: 200 }}>
          <ResponsiveContainer>
            <BarChart data={porownanie} margin={{ left: 8, right: 12, top: 8 }}>
              <XAxis dataKey="nazwa" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => fmt(Number(v) / 1000) + "k"} tick={{ fontSize: 11 }} width={44} />
              <Tooltip formatter={(v) => fmtZl(Number(v))} />
              <Bar dataKey="podatek" name="Podatek" radius={4}>
                {porownanie.map((d) => {
                  const tanszyWariant =
                    sym.podatekWspolnie <= sym.podatekOsobno ? "Wspólnie" : "Osobno";
                  return <Cell key={d.nazwa} fill={d.nazwa === tanszyWariant ? S.up : S.muted} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            fontSize: 13,
            fontVariantNumeric: "tabular-nums",
            display: "grid",
            gap: 4,
            marginTop: 8,
          }}
        >
          <div>
            Podstawa łączna: <b>{fmt(sym.podstawaWspolna)} zł</b> · po podziale na dwoje:{" "}
            <b>{fmt(sym.podstawaWspolna / 2)} zł</b> (próg: {fmt(PROG_2)} zł)
          </div>
          <div>
            Podatek osobno: <b>{fmt(sym.podatekOsobno)} zł</b> · wspólnie:{" "}
            <b>{fmt(sym.podatekWspolnie)} zł</b> · różnica:{" "}
            <b style={{ color: sym.korzyscWspolnie > 0 ? S.up : S.muted }}>
              {fmt(sym.korzyscWspolnie)} zł
            </b>
          </div>
        </div>
      </Sekcja>

      <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.6 }}>
        Skala podatkowa 2025/2026: 12% do 120 000 zł podstawy minus kwota zmniejszająca 3 600 zł
        (kwota wolna 30 000 zł), 32% od nadwyżki, plus 4% daniny solidarnościowej od dochodu powyżej
        1 000 000 zł. Podstawę obniżysz jeszcze przed końcem roku wpłatą na IKZE — limit{" "}
        {fmt(LIMIT_IKZE, 2)} zł, a przy działalności gospodarczej {fmt(LIMIT_IKZE_B2B, 2)} zł.
        Symulacja nie liczy składki zdrowotnej (na skali nie odlicza się jej od podatku), ulgi
        rehabilitacyjnej ani przychodów opodatkowanych osobno: giełda rozlicza się w PIT-38 i nie
        wpływa na ten próg. To narzędzie pomocnicze, nie porada podatkowa.
      </div>
    </div>
  );
}
