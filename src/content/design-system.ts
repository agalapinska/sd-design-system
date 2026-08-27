/**
 * Źródła prawdy:
 * — kolory i typografia: zmienne oraz style tekstowe z pliku Figma „SD: Brand system”
 *   (kolekcja `SportData`, style `title/…`, `header/…`, `paragraph/…`, `label/…`, `button/…`),
 * — tokeny SD Park: logotyp z brandbooka + zmienne marki z sdpark.pl,
 * — komponenty: implementacja strony sportdata.pl w tym repo.
 */

export type Brand = "sportdata" | "sdpark";

export const brands: Record<
  Brand,
  {
    name: string;
    /** Wersja podstawowa — na jasnym tle. */
    logo: string;
    /** Wersja na ciemne tło (jasny wordmark, pomarańcz bez zmian). */
    logoDark: string;
    site: string;
    role: string;
    note: string;
  }
> = {
  sportdata: {
    name: "Sport Data",
    logo: "/img/logo-sportdata.svg",
    logoDark: "/img/footer-logo.svg",
    site: "sportdata.pl",
    role: "Marka parasolowa",
    note: "Systemy kontroli dostępu: oprogramowanie, urządzenia, montaż i serwis. Pełna skala kolorów i typografii zdefiniowana w brandbooku jako zmienne Figmy.",
  },
  sdpark: {
    name: "SD Park",
    logo: "/img/logo-sdpark.svg",
    logoDark: "/img/logo-sdpark-inverse.svg",
    site: "sdpark.pl",
    role: "Marka rozszerzona",
    note: "Rozwiązania parkingowe. Powtarza konstrukcję logotypu marki głównej — ten sam wordmark w wersalikach i to samo podkreślenie przerwane ukośnikiem.",
  },
};

/**
 * Jeden akcent dla całego systemu: pomarańcz z podkreślenia w logotypie.
 * Ten sam kolor jest w pliku logotypu Sport Data i w pliku logotypu SD Park,
 * więc marki nie mają osobnych motywów — jest jeden zestaw tokenów.
 */
export const accent = "#ed7c00";

/** Rozjazdy do posprzątania — wartości zastane w kodzie, nie w systemie. */
export const legacyValues = [
  {
    where: "sdpark.pl → --brand--orange",
    found: "#ff9119",
    system: "#ed7c00",
    action: "Podmienić na akcent systemowy — logotyp na tej samej stronie używa już #ed7c00.",
  },
  {
    where: "sdpark.pl → --brand--orange-dark",
    found: "#eb7300",
    system: "#be6300",
    action: "Zastąpić tokenem orange-800; #eb7300 nie występuje w brandbooku.",
  },
  {
    where: "sdpark.pl → --brand--light",
    found: "#fff4e8",
    system: "#fff6ed",
    action: "Zastąpić tokenem orange-50.",
  },
  {
    where: "sdpark.pl → --brand--dark-grey",
    found: "#232323",
    system: "#262626",
    action: "Zastąpić tokenem gray-700; różnica jest niewidoczna, a token wchodzi do skali.",
  },
];

export type Swatch = { token: string; value: string; onDark?: boolean };
export type Scale = { name: string; description: string; swatches: Swatch[] };

export const sportdataScales: Scale[] = [
  {
    name: "Brand / orange",
    description:
      "Kolor wiodący. 700 to kolor marki — używany w akcjach głównych, akcentach nagłówków i wskaźnikach. 25–100 to tła podkładowe (tagi, ikony).",
    swatches: [
      { token: "orange-25", value: "#fffbf6" },
      { token: "orange-50", value: "#fff6ed" },
      { token: "orange-100", value: "#fdead5" },
      { token: "orange-200", value: "#fbdebe" },
      { token: "orange-300", value: "#fad1a6" },
      { token: "orange-400", value: "#f8c58e" },
      { token: "orange-500", value: "#f4ad5f" },
      { token: "orange-600", value: "#f1942f" },
      { token: "orange-700-brand", value: "#ed7c00", onDark: true },
      { token: "orange-800", value: "#be6300", onDark: true },
      { token: "orange-900", value: "#5f3200", onDark: true },
    ],
  },
  {
    name: "Neutral / gray",
    description:
      "Tekst, tła i obrysy. 900 to kolor tekstu nagłówków, 600 tekstu ciągłego, 200 linii i obrysów, 50 tła sekcji.",
    swatches: [
      { token: "gray-25", value: "#fbfbfb" },
      { token: "gray-50", value: "#f7f7f7" },
      { token: "gray-100", value: "#e6e6e6" },
      { token: "gray-200", value: "#cdcdcd" },
      { token: "gray-300", value: "#8a8a8a" },
      { token: "gray-400", value: "#696969" },
      { token: "gray-500", value: "#484848", onDark: true },
      { token: "gray-600", value: "#373737", onDark: true },
      { token: "gray-700", value: "#262626", onDark: true },
      { token: "gray-800", value: "#161616", onDark: true },
      { token: "gray-900", value: "#050505", onDark: true },
    ],
  },
  {
    name: "Complementary / SteelBlue",
    description:
      "Kolor uzupełniający dla materiałów technicznych i wizualizacji danych. 700 działa jako ciemne tło alternatywne wobec czerni.",
    swatches: [
      { token: "SteelBlue-25", value: "#f2f5f8" },
      { token: "SteelBlue-50", value: "#e9eff3" },
      { token: "SteelBlue-100", value: "#d6dee3" },
      { token: "SteelBlue-200", value: "#c4ced4" },
      { token: "SteelBlue-300", value: "#b1bdc4" },
      { token: "SteelBlue-400", value: "#9facb5" },
      { token: "SteelBlue-500", value: "#798b96" },
      { token: "SteelBlue-600", value: "#546977", onDark: true },
      { token: "SteelBlue-700", value: "#2f4858", onDark: true },
      { token: "SteelBlue-800", value: "#263a46", onDark: true },
      { token: "SteelBlue-900", value: "#0e161a", onDark: true },
    ],
  },
  {
    name: "Complementary / SteelGrey",
    description: "Chłodna szarość do powierzchni technicznych — obudowy urządzeń, tła zdjęć produktowych.",
    swatches: [
      { token: "SteelGrey-25", value: "#f5f7f6" },
      { token: "SteelGrey-50", value: "#eceeee" },
      { token: "SteelGrey-100", value: "#e2e6e5" },
      { token: "SteelGrey-200", value: "#d9dddd" },
      { token: "SteelGrey-300", value: "#c5cdcc" },
      { token: "SteelGrey-400", value: "#b2bcbb" },
      { token: "SteelGrey-500", value: "#9fabaa" },
      { token: "SteelGrey-600", value: "#818b8b" },
      { token: "SteelGrey-700", value: "#464c4c", onDark: true },
      { token: "SteelGrey-800", value: "#292d2c", onDark: true },
      { token: "SteelGrey-900", value: "#0b0d0d", onDark: true },
    ],
  },
];

