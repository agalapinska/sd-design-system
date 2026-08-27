/**
 * Treść strony głównej — przepisana 1:1 z makiety WEB_SD (sekcja „strona główna” → frame „home”).
 * Docelowo te dane pochodzić będą z CMS-u (w Figmie jest osobna sekcja „CMS”),
 * dlatego trzymamy je poza komponentami.
 */

export const hero = {
  euBadge: {
    src: "/img/logo-eu.png",
    alt: "Unia Europejska",
    width: 162,
    height: 34,
  },
  headline: {
    before: "Tworzymy kompleksowy system ",
    highlight: "kontroli dostępu",
    after: " dla Twojego bezpieczeństwa",
  },
  lead: "Ułatwiamy dostęp do kontroli dostępu poprzez systemowe rozwiązania, łącząc urządzenia i jeden zoptymalizowany system, z którego można zarządzać wieloma obiektami.",
  images: [
    { src: "/img/hero-main.jpg", alt: "Weryfikacja biletu na czytniku Sport Data" },
    { src: "/img/hero-side-1.jpg", alt: "Kolumna parkingowa na terenie zakładu" },
    { src: "/img/hero-side-2.jpg", alt: "Obsługa systemu kontroli dostępu z telefonu" },
  ],
};

export const clients = {
  lead: "Dołącz do największych\nrealizacji w Polsce",
  logos: [
    {
      alt: "Targi Kielce",
      layers: ["/img/client-tk-1.svg", "/img/client-tk-2.svg", "/img/client-tk-3.svg"],
      width: 178,
      height: 40,
    },
    { alt: "Grupa MTP", src: "/img/client-mtp.svg", width: 88, height: 40 },
    { alt: "Polsat Plus Arena Gdańsk", src: "/img/client-polsat.png", width: 203, height: 37 },
    { alt: "CityFit", src: "/img/client-cityfit.png", width: 128, height: 64 },
    { alt: "Muzeum II Wojny Światowej", src: "/img/client-mww.png", width: 80, height: 80 },
  ],
};

export const features = {
  title: {
    parts: [
      { text: "Łączymy", accent: true },
      { text: " rozwiązania hardware i software w jeden, " },
      { text: "spójny system", accent: true },
      { text: "." },
    ],
  },
  lead: "Przez ponad 20 lat obecności na rynku, wypracowaliśmy unikalny model działania, który pozwala na skrojenie naszej oferty na miarę potrzeb klientów z różnorodnych branż.",
  items: [
    {
      icon: "/img/icon-personalizacja.svg",
      title: "Personalizacja produktu",
      text: "Od kształtu po malowanie - dajemy możliwość pełnej personalizacji produktów.",
    },
    {
      icon: "/img/icon-elastyczne.svg",
      title: "Elastyczne rozwiązania",
      text: "Dostosowujemy system i rozwiązania do obiektu, a nie odwrotnie.",
    },
    {
      icon: "/img/icon-indywidualne.svg",
      title: "Indywidualne podejście",
      text: "Tylko to, czego naprawdę potrzebujesz — bez zbędnych kosztów.",
    },
    {
      icon: "/img/icon-aktualizacje.svg",
      title: "Aktualizacje i wsparcie systemu",
      text: "Bezpieczeństwo jest dla nas najważniejsze dlatego oferujemy stałe wsparcie.",
    },
  ],
};

