"use client";

import {
  CYKLE,
  CYKL_NA_ROK,
  KATEGORIE,
  TYPY_ZOBOWIAZAN,
  fmt,
  fmtZl,
  num,
  nowyId,
  type Cykl,
  type OplataStala,
  type Stan,
  type TypZobowiazania,
  type Zobowiazanie,
} from "@/lib/portfel/model";
import { harmonogram, miesieczneZobowiazania } from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Input, Kafel, MiniBtn, Ostrzezenie, S, Sekcja, Select, UsunBtn, inpS, siatka } from "./ui";

export function Zobowiazania({ state, update }: { state: Stan; update: Aktualizacja }) {
  const lista = state.zobowiazania || [];
  const oplaty = state.oplatyStale || [];
  const zob = miesieczneZobowiazania(state);

  const dodajZob = (rodzaj: Zobowiazanie["rodzaj"]) =>
    update((s) => ({
      ...s,
      zobowiazania: [
        ...(s.zobowiazania || []),
        {
          id: nowyId(),
          rodzaj,
          typ: (rodzaj === "kredyt" ? "Kredyt gotówkowy" : "Rata 0%") as TypZobowiazania,
          nazwa: "",
          wierzyciel: "",
          kapital: "",
          oprocentowanie: rodzaj === "kredyt" ? "" : "0",
          rata: "",
          dzien: "",
          ratPozostalo: "",
          nadplata: "",
        },
      ],
    }));

  const edytuj = <K extends keyof Zobowiazanie>(
    id: Zobowiazanie["id"],
    pole: K,
    wartosc: Zobowiazanie[K],
  ) =>
    update((s) => ({
      ...s,
      zobowiazania: (s.zobowiazania || []).map((z) => (z.id === id ? { ...z, [pole]: wartosc } : z)),
    }));

  const usunZob = (z: Zobowiazanie) => {
    if (window.confirm(`Usunąć zobowiązanie „${z.nazwa || "bez nazwy"}”?`))
      update((s) => ({ ...s, zobowiazania: (s.zobowiazania || []).filter((x) => x.id !== z.id) }));
  };

  const dodajOplate = () =>
    update((s) => ({
      ...s,
      oplatyStale: [
        ...(s.oplatyStale || []),
        { id: nowyId(), nazwa: "", kwota: "", dzien: "", cykl: "miesięcznie" as Cykl, kategoria: "Mieszkanie" },
      ],
    }));

  const edytujOplate = <K extends keyof OplataStala>(
    id: OplataStala["id"],
    pole: K,
    wartosc: OplataStala[K],
  ) =>
    update((s) => ({
      ...s,
      oplatyStale: (s.oplatyStale || []).map((o) => (o.id === id ? { ...o, [pole]: wartosc } : o)),
    }));

  const usunOplate = (o: OplataStala) =>
    update((s) => ({ ...s, oplatyStale: (s.oplatyStale || []).filter((x) => x.id !== o.id) }));

  const bezPokrycia = lista.filter((z) => harmonogram(z).rataZaNiska);
  const oplatyRocznie = oplaty.reduce(
    (s, o) => s + num(o.kwota) * CYKL_NA_ROK[(o.cykl || "miesięcznie") as Cykl],
    0,
  );

  const wiersz = (z: Zobowiazanie) => {
    const h = harmonogram(z);
    return (
      <div
        key={z.id}
        style={{ border: `1px solid ${S.line}`, borderRadius: 10, padding: 12, display: "grid", gap: 8 }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 36px", gap: 6 }}>
          <Input
            aria-label="Nazwa zobowiązania"
            placeholder={z.rodzaj === "kredyt" ? "np. hipoteka" : "np. pralka na raty"}
            value={z.nazwa ?? ""}
            onChange={(e) => edytuj(z.id, "nazwa", e.target.value)}
            style={inpS}
          />
          <Select
            aria-label="Typ"
            value={z.typ || TYPY_ZOBOWIAZAN[0]}
            onChange={(e) => edytuj(z.id, "typ", e.target.value as TypZobowiazania)}
            style={inpS}
          >
            {TYPY_ZOBOWIAZAN.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
          <UsunBtn onClick={() => usunZob(z)} label={`Usuń ${z.nazwa || "zobowiązanie"}`} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(108px, 1fr))", gap: 6 }}>
          <label style={{ fontSize: 11, color: S.muted }}>
            Pozostały kapitał
            <Input
              inputMode="decimal"
              value={String(z.kapital ?? "")}
              onChange={(e) => edytuj(z.id, "kapital", e.target.value)}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Oprocentowanie %
            <Input
              inputMode="decimal"
              value={String(z.oprocentowanie ?? "")}
              onChange={(e) => edytuj(z.id, "oprocentowanie", e.target.value)}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Rata
            <Input
              inputMode="decimal"
              value={String(z.rata ?? "")}
              onChange={(e) => edytuj(z.id, "rata", e.target.value)}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Nadpłata
            <Input
              inputMode="decimal"
              value={String(z.nadplata ?? "")}
              onChange={(e) => edytuj(z.id, "nadplata", e.target.value)}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Dzień
            <Input
              inputMode="numeric"
              value={String(z.dzien ?? "")}
              onChange={(e) => edytuj(z.id, "dzien", e.target.value)}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
          <label style={{ fontSize: 11, color: S.muted }}>
            Rat zostało
            <Input
              inputMode="numeric"
              placeholder="auto"
              value={String(z.ratPozostalo ?? "")}
              onChange={(e) => edytuj(z.id, "ratPozostalo", e.target.value)}
              style={{ ...inpS, textAlign: "right" }}
            />
          </label>
        </div>

        <div
          style={{
            fontSize: 12,
            color: S.muted,
            display: "flex",
            flexWrap: "wrap",
            gap: "2px 14px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {h.rataZaNiska ? (
            <span style={{ color: S.down }}>
              Rata nie pokrywa odsetek ({fmt(h.odsetkiMies, 2)} zł/mies.) — dług rośnie.
            </span>
          ) : (
            <>
              <span>
                w racie: odsetki <b style={{ color: S.down }}>{fmt(h.odsetkiMies, 2)} zł</b> · kapitał{" "}
                <b style={{ color: S.up }}>{fmt(h.kapitalMies, 2)} zł</b>
              </span>
              <span>rat zostało: {isFinite(h.ratPozostalo) ? fmt(h.ratPozostalo) : "—"}</span>
              <span>koniec: {h.koniec}</span>
              <span>odsetki do końca: {fmt(h.odsetkiRazem)} zł</span>
              {num(z.nadplata) > 0 && <span style={{ color: S.up }}>z uwzględnieniem nadpłaty</span>}
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={siatka(150)}>
        <Kafel label="Dług razem" value={fmtZl(zob.dlugRazem)} tone={zob.dlugRazem > 0 ? "down" : undefined} />
        <Kafel label="Raty miesięcznie" value={fmtZl(zob.ratyRazem)} />
        <Kafel
          label="W tym odsetki"
          value={fmtZl(zob.odsetkiRazem)}
          tone={zob.odsetkiRazem > 0 ? "down" : undefined}
          sub="realny koszt długu"
        />
        <Kafel
          label="W tym kapitał"
          value={fmtZl(zob.kapitalRazem)}
          tone={zob.kapitalRazem > 0 ? "up" : undefined}
          sub="wraca do majątku netto"
        />
        <Kafel label="Opłaty stałe" value={fmtZl(zob.oplaty)} sub={`rocznie ${fmt(oplatyRocznie)} zł`} />
        <Kafel label="Razem co miesiąc" value={fmtZl(zob.razem)} sub="raty + opłaty stałe" />
      </div>

      {bezPokrycia.length > 0 && (
        <Ostrzezenie ton="alarm" tytul="Rata nie pokrywa odsetek">
          {bezPokrycia.map((z) => z.nazwa || "zobowiązanie bez nazwy").join(", ")} — przy tej racie
          saldo długu rośnie zamiast maleć. Sprawdź wpisane oprocentowanie i wysokość raty.
        </Ostrzezenie>
      )}

      <Sekcja
        tytul="Kredyty"
        opis="Harmonogram liczy się metodą rat malejącego kapitału: odsetki od bieżącego salda, reszta raty spłaca kapitał. „Rat zostało” zostaw puste, żeby policzyć automatycznie. Nadpłata skraca kredyt i zmniejsza sumę odsetek."
        prawa={<MiniBtn onClick={() => dodajZob("kredyt")}>+ Dodaj kredyt</MiniBtn>}
      >
        {lista.filter((z) => z.rodzaj === "kredyt").length === 0 ? (
          <div style={{ fontSize: 13, color: S.muted }}>
            Brak kredytów. Hipoteka, gotówkowy, samochodowy — wpisz pozostały kapitał i ratę.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {lista.filter((z) => z.rodzaj === "kredyt").map(wiersz)}
          </div>
        )}
      </Sekcja>

      <Sekcja
        tytul="Raty, leasingi, karty"
        opis="Zakupy na raty 0% wpisz z oprocentowaniem 0 — wtedy liczy się tylko liczba rat do końca. Przy racie 0% cała rata spłaca kapitał, więc nie obciąża wyniku, tylko przepływ gotówki."
        prawa={<MiniBtn onClick={() => dodajZob("rata")}>+ Dodaj ratę</MiniBtn>}
      >
        {lista.filter((z) => z.rodzaj === "rata").length === 0 ? (
          <div style={{ fontSize: 13, color: S.muted }}>
            Brak rat. Telefon, sprzęt, leasing, limit na karcie — wszystko, co spłacasz w ratach.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {lista.filter((z) => z.rodzaj === "rata").map(wiersz)}
          </div>
        )}
      </Sekcja>

      <Sekcja
        tytul="Opłaty stałe"
        opis="Abonamenty i rachunki, które wracają co miesiąc albo rzadziej. Kafelek u góry pokazuje je uśrednione na miesiąc; w zakładce Budżet wczytasz je jednym kliknięciem do wybranego miesiąca."
        prawa={<MiniBtn onClick={dodajOplate}>+ Dodaj opłatę</MiniBtn>}
      >
        {oplaty.length === 0 ? (
          <div style={{ fontSize: 13, color: S.muted }}>
            Brak opłat stałych. Czynsz, prąd, internet, ubezpieczenie, subskrypcje.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 6 }}>
            {oplaty.map((o) => (
              <div
                key={o.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(120px, 1.4fr) minmax(110px, 1fr) minmax(110px, 1fr) 80px 56px 36px",
                  gap: 6,
                  alignItems: "center",
                }}
              >
                <Input
                  aria-label="Nazwa opłaty"
                  placeholder="np. Internet"
                  value={o.nazwa ?? ""}
                  onChange={(e) => edytujOplate(o.id, "nazwa", e.target.value)}
                  style={inpS}
                />
                <Select
                  aria-label="Kategoria"
                  value={o.kategoria || "Mieszkanie"}
                  onChange={(e) => edytujOplate(o.id, "kategoria", e.target.value)}
                  style={inpS}
                >
                  {KATEGORIE.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </Select>
                <Select
                  aria-label="Cykl"
                  value={o.cykl || "miesięcznie"}
                  onChange={(e) => edytujOplate(o.id, "cykl", e.target.value as Cykl)}
                  style={inpS}
                >
                  {CYKLE.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
                <Input
                  aria-label="Kwota"
                  inputMode="decimal"
                  placeholder="kwota"
                  value={String(o.kwota ?? "")}
                  onChange={(e) => edytujOplate(o.id, "kwota", e.target.value)}
                  style={{ ...inpS, textAlign: "right" }}
                />
                <Input
                  aria-label="Dzień"
                  inputMode="numeric"
                  placeholder="dz."
                  value={String(o.dzien ?? "")}
                  onChange={(e) => edytujOplate(o.id, "dzien", e.target.value)}
                  style={{ ...inpS, textAlign: "right" }}
                />
                <UsunBtn onClick={() => usunOplate(o)} label={`Usuń opłatę ${o.nazwa || ""}`} />
              </div>
            ))}
            <div style={{ fontSize: 12, color: S.muted, textAlign: "right" }}>
              uśrednione: {fmt(zob.oplaty)} zł/mies. · rocznie {fmt(oplatyRocznie)} zł
            </div>
          </div>
        )}
      </Sekcja>
    </div>
  );
}