export const functionalScales: Scale[] = [
  {
    name: "Function / success",
    description: "Potwierdzenia: poprawny bilet, otwarte przejście, zakończona synchronizacja.",
    swatches: [
      { token: "green-50", value: "#e0f8e3" },
      { token: "green-300", value: "#a8ebae" },
      { token: "green-500", value: "#5dda68" },
      { token: "green-600", value: "#38d245" },
      { token: "green-700", value: "#248a2d", onDark: true },
      { token: "green-900", value: "#071e09", onDark: true },
    ],
  },
  {
    name: "Function / warning",
    description: "Stany wymagające uwagi obsługi — bilet do weryfikacji, tryb serwisowy.",
    swatches: [
      { token: "yellow-50", value: "#fff7d5" },
      { token: "yellow-300", value: "#ffe680" },
      { token: "yellow-500", value: "#ffd62b" },
      { token: "yellow-600", value: "#d6b322" },
      { token: "yellow-700", value: "#836d11", onDark: true },
      { token: "yellow-900", value: "#302700", onDark: true },
    ],
  },
  {
    name: "Function / error",
    description: "Odmowa dostępu, błąd urządzenia, nieprawidłowy kod.",
    swatches: [
      { token: "red-50", value: "#fedede" },
      { token: "red-300", value: "#fc9494" },
      { token: "red-500", value: "#f93131", onDark: true },
      { token: "red-600", value: "#f70000", onDark: true },
      { token: "red-700", value: "#c60000", onDark: true },
      { token: "red-900", value: "#310000", onDark: true },
    ],
  },
];

export type TypeToken = {
  token: string;
  size: number;
  lineHeight: number;
  tracking: string;
  weight: number;
  sample?: string;
};

export type TypeGroup = { name: string; description: string; tokens: TypeToken[] };

export const typography: TypeGroup[] = [
  {
    name: "title",
    description:
      "Skala wystawiennicza — key visuale, okładki prezentacji, grafiki na terminale. Nie używamy jej w interfejsie.",
    tokens: [
      { token: "title/xlarge", size: 132, lineHeight: 156, tracking: "-2%", weight: 300 },
      { token: "title/large", size: 124, lineHeight: 148, tracking: "-2%", weight: 400 },
      { token: "title/medium", size: 112, lineHeight: 132, tracking: "-1.5%", weight: 500 },
      { token: "title/small", size: 100, lineHeight: 120, tracking: "-1.5%", weight: 700 },
    ],
  },
  {
    name: "header / web",
    description:
      "Nagłówki na desktopie. H1 strony to `header/web/large/700`, nagłówki sekcji `header/web/medium/700`.",
    tokens: [
      { token: "header/web/xlarge/700", size: 80, lineHeight: 96, tracking: "-2%", weight: 700 },
      { token: "header/web/large/700", size: 56, lineHeight: 64, tracking: "-2%", weight: 700 },
      { token: "header/web/medium/700", size: 40, lineHeight: 48, tracking: "-2%", weight: 700 },
      { token: "header/web/small/700", size: 32, lineHeight: 36, tracking: "-1.5%", weight: 700 },
    ],
  },
  {
    name: "header / mobile",
    description:
      "Odpowiedniki mobilne — to one wyznaczają punkt startowy w podejściu mobile-first, a wersje web włączają się od breakpointu `lg`.",
    tokens: [
      { token: "header/mobile/xlarge/700", size: 52, lineHeight: 64, tracking: "-2%", weight: 700 },
      { token: "header/mobile/large/700", size: 36, lineHeight: 44, tracking: "-2%", weight: 700 },
      { token: "header/mobile/medium/700", size: 28, lineHeight: 32, tracking: "-2%", weight: 700 },
      { token: "header/mobile/small/500", size: 24, lineHeight: 28, tracking: "-1.5%", weight: 500 },
    ],
  },
  {
    name: "paragraph",
    description: "Tekst ciągły. `paragraph/sm/400` to domyślny akapit na desktopie, `paragraph/s/400` na mobile.",
    tokens: [
      { token: "paragraph/xlarge/400", size: 32, lineHeight: 48, tracking: "0%", weight: 400 },
      { token: "paragraph/large/400", size: 24, lineHeight: 36, tracking: "-2%", weight: 400 },
      { token: "paragraph/medium/400", size: 20, lineHeight: 32, tracking: "0%", weight: 400 },
      { token: "paragraph/sm/400", size: 18, lineHeight: 28, tracking: "2%", weight: 400 },
      { token: "paragraph/s/400", size: 16, lineHeight: 24, tracking: "2%", weight: 400 },
      { token: "paragraph/xs/400", size: 14, lineHeight: 24, tracking: "2%", weight: 400 },
    ],
  },
  {
    name: "label / button",
    description:
      "Etykiety UI i przyciski. `button/large/500` ma rozstrzelenie 4% — to celowe, poprawia czytelność na terminalach.",
    tokens: [
      { token: "label/medium/500", size: 20, lineHeight: 32, tracking: "0%", weight: 500 },
      { token: "label/sm/500", size: 16, lineHeight: 24, tracking: "0%", weight: 500 },
      { token: "label/xs/500", size: 12, lineHeight: 20, tracking: "0%", weight: 500 },
      { token: "button/large/500", size: 20, lineHeight: 24, tracking: "4%", weight: 500 },
      { token: "button/small/500", size: 18, lineHeight: 20, tracking: "4%", weight: 500 },
    ],
  },
];

