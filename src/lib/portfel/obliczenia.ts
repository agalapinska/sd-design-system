/**
 * Wszystkie obliczenia trackera: portfel, podatek giełdowy (PIT-38),
 * konta oszczędnościowe, kredyty i raty, opłaty stałe oraz roczny PIT
 * według skali podatkowej (z opcją wspólnego rozliczenia małżonków).
 *
 * Stawki i limity odpowiadają stanowi prawnemu na rok 2025/2026.
 */

import {
  CYKL_NA_ROK,
  KLASY,
  OKRESY_KAPITALIZACJI,
  type Cykl,
  type Kapitalizacja,
  type KontoOszczednosciowe,
  type OplataStala,
  type PitOsoba,
  type PitRok,
  type Stan,
  type Transakcja,
  type Zobowiazanie,
  jest,
  jestIKE,
  num,
} from "./model";

/* ----------------------------- portfel ---------------------------------- */

export type Pozycja = {
  ticker: string;
  qty: number;
  koszt: number;
  nazwa?: string;
  klasa?: string;
  waluta?: string;
  konto?: string;
  ostCena: number;
  ostKurs: number;
  cena: number;
  kurs: number;
  wartosc: number;
  avgPLN: number;
  zysk: number;
  zyskPct: number;
};

export type Alokacja = {
  klasa: string;
  wartosc: number;
  udzial: number;
  cel: number;
  odCelu: number;
};

export type Obliczenia = ReturnType<typeof policz>;

export function policz(state: Stan) {
  const txs = [...state.transactions].sort((a, b) => (a.data || "").localeCompare(b.data || ""));
  let gotowka = 0;
  let wplatyNetto = 0;
  let dywidendy = 0;
  let koszty = 0;
  let zrealizowany = 0;

  type Wpis = Omit<Pozycja, "ticker" | "cena" | "kurs" | "wartosc" | "avgPLN" | "zysk" | "zyskPct">;
  const poz: Record<string, Wpis> = {};

  for (const t of txs) {
    const l = num(t.liczba);
    const c = num(t.cena);
    const p = num(t.prowizja);
    const k = num(t.kurs) || 1;
    const brutto = l * c * k;
    const ticker = t.ticker || "";
    koszty += p;

    if (t.rodzaj === "Wpłata") {
      const w = brutto || c * k;
      gotowka += w;
      wplatyNetto += w;
    } else if (t.rodzaj === "Wypłata") {
      const w = brutto || c * k;
      gotowka -= w;
      wplatyNetto -= w;
    } else if (t.rodzaj === "Dywidenda" || t.rodzaj === "Odsetki") {
      const d = brutto || c * k;
      gotowka += d - p;
      dywidendy += d;
    } else if (t.rodzaj === "Koszt") {
      const x = brutto || c * k;
      gotowka -= x;
      koszty += x;
    } else if (t.rodzaj === "Zakup") {
      gotowka -= brutto + p;
      const pz: Wpis = poz[ticker] || {
        qty: 0,
        koszt: 0,
        nazwa: t.nazwa,
        klasa: t.klasa,
        waluta: t.waluta,
        konto: t.konto,
        ostCena: c,
        ostKurs: k,
      };
      pz.qty += l;
      pz.koszt += brutto + p;
      pz.ostCena = c;
      pz.ostKurs = k;
      pz.nazwa = t.nazwa || pz.nazwa;
      pz.klasa = t.klasa || pz.klasa;
      poz[ticker] = pz;
    } else if (t.rodzaj === "Sprzedaż") {
      gotowka += brutto - p;
      const pz = poz[ticker];
      if (pz && pz.qty > 0) {
        const avg = pz.koszt / pz.qty;
        const sprzedane = Math.min(l, pz.qty);
        zrealizowany += sprzedane * (c * k) - p - sprzedane * avg;
        pz.qty -= sprzedane;
        pz.koszt -= sprzedane * avg;
        pz.ostCena = c;
        pz.ostKurs = k;
      } else {
        zrealizowany += brutto - p;
      }
    }
  }

  const pozycje: Pozycja[] = Object.entries(poz)
    .filter(([, p]) => p.qty > 0.000001)
    .map(([ticker, p]) => {
      const q = state.quotes[ticker] || {};
      const cena = jest(q.cena) ? num(q.cena) : p.ostCena;
      const kurs = jest(q.kurs) ? num(q.kurs) : p.ostKurs;
      const wartosc = p.qty * cena * kurs;
      const avg = p.koszt / p.qty;
      return {
        ticker,
        ...p,
        cena,
        kurs,
        wartosc,
        avgPLN: avg,
        zysk: wartosc - p.koszt,
        zyskPct: p.koszt > 0 ? ((wartosc - p.koszt) / p.koszt) * 100 : 0,
      };
    })
    .sort((a, b) => b.wartosc - a.wartosc);

  const otwarte = pozycje.reduce((s, p) => s + p.wartosc, 0);
  const wartosc = otwarte + gotowka;
  const niezrealizowany = pozycje.reduce((s, p) => s + p.zysk, 0);

  const alokacja: Alokacja[] = KLASY.map((k) => {
    const w =
      k === "Gotówka"
        ? gotowka
        : pozycje.filter((p) => p.klasa === k).reduce((s, p) => s + p.wartosc, 0);
    const cel = num(state.targets[k]);
    return {
      klasa: k,
      wartosc: w,
      udzial: wartosc > 0 ? (w / wartosc) * 100 : 0,
      cel,
      odCelu: (cel / 100) * wartosc - w,
    };
  });

  const waluty: Record<string, number> = {};
  for (const p of pozycje) waluty[p.waluta || "PLN"] = (waluty[p.waluta || "PLN"] || 0) + p.wartosc;
  if (gotowka !== 0) waluty["PLN"] = (waluty["PLN"] || 0) + gotowka;

  return {
    gotowka,
    wplatyNetto,
    dywidendy,
    koszty,
    zrealizowany,
    niezrealizowany,
    otwarte,
    wartosc,
    pozycje,
    alokacja,
    waluty,
  };
}

