# Sport Data — strona i design system

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. Implementacja makiety
**WEB_SD** z Figmy, mobile-first, plus strona design systemu dla marek
**Sport Data** i **SD Park**.

## Podgląd online

**https://agalapinska.github.io/sd-design-system/design-system/**

Strona jedzie na GitHub Pages z workflow `.github/workflows/deploy.yml` — każdy
push na `main` przebudowuje eksport statyczny. Repozytorium jest publiczne
(Pages na darmowym koncie inaczej nie działa), ale sama strona jest wyłączona
z indeksowania: `robots.txt` blokuje roboty, a każda podstrona ma
`<meta name="robots" content="noindex, nofollow">`. To materiał roboczy — kto ma
link, ten wejdzie, ale w wyszukiwarce się nie pojawi.

## Uruchomienie

```bash
npm run dev
```

Strona główna: `http://localhost:3000` · Design system: `http://localhost:3000/design-system`
· Tracker finansów: `http://localhost:3000/portfel`

Build produkcyjny pod Pages (z prefiksem ścieżki) odtworzysz lokalnie tak:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/sd-design-system npm run build
```

Wynik ląduje w `out/`. `next/image` nie dokleja `basePath` do plików z `public/`,
dlatego prefiks dodaje własny loader — `src/lib/image-loader.ts`.

## Struktura

```
src/
  app/
    layout.tsx              # html/body, fonty (Roboto, Inter), metadane
    globals.css             # tokeny @theme + utilities container-page / section-y
    (site)/                 # publiczna strona: Navbar + treść + Footer
      layout.tsx
      page.tsx              # strona główna — 8 sekcji
    design-system/          # dokumentacja systemu (noindex)
      layout.tsx
      page.tsx
    portfel/                # prywatny tracker finansów (noindex)
      layout.tsx
      page.tsx
  components/
    layout/                 # Navbar, Footer
    sections/               # Hero, ClientLogos, Features, Portfolio, StatCard,
                            # Products, Testimonials, Faq, BlogTeaser
    ui/                     # Button, Tag, ArrowLink, form (Field/Input/Textarea/
                            # Select/Checkbox/Radio), Notification, StatusBadge,
                            # Accordion, Tabs, Modal (default/alert/sheet),
                            # ContextMenu, Upload, Calendar + TimePicker,
                            # navigation (Breadcrumbs/Pagination/SpecTable),
                            # cards (MainCard/AccountCard/StatTile/Sparkline/Redline)
    ds/                     # DsShell, BrandStructure, ComponentDemos, prymitywy
    portfel/                # tracker: zakładki, wykresy (recharts), ostrzeżenie o progu
  lib/
    portfel/                # model danych, obliczenia, zapis w localStorage
  content/
    site.ts                 # nawigacja, dane kontaktowe, stopka
    home.ts                 # treść strony głównej (docelowo z CMS)
    design-system.ts        # tokeny: kolory, typografia, siatka, elevation
public/img/                 # assety wyeksportowane z Figmy
public/img/icons/           # 23 ikony brandowe (po czyszczeniu)
scripts/clean-icons.py      # usuwa siatkę konstrukcyjną z eksportów ikon
```

## Prywatny tracker finansów — `/portfel`

Osobne narzędzie doklejone do tego repozytorium, niepowiązane z treścią strony:
portfel inwestycyjny, konta oszczędnościowe, kredyty i raty, opłaty stałe,
budżet domowy, podatek giełdowy (PIT-38) i symulacja rocznego PIT według skali.

Co liczy:

- **Portfel** — wycena metodą średniego kosztu, alokacja vs cele, rebalancing.
- **Oszczędności** — odsetki z kapitalizacją i podatkiem Belki, prognoza na 12
  miesięcy, przypomnienie o kończącej się promocji.
- **Zobowiązania** — harmonogram kredytu (podział raty na odsetki i kapitał,
  liczba rat do końca, wpływ nadpłaty), raty 0%, leasingi, opłaty cykliczne.
- **Budżet** — plan vs rzeczywistość w miesiącu, stopa oszczędności, wczytanie
  opłat stałych i rat z definicji globalnych jednym kliknięciem.
- **PIT roczny** — skala 12/32% z kwotą zmniejszającą, ulga dla młodych, ulga
  prorodzinna, danina solidarnościowa oraz porównanie rozliczenia osobnego
  i wspólnego z małżonkiem.
- **Ostrzeżenie o drugim progu** — pasek na dashboardzie, w budżecie i w PIT,
  z kwotą nadwyżki ponad 120 000 zł i podatkiem, który ta nadwyżka kosztuje.

Dane siedzą wyłącznie w `localStorage` przeglądarki — strona jest eksportem
statycznym, więc nie ma dokąd ich wysłać. Nie synchronizują się między
urządzeniami; kopię robi się przyciskiem „Kopia (JSON)” w nagłówku. Strona ma
`noindex` i nie jest podlinkowana z nawigacji, ale adres jest publiczny: kto zna
link, ten wejdzie (zobaczy pustą aplikację, bo dane są po stronie przeglądarki).

Wyliczenia podatkowe odpowiadają stanowi na 2025/2026 i są pomocnicze, nie są
poradą podatkową.

## Źródła projektowe

| Co | Gdzie |
| --- | --- |
| Makieta strony | Figma `WEB_SD` — `Eac6vCoNUrtCNHPYk1jxKj`, sekcja „strona główna” → frame `home` (`367:1111`) |
| Tokeny marki | Figma `SD: Brand system` — `BgAlcJRq30PJKjJLfehJRY`, kolekcja zmiennych `SportData` + style tekstowe |
| SD Park | logotyp z brandbooka (`755:739`); wersja na ciemne tło wygenerowana przez podmianę wordmarku na `#fbfbfb` — tak jak w brandbooku |
| Ton, ikony, fotografia | strony „Brand voice” (`101:9`), „Ikony” (`1:21`), „Fotografia” (`1:23`) w pliku `SD_Brand system 2025` — `mDHG5HLRBIJbjxijWH7EH1` |
| Prezentacje i dane | sekcja `5650:5679` oraz strona „Wizualizacja danych” (`1:30`) |
| Karta produktu | strona „Karty produktów” (`1:38`), format A4 595 × 842 |
| Nazewnictwo tokenów | schemat `619:901` w pliku `SD: Brand system` |