export const spacing = [
  { token: "1", px: 4, use: "odstęp wewnątrz tagu" },
  { token: "2", px: 8, use: "przerwa między tagami, gap ikony i etykiety" },
  { token: "3", px: 12, use: "padding przycisku (pion), gap w karcie produktu" },
  { token: "4", px: 16, use: "padding kontenera na mobile" },
  { token: "5", px: 20, use: "padding przycisku (poziom)" },
  { token: "6", px: 24, use: "padding kontenera od `sm`, padding karty opinii" },
  { token: "8", px: 32, use: "gap siatki na desktopie, padding karty" },
  { token: "10", px: 40, use: "gap kolumn w sekcji realizacji" },
  { token: "12", px: 48, use: "odstęp między blokami sekcji na mobile" },
  { token: "16", px: 64, use: "padding kontenera na desktopie, gap nagłówek ↔ treść" },
  { token: "20", px: 80, use: "pionowy padding sekcji na desktopie" },
];

export const breakpoints = [
  { name: "base", min: "0", cols: 1, container: "16px", note: "Punkt wyjścia. Jedna kolumna, nawigacja w panelu." },
  { name: "sm", min: "640px", cols: 2, container: "24px", note: "Karty produktów i statystyki wchodzą w dwie kolumny." },
  { name: "md", min: "768px", cols: 2, container: "24px", note: "Blog 2 kolumny, strzałki karuzeli opinii." },
  { name: "lg", min: "1024px", cols: 4, container: "40px", note: "Pełna nawigacja, siatka 4-kolumnowa, typografia „web”." },
  { name: "xl", min: "1280px", cols: 4, container: "64px", note: "Docelowy układ z Figmy: 1440 px z marginesem 64 px." },
];

export const elevation = [
  {
    token: "shadow-navbar",
    css: "0 18px 40px rgb(153 153 153 / .1), 0 72px 72px rgb(153 153 153 / .09), 0 162px 97px rgb(153 153 153 / .05)",
    use: "Pasek nawigacji przyklejony do góry",
  },
  {
    token: "shadow-brand",
    css: "0 1px 1.5px rgb(237 124 2 / .2), 1px 5px 2.5px rgb(237 124 2 / .17), 3px 12px 3.5px rgb(237 124 2 / .1)",
    use: "Przycisk główny — cień w kolorze marki",
  },
  {
    token: "shadow-soft",
    css: "0 3px 3.5px rgb(234 217 215 / .1), 0 13px 6.5px rgb(234 217 215 / .09), 0 29px 8.5px rgb(234 217 215 / .05)",
    use: "Przycisk drugorzędny na jasnym tle",
  },
  {
    token: "shadow-card",
    css: "15px 14px 22px rgb(35 28 21 / .03), 58px 54px 40px rgb(35 28 21 / .06), 131px 123px 54px rgb(35 28 21 / .03)",
    use: "Karty statystyk i hover na kartach opinii",
  },
  {
    token: "shadow-photo",
    css: "15px 14px 44px rgb(35 28 21 / .11), 58px 54px 80px rgb(35 28 21 / .09), 131px 123px 108px rgb(35 28 21 / .05)",
    use: "Zdjęcia w nagłówku strony głównej",
  },
];

/* ------------------------------------------------------------------ *
 * Ton komunikacji — na podstawie strony „Brand voice” w brandbooku.
 * ------------------------------------------------------------------ */