/* --------------------------- podatek giełdowy --------------------------- */

export const BELKA = 0.19;

export type RokPodatkowy = {
  rok: string;
  przychod: number;
  koszty: number;
  dywBrutto: number;
  dywWht: number;
  dywPL: number;
  ikeZwolnione: number;
  dochod: number;
  podGielda: number;
  podDywNalezny: number;
  podDywDoDoplaty: number;
  razem: number;
};

/** PIT-38: FIFO, tylko konta opodatkowane (bez IKE/IKZE). */
export function policzPodatek(state: Stan): RokPodatkowy[] {
  const txs = [...state.transactions].sort((a, b) => (a.data || "").localeCompare(b.data || ""));
  const lots: Record<string, { qty: number; jedn: number }[]> = {};
  const lata: Record<
    string,
    { przychod: number; koszty: number; dywBrutto: number; dywWht: number; dywPL: number; ikeZwolnione: number }
  > = {};

  const rokOf = (t: Transakcja) => (t.data || "").slice(0, 4);
  const rok = (r: string) =>
    (lata[r] = lata[r] || {
      przychod: 0,
      koszty: 0,
      dywBrutto: 0,
      dywWht: 0,
      dywPL: 0,
      ikeZwolnione: 0,
    });

  for (const t of txs) {
    const r = rokOf(t);
    if (!r) continue;
    const l = num(t.liczba);
    const c = num(t.cena);
    const p = num(t.prowizja);
    const k = num(t.kurs) || 1;
    const brutto = l * c * k;
    const ike = jestIKE(t.konto);
    const ticker = t.ticker || "";

    if (t.rodzaj === "Zakup") {
      if (ike) continue;
      const q = lots[ticker] || (lots[ticker] = []);
      q.push({ qty: l, jedn: l > 0 ? (brutto + p) / l : 0 });
    } else if (t.rodzaj === "Sprzedaż") {
      if (ike) {
        rok(r).ikeZwolnione += brutto - p;
        continue;
      }
      const y = rok(r);
      y.przychod += brutto;
      y.koszty += p;
      let doSprzedania = l;
      const q = lots[ticker] || [];
      while (doSprzedania > 0.0000001 && q.length) {
        const lot = q[0];
        const z = Math.min(lot.qty, doSprzedania);
        y.koszty += z * lot.jedn;
        lot.qty -= z;
        doSprzedania -= z;
        if (lot.qty <= 0.0000001) q.shift();
      }
    } else if (t.rodzaj === "Dywidenda" || t.rodzaj === "Odsetki") {
      const kwota = brutto || c * k;
      if (ike) {
        rok(r).ikeZwolnione += kwota;
        continue;
      }
      const zagraniczna = (t.waluta && t.waluta !== "PLN") || jest(t.wht);
      if (zagraniczna) {
        rok(r).dywBrutto += kwota;
        rok(r).dywWht += kwota * (num(t.wht) / 100);
      } else {
        rok(r).dywPL += kwota;
      }
    }
  }

  return Object.entries(lata)
    .map(([r, y]) => {
      const dochod = y.przychod - y.koszty;
      const podGielda = Math.max(0, dochod) * BELKA;
      const podDywNalezny = y.dywBrutto * BELKA;
      const podDywDoDoplaty = Math.max(0, podDywNalezny - y.dywWht);
      return {
        rok: r,
        ...y,
        dochod,
        podGielda,
        podDywNalezny,
        podDywDoDoplaty,
        razem: podGielda + podDywDoDoplaty,
      };
    })
    .sort((a, b) => b.rok.localeCompare(a.rok));
}

