/**
 * Model danych prywatnego trackera finansów (zakładka /portfel).
 *
 * Kwoty trzymamy tak, jak wpisał je użytkownik — jako tekst z pola formularza.
 * Dopiero `num()` zamienia je na liczbę (akceptuje przecinek dziesiętny).
 */

export type Kwota = string | number | undefined | null;

export const KLASY = [
  "Gotówka",
  "Waluty",
  "Akcje polskie",
  "Akcje zagraniczne",
  "Obligacje skarbowe polskie",
  "Obligacje skarbowe zagraniczne",
  "Obligacje korporacyjne polskie",
  "Obligacje korporacyjne zagraniczne",
  "Metale i surowce",
  "Kryptowaluty",
  "Inne",
] as const;

export type Klasa = (typeof KLASY)[number];

export const RODZAJE = [
  "Zakup",
  "Sprzedaż",
  "Dywidenda",
  "Odsetki",
  "Wpłata",
  "Wypłata",
  "Koszt",
] as const;

export type Rodzaj = (typeof RODZAJE)[number];

export const KOLORY: Record<string, string> = {
  "Gotówka": "#8FA3AD",
  "Waluty": "#5C7A87",
  "Akcje polskie": "#17604A",
  "Akcje zagraniczne": "#2E8B6E",
  "Obligacje skarbowe polskie": "#C79236",
  "Obligacje skarbowe zagraniczne": "#E0B45E",
  "Obligacje korporacyjne polskie": "#8A6D2F",
  "Obligacje korporacyjne zagraniczne": "#B99B57",
  "Metale i surowce": "#7A5C3E",
  "Kryptowaluty": "#A63A2B",
  "Inne": "#4A4A56",
};

export const KATEGORIE = [
  "Jedzenie",
  "Mieszkanie",
  "Inne opłaty i rachunki",
  "Zdrowie, higiena, chemia",
  "Ubrania i obuwie",
  "Relaks",
  "Transport",
  "Inne",
];

export const STORAGE_KEY = "portfolio_tracker_v1";

/* ------------------------------ typy stanu ------------------------------ */

export type Transakcja = {
  id: number | string;
  konto?: string;
  data: string;
  ticker?: string;
  nazwa?: string;
  klasa?: string;
  waluta?: string;
  rodzaj: string;
  liczba?: Kwota;
  cena?: Kwota;
  prowizja?: Kwota;
  kurs?: Kwota;
  wht?: Kwota;
  komentarz?: string;
};

export type Notowanie = { cena?: Kwota; kurs?: Kwota };

export type Snapshot = {
  data: string;
  wartosc: number;
  wplaty: number;
  gotowka: number;
  zysk: number;
  oszczednosci?: number;
  dlug?: number;
};

export type Wiersz = { id: number | string };

export type Przychod = Wiersz & { nazwa?: string; dzien?: Kwota; plan?: Kwota; kwota?: Kwota };
export type Oplata = Wiersz & { nazwa?: string; dzien?: Kwota; kwota?: Kwota; zaplacone?: boolean };
export type RataMiesiaca = Wiersz & {
  nazwa?: string;
  dzien?: Kwota;
  plan?: Kwota;
  splata?: Kwota;
  odsetki?: Kwota;
};
export type Dlug = Wiersz & {
  przedmiot?: string;
  wierzyciel?: string;
  kwota?: Kwota;
  splacony?: boolean;
};
export type WplataCel = Wiersz & { cel?: string; kwota?: Kwota };
export type Wydatek = Wiersz & {
  data?: string;
  kategoria?: string;
  opis?: string;
  kwota?: Kwota;
};

export type Miesiac = {
  kwotaPocz?: Kwota;
  przychody: Przychod[];
  oplaty: Oplata[];
  kredyty: RataMiesiaca[];
  dlugi: Dlug[];
  wplatyCele: WplataCel[];
  planKat: Record<string, Kwota>;
  wydatki: Wydatek[];
};

export type Cel = Wiersz & { nazwa?: string; start?: Kwota; cel?: Kwota };

/* --- nowe sekcje: oszczędności, zobowiązania, opłaty stałe, PIT --------- */

export const KAPITALIZACJE = ["miesięczna", "kwartalna", "półroczna", "roczna"] as const;
export type Kapitalizacja = (typeof KAPITALIZACJE)[number];

export const OKRESY_KAPITALIZACJI: Record<Kapitalizacja, number> = {
  "miesięczna": 12,
  "kwartalna": 4,
  "półroczna": 2,
  "roczna": 1,
};

export type KontoOszczednosciowe = Wiersz & {
  nazwa?: string;
  bank?: string;
  saldo?: Kwota;
  oprocentowanie?: Kwota;
  kapitalizacja?: Kapitalizacja;
  wplataMies?: Kwota;
  limitPromocji?: Kwota;
  promocjaDo?: string;
};

export const TYPY_ZOBOWIAZAN = [
  "Kredyt hipoteczny",
  "Kredyt gotówkowy",
  "Rata 0%",
  "Zakup na raty",
  "Leasing",
  "Karta kredytowa",
  "Inne",
] as const;
export type TypZobowiazania = (typeof TYPY_ZOBOWIAZAN)[number];