export const voice = {
  claim:
    "W Sport Data wierzymy, że bezpieczeństwo i innowacja idą w parze. Nasze rozwiązania są zaprojektowane tak, aby chronić organizację, pozostając łatwe w obsłudze i ekonomiczne.",
  traits: [
    {
      name: "Profesjonalny",
      text: "Podkreślamy wiedzę i 20 lat doświadczenia. Unikamy zbyt swobodnych zwrotów — stawiamy na rzetelność.",
    },
    {
      name: "Spokojny",
      text: "Odbiorca B2B ma poczuć, że proces jest jawny i że jest odciążony. Klarowna komunikacja zamiast obietnic.",
    },
    {
      name: "Empatyczny",
      text: "Pokazujemy zrozumienie dla konkretnej sytuacji obiektu — inne potrzeby ma stadion, inne muzeum.",
    },
    {
      name: "Techniczny bez żargonu",
      text: "Nazywamy technologie po imieniu (RFID, kody QR, LPR), ale zawsze tłumaczymy korzyść.",
    },
  ],
  audiences: [
    "Osoba, która nie wie, czym jest kontrola dostępu, ale wie, że potrzebuje „czytnika”.",
    "Biura projektowe — architekt, konstruktor szukający konkretnego rozwiązania.",
    "Przedsiębiorca podejmujący decyzję zakupową, szukający oszczędności.",
    "Pracownik bez decyzyjności: handlowiec, administracja, asystent działu.",
    "Firmy budowlane i wykonawcy instalacji.",
  ],
  /** 12 zasad tonu ze strony „Brand voice” w brandbooku, skrócone do zdań roboczych. */
  rules: [
    "Ton profesjonalny — podkreślamy wiedzę i doświadczenie.",
    "Bez zbyt swobodnych zwrotów; rzetelność i solidność przed lekkością.",
    "Bezpieczeństwo jako najwyższa wartość — mówimy o nim wprost.",
    "Troska o klienta: rozwiązania projektujemy dla jego spokoju i ochrony.",
    "Rozumiemy, że każdy obiekt ma inne potrzeby — nie sprzedajemy jednego schematu.",
    "Jasny i zwięzły język; tłumaczymy korzyść dla konkretnej sytuacji.",
    "Pokazujemy nowoczesność rozwiązań, nie deklarujemy jej.",
    "Nazywamy technologie po imieniu (RFID, QR, LPR) — jesteśmy na bieżąco.",
    "Zaufanie budujemy transparentnością: proces jest jawny.",
    "Deklarujemy gotowość do długiej współpracy i wsparcia na każdym etapie.",
    "Inspirujemy do działania — nasze systemy nie tylko chronią, też ułatwiają.",
    "Ton pozytywny: zachęcamy do współpracy i tworzenia bezpiecznych przestrzeni.",
  ],
  /** Gotowe komunikaty do materiałów ofertowych — cytowane z brandbooka. */
  messages: [
    {
      name: "Komunikat ogólny",
      text: "Zapewniamy Państwu kompleksowe rozwiązania kontroli dostępu, gdzie bezpieczeństwo spotyka innowacje.",
    },
    {
      name: "Profesjonalizm i zaufanie",
      text: "Jako lider w dziedzinie systemów kontroli dostępu oferujemy profesjonalizm i niezawodność, które są fundamentem bezpieczeństwa każdej organizacji.",
    },
    {
      name: "Innowacje dla bezpieczeństwa",
      text: "Nasze rozwiązania nie tylko zabezpieczają, ale też ewoluują razem z otoczeniem obiektu.",
    },
    {
      name: "Odpowiedzialność i wsparcie",
      text: "Oferujemy nie tylko zaawansowane technologie, ale także stałe wsparcie. Razem dbamy o bezpieczeństwo Twojej organizacji.",
    },
  ],
  examples: [
    {
      ok: true,
      text: "„Ułatwiamy dostęp do kontroli dostępu poprzez systemowe rozwiązania” — mówi, co robimy i dla kogo.",
    },
    { ok: false, text: "„Rewolucyjne, przełomowe rozwiązanie nowej generacji” — obietnica bez treści." },
    {
      ok: true,
      text: "„Każdy proces zaczynamy od rozmowy ze specjalistą i wizji lokalnej, jeżeli jest taka potrzeba.” — proces jest jawny.",
    },
    { ok: false, text: "„Skontaktuj się, aby poznać ofertę” bez wyjaśnienia, co się wydarzy dalej." },
  ],
};

/* ------------------------------------------------------------------ *
 * Ikony
 * ------------------------------------------------------------------ */

export const iconGroups = [
  {
    name: "Ikony korzyści",
    description:
      "Rysunek liniowy, obrys ~2 px, narożniki zaokrąglone, zawsze w pomarańczu marki na podkładzie orange-50. Pole 80 × 80 px, sam rysunek 60 × 60 px — nie skalujemy ich osobno.",
    icons: [
      { src: "/img/icon-personalizacja.svg", label: "Personalizacja produktu" },
      { src: "/img/icon-elastyczne.svg", label: "Elastyczne rozwiązania" },
      { src: "/img/icon-indywidualne.svg", label: "Indywidualne podejście" },
      { src: "/img/icon-aktualizacje.svg", label: "Aktualizacje i wsparcie" },
    ],
  },
  {
    name: "Ikony interfejsu",
    description:
      "Zestaw 20–24 px dziedziczący kolor tekstu. Używamy ich w linkach, karuzeli, stopce i statusach. Ikona nigdy nie występuje sama jako jedyny nośnik znaczenia — zawsze ma etykietę albo `sr-only`.",
    icons: [
      { src: "/img/arrow-up-right.svg", label: "arrow-up-right" },
      { src: "/img/arrow-left.svg", label: "arrow-left" },
      { src: "/img/arrow-right.svg", label: "arrow-right" },
      { src: "/img/icon-phone.svg", label: "phone", dark: true },
      { src: "/img/icon-mail.svg", label: "mail", dark: true },
      { src: "/img/icon-pin.svg", label: "pin", dark: true },
    ],
  },
];

/* ------------------------------------------------------------------ *
 * Ruch
 * ------------------------------------------------------------------ */

export const motion = [
  {
    token: "150 ms · ease-out",
    use: "Zmiana koloru: hover przycisku, linku, tagu.",
    demo: "color",
  },
  {
    token: "200 ms · ease-out",
    use: "Przesunięcie o kilka pikseli: strzałka w linku, uniesienie karty opinii.",
    demo: "move",
  },
  {
    token: "300 ms · ease-out",
    use: "Skala zdjęcia w karcie produktu i wpisu (1 → 1.03).",
    demo: "scale",
  },
  {
    token: "700 ms · ease-out",
    use: "Wejście licznika statystyk po pojawieniu się w widoku. Jedyna animacja dłuższa niż pół sekundy.",
    demo: "counter",
  },
];

export const motionRules = [
  "Animujemy wyłącznie `transform` i `opacity` — nigdy `width`, `height` czy `top`.",
  "Ruch zawsze potwierdza działanie użytkownika. Nic nie animuje się samo, poza licznikiem wchodzącym w widok.",
  "`prefers-reduced-motion` skraca każde przejście do zera — reguła jest globalna w `globals.css`, nie per komponent.",
  "Bez efektu „bounce” i bez ease-in-out dłuższych niż 300 ms — marka ma być spokojna, nie efektowna.",
];

/* ------------------------------------------------------------------ *
 * Fotografia i wizualizacje produktów
 * ------------------------------------------------------------------ */