/* ----------------------- konta oszczędnościowe -------------------------- */

export type ProjekcjaKonta = {
  saldo: number;
  podstawa: number;
  odsetkiMiesBrutto: number;
  odsetkiMiesNetto: number;
  odsetkiRokBrutto: number;
  podatekRok: number;
  odsetkiRokNetto: number;
  saldoZa12M: number;
  wplaty12M: number;
  promocjaMinela: boolean;
};

/** Symulacja 12 miesięcy: odsetki naliczane miesięcznie, dopisywane (i opodatkowane) w terminie kapitalizacji. */
export function projekcjaKonta(k: KontoOszczednosciowe, dzis = new Date()): ProjekcjaKonta {
  const saldo = num(k.saldo);
  const rocznaStopa = num(k.oprocentowanie) / 100;
  const kapitalizacja: Kapitalizacja = k.kapitalizacja || "miesięczna";
  const naRok = OKRESY_KAPITALIZACJI[kapitalizacja];
  const coIleMies = Math.max(1, Math.round(12 / naRok));
  const wplata = num(k.wplataMies);
  const limit = jest(k.limitPromocji) ? num(k.limitPromocji) : Infinity;
  const promocjaMinela = !!k.promocjaDo && k.promocjaDo < dzis.toISOString().slice(0, 10);

  const podstawa = Math.min(saldo, limit);
  const odsetkiMiesBrutto = (podstawa * rocznaStopa) / 12;

  let biezace = saldo;
  let bufor = 0;
  let brutto = 0;
  let podatek = 0;
  for (let m = 1; m <= 12; m++) {
    biezace += wplata;
    const odsetki = (Math.min(biezace, limit) * rocznaStopa) / 12;
    bufor += odsetki;
    brutto += odsetki;
    if (m % coIleMies === 0) {
      const pod = bufor * BELKA;
      podatek += pod;
      biezace += bufor - pod;
      bufor = 0;
    }
  }

  return {
    saldo,
    podstawa,
    odsetkiMiesBrutto,
    odsetkiMiesNetto: odsetkiMiesBrutto * (1 - BELKA),
    odsetkiRokBrutto: brutto,
    podatekRok: podatek,
    odsetkiRokNetto: brutto - podatek,
    saldoZa12M: biezace + bufor * (1 - BELKA),
    wplaty12M: wplata * 12,
    promocjaMinela,
  };
}