Assety pobrano jako eksporty węzłów (`download_assets`) i przekonwertowano do
JPEG tam, gdzie to zdjęcia — katalog `public/img` waży ok. 1,8 MB.

## Tokeny

Wszystkie tokeny żyją w bloku `@theme` w `src/app/globals.css`, dzięki czemu
nazwa zmiennej z Figmy prowadzi wprost do klasy Tailwinda:

| Figma | CSS | Klasa |
| --- | --- | --- |
| `color/brand/main/orange-700-brand` | `--color-brand-700` | `bg-brand-700` |
| `color/neutral/gray-600` | `--color-gray-600` | `text-gray-600` |
| `color/brand/main/orange-50` | `--color-brand-50` | `bg-brand-50` |

System ma **jeden akcent** — pomarańcz `#ed7c00` z podkreślenia w logotypie.
Ten sam kolor jest w pliku logotypu Sport Data i SD Park, więc marki nie mają
osobnych motywów. Wartości `--brand--orange: #ff9119` i pokrewne, zastane
w CSS sdpark.pl, są rozjazdem do podmiany — lista jest w sekcji „Marki
i logotypy” na stronie design systemu.

## Podejście responsywne

Style bazowe są mobilne, warianty dokładamy w górę: `sm` 640 · `md` 768 ·
`lg` 1024 · `xl` 1280. Kontener (`container-page`) rośnie z 16 px do 64 px
marginesu przy maksymalnej szerokości 1440 px — czyli docelowej szerokości
makiety. Typografia idzie parami: skala `header/mobile` jest domyślna,
`header/web` włącza się od `lg`.

## Uwagi z makiety uwzględnione w kodzie

- W navbarze docelowo dojdzie wyszukiwarka, przełącznik języka i rozwijane menu
  — struktura `navLinks` przyjmuje już pole `children`.
- Tagi produktów są powiązane z konkretnym modelem urządzenia, dlatego `Tag`
  przyjmuje opcjonalny `href`.
- Opinie linkują do wpisu w Google; gdy brakuje zdjęcia lub stanowiska, wiersz
  autora się nie renderuje.
- Licznik statystyk („2.3 → 2.4 → 2.5”) rozwija się po wejściu w widok, a przy
  `prefers-reduced-motion` pokazuje od razu wartość docelową.

## Ikony

Eksport ikony z brandbooka zawiera siatkę konstrukcyjną (niebieskie i czerwone
prowadnice), przez którą rysunek jest nieczytelny. Po pobraniu przepuszczamy
pliki przez skrypt:

```bash
python3 scripts/clean-icons.py public/img/icons
```

Skrypt usuwa grupę `App Icon Grid`, podkład i prowadnice, a wszystkie odcienie
pomarańczu sprowadza do `#ED7C00`. Ikona bez rysunku po czyszczeniu (czyli taka,
która w źródle była samą siatką) nie trafia do zestawu.

## Do zrobienia

- Podstrony z sekcji CMS w Figmie: produkty, produkt, usługa, blog, wpis,
  realizacje, o nas, kontakt, polityka prywatności, centrum pomocy.
- Podpięcie CMS-a pod `src/content`.
- Podmiana zastanych kolorów na sdpark.pl na tokeny systemowe (lista rozjazdów
  jest na `/design-system`).
