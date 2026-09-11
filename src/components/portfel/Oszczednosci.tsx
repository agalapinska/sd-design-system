"use client";

import {
  KAPITALIZACJE,
  dzisiaj,
  fmt,
  fmtZl,
  jest,
  num,
  nowyId,
  odmiana,
  zaDni,
  type Kapitalizacja,
  type KontoOszczednosciowe,
  type Stan,
} from "@/lib/portfel/model";
import { BELKA, projekcjaKonta } from "@/lib/portfel/obliczenia";
import type { Aktualizacja } from "@/lib/portfel/storage";
import { Btn, Input, Kafel, MiniBtn, Ostrzezenie, S, Sekcja, Select, UsunBtn, inpS, siatka } from "./ui";

export function Oszczednosci({ state, update }: { state: Stan; update: Aktualizacja }) {
  const konta = state.konta || [];

  const dodaj = () =>
    update((s) => ({
      ...s,
      konta: [
        ...(s.konta || []),
        {
          id: nowyId(),
          nazwa: "",
          bank: "",
          saldo: "",
          oprocentowanie: "",
          kapitalizacja: "miesięczna" as Kapitalizacja,
          wplataMies: "",
          limitPromocji: "",
          promocjaDo: "",
        },
      ],
    }));

  const edytuj = <K extends keyof KontoOszczednosciowe>(
    id: KontoOszczednosciowe["id"],
    pole: K,
    wartosc: KontoOszczednosciowe[K],
  ) =>
    update((s) => ({
      ...s,
      konta: (s.konta || []).map((k) => (k.id === id ? { ...k, [pole]: wartosc } : k)),
    }));

  const usun = (k: KontoOszczednosciowe) => {
    if (window.confirm(`Usunąć konto „${k.nazwa || "bez nazwy"}”?`))
      update((s) => ({ ...s, konta: (s.konta || []).filter((x) => x.id !== k.id) }));
  };

  const projekcje = konta.map((k) => ({ k, p: projekcjaKonta(k) }));
  const saldoRazem = projekcje.reduce((s, x) => s + x.p.saldo, 0);
  const odsetkiNettoRok = projekcje.reduce((s, x) => s + x.p.odsetkiRokNetto, 0);
  const podatekRok = projekcje.reduce((s, x) => s + x.p.podatekRok, 0);
  const wplatyRok = projekcje.reduce((s, x) => s + x.p.wplaty12M, 0);
  const srednieOpr =
    saldoRazem > 0
      ? projekcje.reduce((s, x) => s + x.p.saldo * num(x.k.oprocentowanie), 0) / saldoRazem
      : 0;

  const zaMiesiac = zaDni(30);
  const konczaceSie = konta.filter(
    (k) => k.promocjaDo && k.promocjaDo >= dzisiaj() && k.promocjaDo <= zaMiesiac,
  );
  const poPromocji = konta.filter((k) => k.promocjaDo && k.promocjaDo < dzisiaj());

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={siatka(150)}>
        <Kafel
          label="Oszczędności razem"
          value={fmtZl(saldoRazem)}
          sub={`${konta.length} ${odmiana(konta.length, "konto", "konta", "kont")}`}
        />
        <Kafel label="Średnie oprocentowanie" value={fmt(srednieOpr, 2) + "%"} sub="ważone saldem" />
        <Kafel
          label="Odsetki netto / 12 mies."
          value={fmtZl(odsetkiNettoRok)}
          tone={odsetkiNettoRok > 0 ? "up" : undefined}
          sub={`po podatku Belki ${fmt(BELKA * 100, 0)}%`}
        />
        <Kafel label="Podatek Belki / 12 mies." value={fmtZl(podatekRok)} tone={podatekRok > 0 ? "down" : undefined} />
        <Kafel
          label="Saldo za 12 mies."
          value={fmtZl(projekcje.reduce((s, x) => s + x.p.saldoZa12M, 0))}
          sub={wplatyRok > 0 ? `w tym wpłaty ${fmt(wplatyRok)} zł` : "bez nowych wpłat"}
        />
      </div>

      {poPromocji.length > 0 && (
        <Ostrzezenie ton="alarm" tytul="Promocja już się skończyła">
          {poPromocji.map((k) => k.nazwa || "konto bez nazwy").join(", ")} — sprawdź aktualną stawkę
          w banku i popraw oprocentowanie, bo prognoza liczy się ze starej.
        </Ostrzezenie>
      )}
      {konczaceSie.length > 0 && (
        <Ostrzezenie ton="uwaga" tytul="Promocja kończy się w ciągu 30 dni">
          {konczaceSie.map((k) => `${k.nazwa || "konto"} (${k.promocjaDo})`).join(", ")} — po tej
          dacie oprocentowanie zwykle spada do podstawowego.
        </Ostrzezenie>
      )}

      <Sekcja
        tytul="Konta oszczędnościowe i lokaty"
        opis="Prognoza zakłada stałą stawkę przez 12 miesięcy: odsetki naliczają się miesięcznie, a w terminie kapitalizacji bank dopisuje je do salda i pobiera 19% podatku Belki. Limit promocji to kwota, powyżej której obowiązuje niższa stawka — zostaw puste, jeśli go nie ma."
        prawa={<MiniBtn onClick={dodaj}>+ Dodaj konto</MiniBtn>}
      >
        {konta.length === 0 && (
          <div style={{ fontSize: 13, color: S.muted }}>
            Brak kont. Dodaj pierwsze — saldo wejdzie do majątku netto na dashboardzie.
          </div>
        )}

        <div style={{ display: "grid", gap: 12 }}>
          {projekcje.map(({ k, p }) => (
            <div
              key={k.id}
              style={{ border: `1px solid ${S.line}`, borderRadius: 10, padding: 12, display: "grid", gap: 8 }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 36px", gap: 6 }}>
                <Input
                  aria-label="Nazwa konta"
                  placeholder="np. Konto na poduszkę"
                  value={k.nazwa ?? ""}
                  onChange={(e) => edytuj(k.id, "nazwa", e.target.value)}
                  style={inpS}
                />
                <Input
                  aria-label="Bank"
                  placeholder="bank"
                  value={k.bank ?? ""}
                  onChange={(e) => edytuj(k.id, "bank", e.target.value)}
                  style={inpS}
                />
                <UsunBtn onClick={() => usun(k)} label={`Usuń konto ${k.nazwa || ""}`} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 6 }}>
                <label style={{ fontSize: 11, color: S.muted }}>
                  Saldo
                  <Input
                    inputMode="decimal"
                    value={String(k.saldo ?? "")}
                    onChange={(e) => edytuj(k.id, "saldo", e.target.value)}
                    style={{ ...inpS, textAlign: "right" }}
                  />
                </label>
                <label style={{ fontSize: 11, color: S.muted }}>
                  Oprocentowanie %
                  <Input
                    inputMode="decimal"
                    value={String(k.oprocentowanie ?? "")}
                    onChange={(e) => edytuj(k.id, "oprocentowanie", e.target.value)}
                    style={{ ...inpS, textAlign: "right" }}
                  />
                </label>
                <label style={{ fontSize: 11, color: S.muted }}>
                  Kapitalizacja
                  <Select
                    value={k.kapitalizacja || "miesięczna"}
                    onChange={(e) => edytuj(k.id, "kapitalizacja", e.target.value as Kapitalizacja)}
                    style={inpS}
                  >
                    {KAPITALIZACJE.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                </label>
                <label style={{ fontSize: 11, color: S.muted }}>
                  Wpłata co miesiąc
                  <Input
                    inputMode="decimal"
                    value={String(k.wplataMies ?? "")}
                    onChange={(e) => edytuj(k.id, "wplataMies", e.target.value)}
                    style={{ ...inpS, textAlign: "right" }}
                  />
                </label>
                <label style={{ fontSize: 11, color: S.muted }}>
                  Limit promocji
                  <Input
                    inputMode="decimal"
                    value={String(k.limitPromocji ?? "")}
                    onChange={(e) => edytuj(k.id, "limitPromocji", e.target.value)}
                    style={{ ...inpS, textAlign: "right" }}
                  />
                </label>
                <label style={{ fontSize: 11, color: S.muted }}>
                  Promocja do
                  <Input
                    type="date"
                    value={k.promocjaDo ?? ""}
                    onChange={(e) => edytuj(k.id, "promocjaDo", e.target.value)}
                    style={inpS}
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
                <span>
                  odsetki netto: <b style={{ color: S.up }}>{fmt(p.odsetkiMiesNetto, 2)} zł/mies.</b>
                </span>
                <span>rocznie netto: {fmt(p.odsetkiRokNetto, 2)} zł</span>
                <span>podatek Belki: {fmt(p.podatekRok, 2)} zł</span>
                <span>saldo za 12 mies.: {fmt(p.saldoZa12M)} zł</span>
                {jest(k.limitPromocji) && num(k.limitPromocji) < p.saldo && (
                  <span style={{ color: S.down }}>
                    powyżej limitu promocji leży {fmt(p.saldo - num(k.limitPromocji))} zł
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {konta.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <Btn kind="ghost" onClick={dodaj}>
              + Dodaj kolejne konto
            </Btn>
          </div>
        )}
      </Sekcja>

      <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.55 }}>
        Odsetki z kont i lokat rozlicza bank — nie wchodzą do PIT-38 ani do skali podatkowej, więc
        nie zbliżają Cię do drugiego progu. Jeśli chcesz je mieć w portfelu jako klasę „Gotówka”,
        wpisz je dodatkowo jako transakcje; tutaj liczą się do majątku netto.
      </div>
    </div>
  );
}