/* ------------------------- kredyty, raty, leasing ----------------------- */

export type HarmonogramZobowiazania = {
  kapital: number;
  rata: number;
  ratMies: number;
  odsetkiMies: number;
  kapitalMies: number;
  ratPozostalo: number;
  odsetkiRazem: number;
  doSplatyRazem: number;
  koniec: string;
  rataZaNiska: boolean;
};

export function harmonogram(z: Zobowiazanie, od = new Date()): HarmonogramZobowiazania {
  const kapital = num(z.kapital);
  const rata = num(z.rata) + num(z.nadplata);
  const r = num(z.oprocentowanie) / 100 / 12;
  const odsetkiMies = kapital * r;
  const kapitalMies = Math.max(0, rata - odsetkiMies);
  const rataZaNiska = kapital > 0 && rata > 0 && rata <= odsetkiMies;

  let saldo = kapital;
  let odsetkiRazem = 0;
  let rat = 0;
  const maxRat = jest(z.ratPozostalo) && num(z.ratPozostalo) > 0 ? num(z.ratPozostalo) : 600;

  while (saldo > 0.005 && rat < maxRat && rata > 0 && !rataZaNiska) {
    const ods = saldo * r;
    const kap = Math.min(saldo, rata - ods);
    odsetkiRazem += ods;
    saldo -= kap;
    rat++;
  }

  const ratPozostalo = rataZaNiska || rata <= 0 ? Infinity : rat;
  const koniecData = new Date(od.getFullYear(), od.getMonth() + (isFinite(ratPozostalo) ? ratPozostalo : 0), 1);
  const koniec = isFinite(ratPozostalo) ? koniecData.toISOString().slice(0, 7) : "—";

  return {
    kapital,
    rata,
    ratMies: rata,
    odsetkiMies,
    kapitalMies,
    ratPozostalo,
    odsetkiRazem,
    doSplatyRazem: kapital + odsetkiRazem,
    koniec,
    rataZaNiska,
  };
}

/** Ile z raty jest kosztem (odsetki), a ile buduje majątek (kapitał) — w skali miesiąca. */
export function miesieczneZobowiazania(state: Stan) {
  const lista = (state.zobowiazania || []).map((z) => ({ z, h: harmonogram(z) }));
  const ratyRazem = lista.reduce((s, x) => s + x.h.rata, 0);
  const odsetkiRazem = lista.reduce((s, x) => s + x.h.odsetkiMies, 0);
  const kapitalRazem = lista.reduce((s, x) => s + Math.min(x.h.kapitalMies, x.h.kapital), 0);
  const dlugRazem = lista.reduce((s, x) => s + x.h.kapital, 0);
  const oplaty = (state.oplatyStale || []).reduce(
    (s, o) => s + (num(o.kwota) * CYKL_NA_ROK[(o.cykl || "miesięcznie") as Cykl]) / 12,
    0,
  );
  return { lista, ratyRazem, odsetkiRazem, kapitalRazem, dlugRazem, oplaty, razem: ratyRazem + oplaty };
}

/** Opłata stała w danym miesiącu: ile wypada do zapłaty (cykl liczony od stycznia). */
export function oplataWMiesiacu(o: OplataStala, miesiac: string): number {
  const cykl: Cykl = (o.cykl || "miesięcznie") as Cykl;
  const naRok = CYKL_NA_ROK[cykl];
  const coIle = Math.max(1, Math.round(12 / naRok));
  const nrMies = parseInt(miesiac.slice(5, 7), 10) - 1;
  return nrMies % coIle === 0 ? num(o.kwota) : 0;
}