export const portfolio = {
  title: "Wybrane realizacje dla naszych klientów.",
  lead: "Modułowa budowa oraz duże możliwości konfiguracyjne systemu pozwalają dostosować go do potrzeb każdego obiektu, niezależnie od jego wielkości, funkcji i oczekiwań jego użytkownika. Dzięki temu system świetnie sprawdza się na różnego rodzaju obiektach.",
  stats: [
    {
      /** Licznik „przewijający się” do wartości docelowej — jak w makiecie (2.3 → 2.4 → 2.5). */
      steps: ["2.3", "2.4", "2.5"],
      text: "Liczba osób, która skorzystała\nz naszych urządzeń w tym roku",
      unit: "milionów",
    },
    {
      steps: ["56", "57", "58"],
      text: "Większość polskich stadionów\nligowych korzysta z naszych usług",
      unit: "procent",
    },
  ],
  cases: [
    {
      href: "/realizacje/miedzynarodowe-targi-poznanskie",
      image: "/img/case-mtp.jpg",
      imageAlt: "Bramki kontroli dostępu na Międzynarodowych Targach Poznańskich",
      title: "Międzynarodowe Targi Poznańskie",
      subtitle: "Obsługiwane wydarzenia",
      text: "między innymi: Pyrkon, Cavaliada (Międzynarodowe Zawody Jeździeckie), EnergyON Summit, Securex i wiele konferencji branżowych z każdej możliwej branży",
      tags: [
        "Kolumna parkingowa TP6",
        "Kolumny parkingowe TIR",
        "Czytnik modulo6 lite",
        "Sprawdzarka modulo6",
        "Dwustronna Sprawdzarka",
        "Projekty personalizowane",
        "TicketAPI",
        "Palmtopy",
        "Płatność gotówką",
        "Płatność kartą",
        "Szlabany parkingowe",
        "Depozytor",
        "Biletomat",
        "Smartphoto",
        "Selfpos",
      ],
    },
    {
      href: "/realizacje/targi-kielce",
      image: "/img/case-kielce.jpg",
      imageAlt: "Kołowroty z czytnikami biletów w Targach Kielce",
      title: "Targi Kielce",
      subtitle: "Obsługiwane wydarzenia",
      text: "między innymi: Dach forum, Międzynarodowy Salon Przemysłu Obronnego MSPO i wiele konferencji branżowych z każdej możliwej branży",
      tags: [
        "Kolumna parkingowa TP6",
        "Kolumny parkingowe TIR",
        "Czytnik modulo6 lite",
        "Sprawdzarka modulo6",
        "Projekty personalizowane",
        "TicketAPI",
        "Palmtopy",
        "Płatność gotówką",
        "Płatność kartą",
        "Szlabany parkingowe",
        "Depozytor",
        "Biletomat",
        "Smartphoto",
        "Selfpos",
      ],
    },
  ],
  cta: { label: "Zobacz wszystkie wpisy", href: "/realizacje" },
};

export const products = {
  title: "Oferta urządzeń",
  lead: "Kontrola dostępu automatyzuje ruch osób, jednocześnie dbając o ich bezpieczeństwo podczas wchodzenia i wychodzenia z obiektu.",
  cta: { label: "Zobacz wszystkie urządzenia", href: "/produkty" },
  items: [
    {
      href: "/produkty/sprawdzarka-biletowa",
      image: "/img/product-sprawdzarka.jpg",
      title: "Sprawdzarka biletowa",
      text: [
        { text: "Nasze sprawdzarki obsługują na obiektach rocznie " },
        { text: "ponad 2.5 mln osób", strong: true },
        { text: "." },
      ],
      tags: ["Stadion", "Hala sportowa", "Hala targowa", "ZOO", "Obiekt turystyczny"],
    },
    {
      href: "/produkty/automat-biletowy",
      image: "/img/product-automat.jpg",
      title: "Automat biletowy",
      text: [
        { text: "Szerokie możliwości personalizacji i modułowa budowa pozwala na ciągłe " },
        { text: "wprowadzanie zmian", strong: true },
        { text: "." },
      ],
      tags: ["Muzeum", "Teatr", "Hala targowa", "Parking", "Centrum handlowe", "Biurowiec"],
    },
    {
      href: "/produkty/czytniki-biletowe",
      image: "/img/product-czytniki.jpg",
      title: "Czytniki biletowe",
      text: [
        { text: "Wszechstronność w małym opakowaniu - " },
        { text: "najważniejsze funkcje", strong: true },
        { text: " w kompaktowej formie." },
      ],
      tags: [
        "Muzeum",
        "Biuro",
        "Hala targowa",
        "Hale produkcyjne",
        "Szkoły i biblioteki",
        "Przestrzeń konferencyjna",
      ],
    },
    {
      href: "/produkty/kolumna-parkingowa",
      image: "/img/product-kolumna.jpg",
      title: "Kolumna parkingowa",
      text: [
        { text: "Przyspiesza wjazd i wyjazd pojazdów na teren i umożliwia " },
        { text: "pobranie opłaty", strong: true },
        { text: "." },
      ],
      tags: ["Parking biurowy", "Parking płatny", "Parking strzeżony", "Parking prywatny"],
    },
    {
      href: "/produkty/depozytory",
      image: "/img/product-depozytory.jpg",
      title: "Depozytory",
      text: [
        {
          text: "Zostawienie bagaży w bezpiecznym miejscu zwiększa komfort wszystkich uczestników wydarzenia.",
        },
      ],
      tags: [
        "Muzeum",
        "Teatr",
        "Hala targowa",
        "Parking",
        "Dworzec",
        "Centrum handlowe",
        "Przechowanie paczek",
      ],
    },
    {
      href: "/produkty/kolowroty",
      image: "/img/product-kolowroty.jpg",
      title: "Kołowroty",
      text: [
        {
          text: "Regulują przepływ ruchu. W zależności od potrzeb warto wziąć pod uwagę kołowroty niskie, wysokie lub śluzę.",
        },
      ],
      tags: [
        "Muzeum",
        "Biuro",
        "Hala targowa",
        "Hale produkcyjne",
        "Szkoły i biblioteki",
        "Przestrzeń konferencyjna",
        "ZOO",
        "Obiekt turystyczny",
      ],
    },
    {
      href: "/produkty/sygnalizatory",
      image: "/img/product-sygnalizatory.jpg",
      title: "Sygnalizatory",
      text: [
        {
          text: "Sygnalizatory przekazują informacje o statusie biletu oraz wspierają pracę ochrony i obsługi poprzez czytelne, konfigurowalne komunikaty.",
        },
      ],
      tags: [
        "Muzeum",
        "Biuro",
        "Hala targowa",
        "Hale produkcyjne",
        "Szkoły i biblioteki",
        "Przestrzeń konferencyjna",
        "ZOO",
        "Obiekt turystyczny",
      ],
    },
    {
      href: "/produkty/systemy-lpr",
      image: "/img/product-lpr.jpg",
      title: "Systemy LPR",
      text: [
        {
          text: "Odczytywanie tablic rejestracyjnych redukuje kolejki samochodów do wjazdu i zużycie energii systemów.",
        },
      ],
      tags: [
        "Parking biurowy",
        "Parking płatny",
        "Parking strzeżony",
        "Parking prywatny",
        "ZOO",
        "Obiekt turystyczny",
      ],
    },
  ],
};