export type Zobowiazanie = Wiersz & {
  rodzaj: "kredyt" | "rata";
  typ?: TypZobowiazania;
  nazwa?: string;
  wierzyciel?: string;
  kapital?: Kwota;
  oprocentowanie?: Kwota;
  rata?: Kwota;
  dzien?: Kwota;
  ratPozostalo?: Kwota;
  nadplata?: Kwota;
};

export const CYKLE = ["miesięcznie", "co 2 miesiące", "kwartalnie", "półrocznie", "rocznie"] as const;
export type Cykl = (typeof CYKLE)[number];

export const CYKL_NA_ROK: Record<Cykl, number> = {
  "miesięcznie": 12,
  "co 2 miesiące": 6,
  "kwartalnie": 4,
  "półrocznie": 2,
  "rocznie": 1,
};

export type OplataStala = Wiersz & {
  nazwa?: string;
  kwota?: Kwota;
  dzien?: Kwota;
  cykl?: Cykl;
  kategoria?: string;
};

export type PitOsoba = {
  imie?: string;
  przychodEtat?: Kwota;
  kupMies?: Kwota;
  skladkiSpoleczne?: Kwota;
  przychodInne?: Kwota;
  kupInneProc?: Kwota;
  ulgaMlodych?: boolean;
  odliczeniaOdDochodu?: Kwota;
  ikze?: Kwota;
  zaliczki?: Kwota;
};

export type PitRok = {
  wspolnie?: boolean;
  osoby: [PitOsoba, PitOsoba];
  dzieci?: Kwota;
  ulgiOdPodatku?: Kwota;
};

export type Stan = {
  transactions: Transakcja[];
  quotes: Record<string, Notowanie>;
  targets: Record<string, Kwota>;
  snapshots: Snapshot[];
  budget: { miesiac?: string; przychod?: Kwota; koszty?: Kwota; notatka?: string }[];
  budzet: Record<string, Miesiac>;
  cele: Cel[];
  konta: KontoOszczednosciowe[];
  zobowiazania: Zobowiazanie[];
  oplatyStale: OplataStala[];
  pit: Record<string, PitRok>;
};

export const PUSTY_MIESIAC = (): Miesiac => ({
  kwotaPocz: "",
  przychody: [],
  oplaty: [],
  kredyty: [],
  dlugi: [],
  wplatyCele: [],
  planKat: {},
  wydatki: [],
});

export const PUSTA_OSOBA = (): PitOsoba => ({
  imie: "",
  przychodEtat: "",
  kupMies: "250",
  skladkiSpoleczne: "",
  przychodInne: "",
  kupInneProc: "20",
  ulgaMlodych: false,
  odliczeniaOdDochodu: "",
  ikze: "",
  zaliczki: "",
});

export const PUSTY_PIT = (): PitRok => ({
  wspolnie: false,
  osoby: [PUSTA_OSOBA(), { ...PUSTA_OSOBA(), imie: "Małżonek/Małżonka" }],
  dzieci: "0",
  ulgiOdPodatku: "",
});

export const PUSTY: Stan = {
  transactions: [],
  quotes: {},
  targets: Object.fromEntries(
    KLASY.map((k) => [
      k,
      k === "Akcje zagraniczne" ? 60 : k === "Obligacje skarbowe polskie" ? 40 : 0,
    ]),
  ),
  snapshots: [],
  budget: [],
  budzet: {},
  cele: [],
  konta: [],
  zobowiazania: [],
  oplatyStale: [],
  pit: {},
};

/* ------------------------------ formatowanie ---------------------------- */

export const num = (v: Kwota): number => {
  if (typeof v === "number") return isFinite(v) ? v : 0;
  const n = parseFloat(String(v ?? "").replace(/\s/g, "").replace(",", "."));
  return isNaN(n) ? 0 : n;
};

export const jest = (v: Kwota): boolean => v !== "" && v !== undefined && v !== null;

export const fmt = (v: number, dec = 0): string =>
  new Intl.NumberFormat("pl-PL", {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  }).format(v || 0);

export const fmtZl = (v: number, dec = 0): string => fmt(v, dec) + " zł";

export const fmtPct = (v: number): string => (v >= 0 ? "+" : "") + fmt(v, 1) + "%";

export const jestIKE = (konto?: string): boolean => /ike|ikze/i.test(konto || "");

export const nowyId = (): number => Date.now() + Math.random();

export const dzisiaj = (): string => new Date().toISOString().slice(0, 10);

export const biezacyMiesiac = (): string => new Date().toISOString().slice(0, 7);

export const biezacyRok = (): string => String(new Date().getFullYear());

/** Polska odmiana rzeczownika przez liczebnik: 1 konto, 2 konta, 5 kont. */
export const odmiana = (n: number, jeden: string, kilka: string, wiele: string): string => {
  const setki = Math.abs(n) % 100;
  const dziesiatki = Math.abs(n) % 10;
  if (Math.abs(n) === 1) return jeden;
  if (dziesiatki >= 2 && dziesiatki <= 4 && (setki < 12 || setki > 14)) return kilka;
  return wiele;
};

/** Data za `dni` dni w formacie YYYY-MM-DD. */
export const zaDni = (dni: number): string =>
  new Date(Date.now() + dni * 86400000).toISOString().slice(0, 10);