/* ------------------------------ majątek netto --------------------------- */

export function majatek(state: Stan, wartoscPortfela: number) {
  const oszczednosci = (state.konta || []).reduce((s, k) => s + num(k.saldo), 0);
  const dlug = (state.zobowiazania || []).reduce((s, z) => s + num(z.kapital), 0);
  return { portfel: wartoscPortfela, oszczednosci, dlug, netto: wartoscPortfela + oszczednosci - dlug };
}

/* --------------------- roczny PIT według skali podatkowej --------------- */

export const PROG_2 = 120000;
export const KWOTA_WOLNA = 30000;
export const ZMNIEJSZAJACA = 3600;
export const STAWKA_1 = 0.12;
export const STAWKA_2 = 0.32;
export const LIMIT_ULGI_MLODZI = 85528;
export const PROG_DANINY = 1000000;
export const STAWKA_DANINY = 0.04;
export const LIMIT_IKZE = 10407.6;
export const LIMIT_IKZE_B2B = 15611.4;

/** Podatek według skali od podstawy opodatkowania (po zaokrągleniu do pełnych złotych). */
export function podatekSkala(podstawa: number): number {
  const p = Math.max(0, podstawa);
  if (p <= PROG_2) return Math.max(0, p * STAWKA_1 - ZMNIEJSZAJACA);
  return (PROG_2 * STAWKA_1 - ZMNIEJSZAJACA) + (p - PROG_2) * STAWKA_2;
}

/** Ulga prorodzinna — kwota roczna dla n dzieci. */
export function ulgaNaDzieci(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1112.04;
  if (n === 2) return 2224.08;
  if (n === 3) return 4224.12;
  return 4224.12 + (n - 3) * 2700;
}

export type DochodOsoby = {
  przychodRazem: number;
  zwolnioneMlodzi: number;
  kup: number;
  dochod: number;
  skladki: number;
  odliczenia: number;
  podstawa: number;
  podatekSam: number;
  danina: number;
  zaliczki: number;
};

export function dochodOsoby(o: PitOsoba): DochodOsoby {
  const etat = num(o.przychodEtat);
  const inne = num(o.przychodInne);
  const przychodRazem = etat + inne;

  let doZwolnienia = o.ulgaMlodych ? Math.min(LIMIT_ULGI_MLODZI, przychodRazem) : 0;
  const zwolnionyEtat = Math.min(doZwolnienia, etat);
  doZwolnienia -= zwolnionyEtat;
  const zwolnioneInne = Math.min(doZwolnienia, inne);
  const zwolnioneMlodzi = zwolnionyEtat + zwolnioneInne;

  const etatOpod = etat - zwolnionyEtat;
  const inneOpod = inne - zwolnioneInne;

  const kupEtat = Math.min(num(o.kupMies) * 12, etatOpod);
  const kupInne = (inneOpod * Math.min(100, Math.max(0, num(o.kupInneProc)))) / 100;
  const kup = kupEtat + kupInne;

  const dochod = Math.max(0, etatOpod - kupEtat) + Math.max(0, inneOpod - kupInne);
  const skladki = num(o.skladkiSpoleczne);
  const odliczenia = num(o.odliczeniaOdDochodu) + num(o.ikze);
  const podstawa = Math.max(0, Math.round(dochod - skladki - odliczenia));

  return {
    przychodRazem,
    zwolnioneMlodzi,
    kup,
    dochod,
    skladki,
    odliczenia,
    podstawa,
    podatekSam: podatekSkala(podstawa),
    danina: Math.max(0, dochod - PROG_DANINY) * STAWKA_DANINY,
    zaliczki: num(o.zaliczki),
  };
}