export const testimonials = {
  title: "Opinie naszych klientów",
  lead: "Poznaj historie i doświadczenia naszych klientów.",
  items: [
    {
      rating: 5,
      quote:
        "Świetna firma zajmująca się sprawdzarkami, skanerami, bramkami i wieloma innymi rzeczami, które montuje na stadionach, obiektach sportowych, muzeach innych miejscach, gdzie takie usługi są potrzebne. Profesjonalni i doświadczeni ludzie, którzy znają się na rzeczy. Wiele firm, znajdujących się kilkaset kilometrów od Sportdaty, korzysta z usług, bo wiedzą, że nie zawiodą się na niej.",
      author: "Filip Ordakowski",
      avatar: "/img/avatar-filip.png",
      href: "https://www.google.com/maps",
    },
    {
      rating: 5,
      quote:
        "Kompleksowa obsługa od projektu po montaż i serwis. Wdrożenie na obiekcie przebiegło zgodnie z harmonogramem, a wsparcie po uruchomieniu działa bez zarzutu.",
      author: "Anna Kowalska",
      role: "Kierowniczka obiektu, Hala Widowiskowa",
      href: "https://www.google.com/maps",
    },
    {
      rating: 5,
      quote:
        "System kontroli dostępu skrócił kolejki przy wejściu i dał nam realne dane o frekwencji. Konfiguracja pod nasze potrzeby okazała się bardzo elastyczna.",
      author: "Marek Nowak",
      role: "Dyrektor operacyjny, Centrum Targowe",
      href: "https://www.google.com/maps",
    },
  ],
};