export const photography = {
  lead: "Zdjęcie ma pokazywać urządzenie w działaniu, nie urządzenie na białym tle. Kierunek z brandbooka: moment interakcji, stal szczotkowana, zielona sygnalizacja przejścia i płytka głębia ostrości.",
  categories: [
    {
      name: "Zdjęcie produktowe (karta urządzenia)",
      sample: "/img/product-czytniki.jpg",
      rules: [
        "Kadr 1:1, urządzenie wypełnia 60–80% wysokości kadru.",
        "Urządzenie zawsze w rzeczywistym otoczeniu montażu — nie na packshotcie.",
        "Ostrość na panelu czytnika lub na module płatności, tło rozmyte.",
        "Bez zaokrągleń na samym zdjęciu — promień 8 px nadaje kontener.",
      ],
    },
    {
      name: "Zdjęcie w kontekście (nagłówek, realizacja)",
      sample: "/img/case-mtp.jpg",
      rules: [
        "Kadr poziomy 16:9 lub 2:1, widoczny ciąg urządzeń i przestrzeń obiektu.",
        "Ludzie mogą być w kadrze, ale nieostrzy i nierozpoznawalni — komunikat dotyczy systemu, nie osoby.",
        "Światło naturalne, temperatura neutralna do lekko ciepłej. Bez filtrów i winiet.",
        "Zielona strzałka lub podświetlenie przejścia to nasz najmocniejszy motyw — warto po nie sięgać.",
      ],
    },
    {
      name: "Detal interakcji",
      sample: "/img/hero-main.jpg",
      rules: [
        "Zbliżenie na dłoń przykładającą bilet, kartę lub telefon do czytnika.",
        "Widoczny komunikat na wyświetlaczu — potwierdza, że system odpowiada.",
        "Kadr pionowy 4:5 lub 3:4, używany w nagłówku i w mediach społecznościowych.",
      ],
    },
  ],
  dontRules: [
    "Zdjęcia stockowe z innej branży — biurowe uściski dłoni, abstrakcyjne „technologie”.",
    "Wycinanie urządzenia z tła i kładzenie go na gradiencie.",
    "Rozpoznawalne twarze klientów bez zgody na wizerunek.",
    "Nakładanie pomarańczowego filtra na całe zdjęcie — akcent niesie interfejs, nie fotografia.",
  ],
  renders: {
    lead: "Wizualizacje 3D robimy dla urządzeń, których nie ma jeszcze w produkcji, oraz do dokumentacji montażowej.",
    rules: [
      "Render zawsze w tej samej perspektywie co zdjęcie tego urządzenia — inaczej karta produktu przestaje być porównywalna.",
      "Tło neutralne z palety SteelGrey, bez cieni rzucanych poza obrys.",
      "Materiały: stal szczotkowana, czarny mat, szkło. Pomarańcz tylko na elementach, które faktycznie są pomarańczowe.",
      "Render podpisujemy w CMS jako wizualizację — nie udajemy zdjęcia gotowego urządzenia.",
    ],
  },
};


/* ------------------------------------------------------------------ *
 * Nazewnictwo tokenów — cztery poziomy, zgodnie ze schematem
 * z brandbooka (Value → Primitive → Semantic → Component-specific).
 * ------------------------------------------------------------------ */

export const tokenTiers = [
  {
    tier: "Value",
    example: "#ed7c00",
    what: "Surowa wartość. Nie używamy jej bezpośrednio w kodzie — nigdy nie wpisujemy hexa w komponencie.",
  },
  {
    tier: "Primitive token",
    example: "orange/700",
    what: "Nazwa pozycji w skali. Mówi „który to odcień”, nie mówi „do czego służy”.",
  },
  {
    tier: "Semantic token",
    example: "surface/brand",
    what: "Rola w interfejsie: powierzchnia, tekst, obrys, ikona. To ten poziom zmieniamy przy zmianie motywu.",
  },
  {
    tier: "Component-specific token",
    example: "button/primary-background-hover",
    what: "Konkretne miejsce w konkretnym komponencie i jego stan. Powstaje tylko wtedy, gdy komponent potrzebuje wyjątku.",
  },
  {
    tier: "Component",
    example: "<Button variant=\"primary\" />",
    what: "Gotowy element. Nie zna wartości ani skali — zna wyłącznie swoje tokeny.",
  },
];

export const semanticTokens = [
  { name: "surface/page", primitive: "white", use: "Tło strony" },
  { name: "surface/subtle", primitive: "gray/50", use: "Tło sekcji wyróżnionej, tło pola formularza wyłączonego" },
  { name: "surface/brand", primitive: "orange/700", use: "Tło akcji głównej, aktywna kropka, wypełnienie wskaźnika" },
  { name: "surface/brand-subtle", primitive: "orange/50", use: "Podkład tagu i ikony korzyści" },
  { name: "surface/inverse", primitive: "gray/800", use: "Stopka, slajd prezentacji, panel ciemny" },
  { name: "text/primary", primitive: "gray/900", use: "Nagłówki" },
  { name: "text/secondary", primitive: "gray/600", use: "Tekst ciągły" },
  { name: "text/tertiary", primitive: "gray/400", use: "Podpisy, metadane, daty" },
  { name: "text/brand", primitive: "orange/700", use: "Akcent w nagłówku, link akcji" },
  { name: "text/on-brand", primitive: "white", use: "Tekst na pomarańczowym tle" },
  { name: "border/subtle", primitive: "gray/100", use: "Linie dzielące sekcje" },
  { name: "border/default", primitive: "gray/200", use: "Obrys pola formularza i karty" },
  { name: "border/brand", primitive: "orange/500", use: "Obrys przycisku głównego, focus" },
  { name: "icon/brand", primitive: "orange/700", use: "Ikony korzyści" },
  { name: "icon/default", primitive: "gray/600", use: "Ikony interfejsu" },
  { name: "status/success", primitive: "green/700", use: "Przejście otwarte, bilet poprawny" },
  { name: "status/warning", primitive: "yellow/700", use: "Tryb serwisowy" },
  { name: "status/error", primitive: "red/700", use: "Odmowa dostępu, awaria" },
];

/* ------------------------------------------------------------------ *
 * Struktura systemu — uproszczona mapa „Struktura marki” z brandbooka.
 * `state` mówi, ile z danej gałęzi jest już opisane w tym systemie.
 * ------------------------------------------------------------------ */