export type OstrzezenieProgu = {
  status: "brak" | "blisko" | "przekroczony";
  podstawa: number;
  doProgu: number;
  nadwyzka: number;
  dodatkowyPodatek: number;
};

/** Ostrzeżenie o II progu (32% powyżej 120 000 zł podstawy). */
export function ostrzezenieProgu(podstawa: number): OstrzezenieProgu {
  const nadwyzka = Math.max(0, podstawa - PROG_2);
  const doProgu = Math.max(0, PROG_2 - podstawa);
  const status: OstrzezenieProgu["status"] =
    nadwyzka > 0 ? "przekroczony" : podstawa >= PROG_2 * 0.85 ? "blisko" : "brak";
  return {
    status,
    podstawa,
    doProgu,
    nadwyzka,
    dodatkowyPodatek: nadwyzka * (STAWKA_2 - STAWKA_1),
  };
}

export type SymulacjaPit = {
  osoby: DochodOsoby[];
  podatekOsobno: number;
  podatekWspolnie: number;
  podstawaWspolna: number;
  wspolnie: boolean;
  podatekPrzedUlgami: number;
  ulgi: number;
  podatekPoUlgach: number;
  danina: number;
  zaliczki: number;
  doZaplaty: number;
  zwrot: number;
  korzyscWspolnie: number;
  efektywna: number;
  progi: OstrzezenieProgu[];
  progWspolny: OstrzezenieProgu;
};

export function symulacjaPit(rok: PitRok): SymulacjaPit {
  const o1 = dochodOsoby(rok.osoby[0]);
  const o2 = dochodOsoby(rok.osoby[1]);
  const wspolnie = !!rok.wspolnie;

  const podatekOsobno = Math.round(o1.podatekSam) + Math.round(o2.podatekSam);
  const podstawaWspolna = o1.podstawa + o2.podstawa;
  const podatekWspolnie = Math.round(2 * podatekSkala(podstawaWspolna / 2));

  const podatekPrzedUlgami = wspolnie ? podatekWspolnie : podatekOsobno;
  const ulgi = ulgaNaDzieci(num(rok.dzieci)) + num(rok.ulgiOdPodatku);
  const podatekPoUlgach = Math.max(0, podatekPrzedUlgami - ulgi);
  const danina = o1.danina + o2.danina;
  const zaliczki = o1.zaliczki + o2.zaliczki;
  const saldo = podatekPoUlgach + danina - zaliczki;
  const przychodRazem = o1.przychodRazem + o2.przychodRazem;

  return {
    osoby: [o1, o2],
    podatekOsobno,
    podatekWspolnie,
    podstawaWspolna,
    wspolnie,
    podatekPrzedUlgami,
    ulgi,
    podatekPoUlgach,
    danina,
    zaliczki,
    doZaplaty: Math.max(0, saldo),
    zwrot: Math.max(0, -saldo),
    korzyscWspolnie: podatekOsobno - podatekWspolnie,
    efektywna: przychodRazem > 0 ? ((podatekPoUlgach + danina) / przychodRazem) * 100 : 0,
    progi: [ostrzezenieProgu(o1.podstawa), ostrzezenieProgu(o2.podstawa)],
    progWspolny: ostrzezenieProgu(podstawaWspolna / 2),
  };
}

/** Prognoza rocznego przychodu z wpisów budżetowych danego roku. */
export function prognozaZBudzetu(state: Stan, rok: string) {
  const miesiace = Object.entries(state.budzet || {}).filter(([m]) => m.startsWith(rok));
  const sumy = miesiace.map(([, m]) => (m.przychody || []).reduce((s, r) => s + num(r.kwota), 0));
  const zDanymi = sumy.filter((s) => s > 0);
  const suma = zDanymi.reduce((s, v) => s + v, 0);
  const srednia = zDanymi.length ? suma / zDanymi.length : 0;
  return { miesiecy: zDanymi.length, suma, srednia, roczna: srednia * 12 };
}