export const faq = {
  title: "FAQ",
  lead: "Kontrola dostępu jest bardzo ważną inwestycją w biznes. Wychodząc na przeciw potrzebom optymalizacji czasu naszych klientów odpowiadamy na najczęściej zadawane pytania już teraz.",
  items: [
    {
      question: "Ile to kosztuje?",
      answer:
        "Wykonując nawet wstępną wycenę projektu trzeba wziąć pod uwagę różne czynniki takie jak lokalizacje budynku względem lokalizacji urządzeń lub źródła prądu. Wszystko wpływa na końcowy koszt takiej realizacji, dlatego każdy proces zaczynamy od rozmowy z naszym specjalistą i wizji lokalnej jeżeli jest taka potrzeba.",
    },
    {
      question: "Do czego służy czytnik?",
      answer:
        "Czytnik służy do zeskanowania i zweryfikowania kodu kreskowego lub Qr. Nasze urządzenia wyposażone są dodatkowo w rozwiązania, które umożliwiają odczytanie karty RFID. Jeżeli kod lub karta jest poprawna to system odnotowuje to i umożliwia danej osobie wejście lub przejazd.",
    },
    {
      question: "Jak korzystać z systemu?",
      answer:
        "Po wykonaniu całej instalacji i montażu urządzeń przechodzimy z klientem przez proces szkolenia. Wszystkie możliwe analizy i kontrola urządzeń jest dostępna z panelu aplikacji TicketAPI. Dzięki temu można kontrolować dostęp nawet za pomocą telefonu. A w dodatku, nasi specjaliści są zawsze dostępni żeby pomóc.",
    },
    {
      question: "Dlaczego kontrola dostępu generuje oszczędność?",
      answer:
        "Inteligentna kontrola dostępu to nie tylko kwestia bezpieczeństwa — to realne oszczędności operacyjne. Automatyzując wejścia i wyjścia, eliminujesz konieczność stałej obecności personelu przy drzwiach, bramach czy wjazdach. Minimalizujesz też ryzyko nieautoryzowanego korzystania z obiektów, co przekłada się na niższe koszty związane z utrzymaniem, serwisem czy stratami. Dodatkowo, systemy kontroli dostępu dostarczają precyzyjnych danych o wykorzystaniu obiektu, co pozwala optymalizować harmonogramy, zużycie energii i zasoby — wszystko to wpływa bezpośrednio na budżet.",
    },
    {
      question: "Czy wykonujecie projekty instalacji?",
      answer:
        "Tak. Od ponad 20 lat kompleksowo wdrażamy systemy kontroli dostępu, automatyki i zarządzania wejściami na obiektach sportowych i komercyjnych. Jesteśmy partnerem w całym procesie — od doboru rozwiązań, przez projekt techniczny, aż po montaż i serwis. Nie projektujemy instalacji budowlanych w klasycznym rozumieniu, ale ściśle współpracujemy z branżowymi specjalistami, zapewniając pełną integrację systemu z infrastrukturą obiektu.",
    },
    {
      question: "Czy realizujecie projekty na zamówienie?",
      answer:
        "Tak, specjalizujemy się w rozwiązaniach “szytych na miarę”. Każdy projekt dopasowujemy do specyfiki obiektu, potrzeb klienta i oczekiwań użytkowników. Nasze systemy kontroli dostępu i zarządzania obiektem są w pełni personalizowane — zarówno pod względem funkcjonalnym, jak i technicznym.",
    },
  ],
};

export const blog = {
  title: "Przeczytaj najnowsze artykuły",
  lead: "Znajdziesz tu inspiracje, wiedzę i praktyczne wskazówki.",
  cta: { label: "Zobacz wszystkie wpisy", href: "/blog" },
  posts: [
    {
      href: "/blog/jak-nie-utknac-w-kolejce",
      image: "/img/blog-1.jpg",
      imageAlt: "Kolejka przy wejściu na wydarzenie",
      date: "2025-06-02",
      dateLabel: "02 jun 2025",
      title: "Jak nie utknąć w kolejce spiesząc się na wydarzenie?",
      excerpt:
        "Chcesz uniknąć kolejek i wejść na mecz bez stresu? Sprawdź, jak przygotować bilet i zadbać o szczegóły, by system przepuścił Cię bez problemów.",
    },
    {
      href: "/blog/kontrola-czasu-pracy",
      image: "/img/blog-2.jpg",
      imageAlt: "Czytnik kart przy wejściu do biura",
      date: "2025-06-02",
      dateLabel: "02 jun 2025",
      title: "Kontrola czasu pracy - czy to inwestycja przynosząca oszczędność?",
      excerpt:
        "Elastyczny czas pracy bez stresu – karta dostępu pozwala kontrolować godziny i zachować swobodę, dając wygodę obu stronom.",
    },
    {
      href: "/blog/nowe-przepisy-dostepnosci",
      image: "/img/blog-3.jpg",
      imageAlt: "Wejście na stadion z bramkami kontroli dostępu",
      date: "2025-06-02",
      dateLabel: "02 jun 2025",
      title: "Nowe przepisy dostępności - w jaki sposób stadiony mogą się przygotować?",
      excerpt:
        "Elastyczny czas pracy bez stresu – karta dostępu pozwala kontrolować godziny i zachować swobodę, dając wygodę obu stronom.",
    },
  ],
};