export type StructureNode = {
  label: string;
  state: "done" | "partial" | "todo";
  href?: string;
  children?: StructureNode[];
};

export const brandStructure: StructureNode = {
  label: "System identyfikacji wizualnej",
  state: "partial",
  children: [
    {
      label: "Wstęp",
      state: "done",
      href: "#wprowadzenie",
      children: [
        { label: "Do czego służy branding", state: "done" },
        { label: "Architektura marki", state: "done", href: "#marki" },
        { label: "Figma i jej zawartość", state: "done" },
      ],
    },
    {
      label: "Strategia",
      state: "partial",
      children: [
        { label: "Charakter usług", state: "done", href: "#ton" },
        { label: "Misja", state: "partial" },
        { label: "Segment docelowy", state: "done", href: "#ton" },
        { label: "Value", state: "partial" },
      ],
    },
    {
      label: "Tone of voice",
      state: "done",
      href: "#ton",
      children: [
        { label: "Do czego używamy ToV", state: "done" },
        { label: "Zasady (12 punktów)", state: "done" },
        { label: "Przykłady komunikatów", state: "done" },
      ],
    },
    {
      label: "Logo",
      state: "partial",
      href: "#marki",
      children: [
        { label: "Konstrukcja logotypu", state: "partial" },
        { label: "Sygnet", state: "todo" },
        { label: "Pole ochronne", state: "done" },
        { label: "Warianty (jasny / ciemny)", state: "done" },
        { label: "Zasady stosowania", state: "done" },
        { label: "Brand pattern", state: "todo" },
      ],
    },
    {
      label: "Kolor",
      state: "done",
      href: "#kolory",
      children: [
        { label: "Paleta podstawowa", state: "done" },
        { label: "Paleta uzupełniająca", state: "done" },
        { label: "Kolory funkcyjne", state: "done" },
        { label: "Kolor w typografii", state: "done", href: "#dostepnosc" },
        { label: "Kolor w grafikach informacyjnych", state: "done", href: "#dane" },
      ],
    },
    {
      label: "Typografia",
      state: "done",
      href: "#typografia",
      children: [
        { label: "Główny krój pisma", state: "done" },
        { label: "Skale i style tekstowe", state: "done" },
        { label: "Proporcje w praktyce", state: "done" },
        { label: "Znaki specjalne", state: "todo" },
      ],
    },
    {
      label: "Art direction",
      state: "done",
      href: "#fotografia",
      children: [
        { label: "Zasady kompozycji", state: "done" },
        { label: "Content z ludźmi", state: "done" },
        { label: "Sprzęt — wizualizacje", state: "done" },
        { label: "Fotografia realizacji", state: "done" },
      ],
    },
    {
      label: "Ilustracja",
      state: "todo",
      children: [
        { label: "Zasady ilustracji", state: "todo" },
        { label: "Do’s and don’ts", state: "todo" },
      ],
    },
    {
      label: "Ikonografia",
      state: "done",
      href: "#ikony",
      children: [
        { label: "Ikony brandingowe", state: "done" },
        { label: "Ikony do zastosowań produktowych", state: "done" },
        { label: "Piktogramy na urządzenia", state: "partial" },
      ],
    },
    {
      label: "Ekspresja",
      state: "partial",
      children: [
        { label: "Opis marki i emocji", state: "done", href: "#ton" },
        { label: "Przykłady zastosowań", state: "partial" },
      ],
    },
    {
      label: "Social media",
      state: "todo",
      children: [
        { label: "LinkedIn", state: "todo" },
        { label: "Facebook", state: "todo" },
        { label: "Web", state: "done", href: "#komponenty" },
      ],
    },
    {
      label: "Produkty fizyczne",
      state: "partial",
      children: [
        { label: "Akcydensy", state: "todo" },
        { label: "Karta produktu (A4)", state: "done", href: "#karta-produktu" },
        { label: "Billboard, neon", state: "todo" },
      ],
    },
    {
      label: "Produkty cyfrowe",
      state: "done",
      href: "#komponenty",
      children: [
        { label: "Design system — idea", state: "done", href: "#wprowadzenie" },
        { label: "Komponenty", state: "done", href: "#komponenty" },
        { label: "Prezentacje firmowe", state: "done", href: "#prezentacje" },
        { label: "Katalogi i pliki ofertowe", state: "partial", href: "#karta-produktu" },
      ],
    },
    {
      label: "Motion",
      state: "done",
      href: "#ruch",
      children: [
        { label: "Cel ruchu", state: "done" },
        { label: "Specyfikacja", state: "done" },
        { label: "Przykłady animacji", state: "partial" },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ *
 * Ikony brandowe — zestaw wyczyszczony z siatki konstrukcyjnej.
 * ------------------------------------------------------------------ */

export const brandIcons = [
  { file: "bilet", label: "Bilet" },
  { file: "sprawdzarka", label: "Sprawdzarka" },
  { file: "kolumna-parkingowa", label: "Kolumna parkingowa" },
  { file: "szlaban", label: "Szlaban" },
  { file: "parking", label: "Parking" },
  { file: "system-lpr", label: "System LPR" },
  { file: "samochod", label: "Samochód" },
  { file: "transit", label: "Transit" },
  { file: "logistyka", label: "Logistyka" },
  { file: "integracja", label: "Integracja systemowa" },
  { file: "diagnostyka", label: "Diagnostyka" },
  { file: "monitorowanie", label: "Monitorowanie i utrzymanie" },
  { file: "wsparcie-techniczne", label: "Wsparcie techniczne" },
  { file: "aktualizacje", label: "Aktualizacje" },
  { file: "szkolenia", label: "Szkolenia i konsultacje" },
  { file: "indywidualne-rozwiazania", label: "Indywidualne rozwiązania" },
  { file: "rozwiazania-mobilne", label: "Rozwiązania mobilne" },
  { file: "energooszczednosc", label: "Energooszczędność" },
  { file: "oferta", label: "Oferta" },
  { file: "realizacja", label: "Realizacja" },
  { file: "kontakt", label: "Kontakt" },
  { file: "rozmowa", label: "Rozmowa" },
  { file: "czas", label: "Czas" },
];

/** Kategorie piktogramów wyświetlanych na samych urządzeniach. */
export const pictograms = [
  "Bilet z drukarki",
  "Bilet do skanowania — kolumna",
  "Bilet do skanowania — sprawdzarka",
  "Naciśnięcie przycisku",
  "Ogólne — sprawdzarki",
  "Ogólne — parkingowe",
  "Ogólne — biletowe",
];

/* ------------------------------------------------------------------ *
 * Prezentacje firmowe i dane liczbowe
 * ------------------------------------------------------------------ */

export const presentations = {
  lead: "Slajd firmowy jest ciemny. Czerń gray-900 z ciepłą poświatą w rogu, biały tekst i jeden pomarańczowy akcent — liczba albo słowo kluczowe. Format 1920 × 1080.",
  anatomy: [
    { part: "Pasek nagłówka", spec: "Tytuł sekcji po lewej, rok i nazwa rozdziału po prawej, pod spodem linia 1 px w gray-600." },
    { part: "Tło", spec: "gray-900 (#050505) z radialnym rozświetleniem w orange-800 przy krawędzi — maks. 20% powierzchni." },
    { part: "Nagłówek slajdu", spec: "header/web/medium/700 (40/48) w bieli. Jedna myśl na slajd." },
    { part: "Akcent", spec: "Wyłącznie liczba lub jedno słowo w orange-700. Nigdy całe zdanie." },
    { part: "Stopka", spec: "Numer slajdu i „About us / 2025” w paragraph/xs/400, gray-400." },
  ],
  slides: [
    { name: "Okładka", what: "Logotyp w wersji jasnej, claim „Take a break. Everything is under control.”, rok." },
    { name: "O firmie", what: "Jeden akapit, maks. 40 słów. Od 2003 roku — data początku jest częścią wiarygodności." },
    { name: "W liczbach", what: "Siatka 3 × 2 kafli liczbowych. Zawsze parzysta liczba kafli." },
    { name: "Produkt", what: "Render urządzenia po prawej, lista funkcji po lewej z ikonami brandowymi 24 px." },
    { name: "Realizacja", what: "Zdjęcie na całej szerokości, nazwa obiektu i lista wdrożonych urządzeń w tagach." },
    { name: "Kontakt", what: "Dane kontaktowe, logotyp, jedno wezwanie do działania." },
  ],
  rules: [
    { ok: true, text: "Jedna myśl na slajd. Jeśli potrzebujesz dwóch — zrób dwa slajdy." },
    { ok: false, text: "Pomarańczowy akapit. Akcent to liczba albo słowo, nie zdanie." },
    { ok: true, text: "Liczby zawsze z jednostką i kontekstem („2 500 000/rok”, nie „2 500 000”)." },
    { ok: false, text: "Więcej niż jedno zdjęcie na slajdzie z danymi — konkurują o uwagę." },
  ],
};

export const dataViz = {
  lead: "Dane liczbowe pokazujemy tak samo w prezentacji, na stronie i w panelu. Kafel to trzy linie: etykieta wprowadzająca, liczba w pomarańczu, opis. Wykresy trzymają się biblioteki IBM Data Visualization, z której korzysta brandbook — stąd pojedyncza linia w kolorze marki i wypełnienie gradientem.",
  tiles: [
    { label: "In Poland", value: "58%", description: "top-tier league stadiums" },
    { label: "Over", value: "100", description: "satisfied clients and projects" },
    { label: "More than", value: "3 000", description: "installations of various devices" },
    { label: "Sold over", value: "200/rok", description: "ticket scanners each year" },
    { label: "More than", value: "1 200", description: "ticket scanners installations" },
    { label: "About", value: "2 500 000/rok", description: "people passing through our turnstiles" },
  ],
  rules: [
    "Liczba to jedyny element w pomarańczu — etykieta i opis zostają w bieli albo szarości.",
    "Jednostka jest częścią liczby („58%”, „200/rok”), nie osobnym wierszem.",
    "Separator tysięcy to spacja nierozdzielająca, nie przecinek — polska typografia.",
    "Wykres jednoserii: linia 1,5 px w orange-700, wypełnienie gradientem do przezroczystości.",
    "Wykres wieloserii: pomarańcz dla serii wiodącej, SteelBlue dla porównawczej. Nigdy dwa odcienie pomarańczu.",
    "Do liczby zawsze dopisujemy okres, którego dotyczy — inaczej dane starzeją się w ciszy.",
  ],
};

/* ------------------------------------------------------------------ *
 * Karta produktu — A4, materiał ofertowy i katalogowy.
 * ------------------------------------------------------------------ */

export const productSheet = {
  lead: "Karta produktu to jednostronicowy A4 wysyłany z ofertą i drukowany do katalogu. Jeden układ dla wszystkich urządzeń — dzięki temu handlowiec składa ofertę z gotowych kart, a klient porównuje urządzenia bez wysiłku.",
  anatomy: [
    { part: "Nagłówek", spec: "Logotyp marki właściwej (Sport Data albo SD Park) w lewym górnym rogu, 32 mm szerokości. Nazwa urządzenia w header/web/small/700." },
    { part: "Wizualizacja", spec: "Render albo zdjęcie urządzenia na jasnym, chłodnym tle (SteelGrey-25 → biel). Urządzenie zajmuje 55–65% wysokości strony." },
    { part: "Opis", spec: "Maks. 40 słów, paragraph/s/400. Jedno zdanie o funkcji, jedno o korzyści." },
    { part: "Specyfikacja", spec: "Tabela par nazwa–wartość, maks. 8 wierszy. Nazwa w gray-500, wartość w gray-900." },
    { part: "Zastosowania", spec: "Tagi typów obiektów — te same, których używamy na stronie." },
    { part: "Stopka", spec: "Dane kontaktowe, adres strony, numer katalogowy i data wersji karty." },
  ],
  rules: [
    { ok: true, text: "Jedno urządzenie na kartę. Warianty (np. wjazdowa/wyjazdowa) to osobne karty z tym samym układem." },
    { ok: false, text: "Mieszanie renderu i zdjęcia w jednej karcie — perspektywa i światło się nie zgodzą." },
    { ok: true, text: "Numer katalogowy i data wersji w stopce — karta bez wersji zaczyna żyć własnym życiem." },
    { ok: false, text: "Specyfikacja dłuższa niż 8 wierszy. Resztę parametrów przenosimy do dokumentacji technicznej." },
  ],
  specExample: [
    { name: "Wysokość", value: "1 200 mm" },
    { name: "Odczyt", value: "kod kreskowy, QR, RFID 13,56 MHz" },
    { name: "Płatność", value: "gotówka, karta zbliżeniowa, BLIK" },
    { name: "Zasilanie", value: "230 V AC / PoE 802.3af" },
    { name: "Temperatura pracy", value: "−20 °C do +55 °C" },
    { name: "Obudowa", value: "stal nierdzewna szczotkowana, IP54" },
    { name: "Integracja", value: "TicketAPI, LPR, szlaban" },
    { name: "Gwarancja", value: "24 miesiące, serwis 48 h" },
  ],
};

/* ------------------------------------------------------------------ *
 * Inwentarz komponentów — stan pokrycia.
 * ------------------------------------------------------------------ */

export type InventoryState = "done" | "partial" | "todo";

export const inventory: { group: string; items: { name: string; state: InventoryState; where?: string }[] }[] = [
  {
    group: "Podstawy",
    items: [
      { name: "Ikony", state: "done", where: "#ikony" },
      { name: "Przyciski (główny, drugorzędny, link, stan wyłączony)", state: "done", where: "#komponenty" },
      { name: "Powiadomienia (4 statusy)", state: "done", where: "#komponenty" },
      { name: "Alerty (okno potwierdzenia)", state: "done", where: "#komponenty" },
      { name: "Hasztagi / tagi", state: "done", where: "#komponenty" },
      { name: "Avatar w kilku rozmiarach", state: "done", where: "#komponenty" },
    ],
  },
  {
    group: "Formularze",
    items: [
      { name: "Inputy", state: "done", where: "#komponenty" },
      { name: "Checkbox", state: "done", where: "#komponenty" },
      { name: "Radio button", state: "done", where: "#komponenty" },
      { name: "Upload plików", state: "done", where: "#komponenty" },
      { name: "Kalendarz", state: "done", where: "#komponenty" },
      { name: "Wybór godziny", state: "done", where: "#komponenty" },
    ],
  },
  {
    group: "Karty",
    items: [
      { name: "Karta główna", state: "done", where: "#komponenty" },
      { name: "Karta podrzędna / kategorii", state: "done", where: "#komponenty" },
      { name: "Karta z wyborem konta", state: "done", where: "#komponenty" },
      { name: "Karta produktu (A4, ofertowa)", state: "done", where: "#karta-produktu" },
      { name: "Karta wydarzenia / realizacji", state: "done", where: "#komponenty" },
      { name: "Karta z wyborem planu", state: "todo", where: undefined },
    ],
  },
  {
    group: "Nawigacja i okna",
    items: [
      { name: "Taby", state: "done", where: "#komponenty" },
      { name: "Menu kontekstowe", state: "done", where: "#komponenty" },
      { name: "Paginacja (numery i kropki)", state: "done", where: "#komponenty" },
      { name: "Modal — dodawanie", state: "done", where: "#komponenty" },
      { name: "Modal — udostępnianie", state: "done", where: "#komponenty" },
      { name: "Modal — samouczek", state: "done", where: "#komponenty" },
      { name: "Arkusz wyjeżdżający od dołu", state: "done", where: "#komponenty" },
      { name: "Dolne menu aplikacji", state: "todo" },
    ],
  },
  {
    group: "Treść",
    items: [
      { name: "Zdjęcia — kierunek i kadry", state: "done", where: "#fotografia" },
      { name: "Wizualizacje produktów", state: "done", where: "#fotografia" },
      { name: "Sposób pokazywania danych liczbowych", state: "done", where: "#dane" },
      { name: "Prezentacje firmowe", state: "done", where: "#prezentacje" },
      { name: "Piktogramy na urządzenia", state: "partial", where: "#ikony" },
      { name: "Ilustracje", state: "todo" },
      { name: "Akcydensy (papier, teczka, ubrania)", state: "todo" },
      { name: "Social media — szablony", state: "todo" },
    ],
  },
];

export const sections = [
  { id: "wprowadzenie", label: "Wprowadzenie" },
  { id: "inwentarz", label: "Inwentarz" },
  { id: "struktura", label: "Struktura systemu" },
  { id: "marki", label: "Marki i logotypy" },
  { id: "ton", label: "Ton komunikacji" },
  { id: "kolory", label: "Kolory" },
  { id: "nazewnictwo", label: "Nazewnictwo tokenów" },
  { id: "typografia", label: "Typografia" },
  { id: "siatka", label: "Siatka i odstępy" },
  { id: "elevation", label: "Elevation" },
  { id: "ikony", label: "Ikony" },
  { id: "ruch", label: "Ruch" },
  { id: "fotografia", label: "Fotografia" },
  { id: "dane", label: "Dane liczbowe" },
  { id: "komponenty", label: "Komponenty" },
  { id: "karta-produktu", label: "Karta produktu" },
  { id: "prezentacje", label: "Prezentacje" },
  { id: "wzorce", label: "Wzorce" },
  { id: "dostepnosc", label: "Dostępność" },
  { id: "tokeny", label: "Tokeny w kodzie" },
];
