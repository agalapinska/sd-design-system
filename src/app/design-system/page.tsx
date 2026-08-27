import Image from "next/image";
import DsShell from "@/components/ds/DsShell";
import BrandStructure from "@/components/ds/BrandStructure";
import {
  AccountDemo,
  ContextMenuDemo,
  ModalDemos,
  SchedulingDemo,
  UploadDemo,
} from "@/components/ds/ComponentDemos";
import {
  CodeBlock,
  ColorScale,
  DoDont,
  Preview,
  Section,
  SubHeading,
  Token,
  TypeTable,
} from "@/components/ds/primitives";
import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import ArrowLink from "@/components/ui/ArrowLink";
import Notification from "@/components/ui/Notification";
import StatusBadge from "@/components/ui/StatusBadge";
import Accordion from "@/components/ui/Accordion";
import Tabs from "@/components/ui/Tabs";
import { Breadcrumbs, Pagination, SpecTable } from "@/components/ui/navigation";
import { Checkbox, Field, Input, Radio, Select, Textarea } from "@/components/ui/form";
import { MainCard, Redline, Sparkline, StatTile } from "@/components/ui/cards";
import StatCard from "@/components/sections/StatCard";
import {
  brandIcons,
  brands,
  breakpoints,
  dataViz,
  elevation,
  functionalScales,
  iconGroups,
  inventory,
  legacyValues,
  motion,
  motionRules,
  photography,
  pictograms,
  presentations,
  productSheet,
  sections,
  semanticTokens,
  spacing,
  sportdataScales,
  tokenTiers,
  typography,
  voice,
  type Brand,
} from "@/content/design-system";

const principles = [
  {
    title: "System, nie zbiór ekranów",
    text: "Hardware i software mają wyglądać jak jeden produkt. Ten sam token opisuje przycisk na stronie i etykietę na terminalu.",
  },
  {
    title: "Mobile-first",
    text: "Każdy komponent projektujemy najpierw dla 375 px. Skala „header/mobile” jest domyślna, „header/web” włącza się od breakpointu lg.",
  },
  {
    title: "Jeden pomarańcz",
    text: "Akcent pochodzi z podkreślenia w logotypie i jest wspólny dla Sport Data i SD Park. Marki różnią się nazwą, nie paletą.",
  },
  {
    title: "Czytelność przed ozdobą",
    text: "Urządzenia działają w hali, na parkingu i w słońcu. Kontrast, wielkość celu dotykowego i jednoznaczny komunikat wygrywają z efektem.",
  },
];

const stateBadge = {
  done: { bg: "#e0f8e3", color: "#16541b", label: "jest" },
  partial: { bg: "#fff7d5", color: "#836d11", label: "częściowo" },
  todo: { bg: "#f7f7f7", color: "#696969", label: "brak" },
};

export default function DesignSystemPage() {
  return (
    <DsShell>
      {/* 01 ---------------------------------------------------------- */}
      <Section
        id={sections[0].id}
        eyebrow="01 — Wprowadzenie"
        title="Design system Sport Data"
        lead="Jeden język wizualny dla marki parasolowej i marek rozszerzonych. Tokeny pochodzą wprost z brandbooka „SD: Brand system” w Figmie, a komponenty poniżej to te same pliki, które budują stronę — nie ich kopie. To, czego w Figmie nie ma jako gotowy komponent, jest tu dopisane i opisane, żeby nowy ekran nie wymagał wymyślania podstaw od nowa."
      >
        <div className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="bg-white p-6">
              <h3 className="text-lg font-medium text-[#161616]">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#525252]">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-[#e0e0e0] p-6">
          <SubHeading note="Skąd pochodzi każda wartość na tej stronie.">Źródła</SubHeading>
          <dl className="grid gap-4 text-sm leading-6 sm:grid-cols-3">
            <div>
              <dt className="font-medium text-[#161616]">Kolory i typografia</dt>
              <dd className="text-[#525252]">
                Zmienne i style tekstowe z pliku Figma „SD: Brand system” (kolekcja <Token>SportData</Token>).
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#161616]">Ton, ikony, fotografia, prezentacje</dt>
              <dd className="text-[#525252]">
                Brandbook „SD_Brand system 2025” — rozdziały 03, 07 i 08.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#161616]">Komponenty</dt>
              <dd className="text-[#525252]">
                Implementacja w <Token>src/components</Token> — podglądy renderują żywe komponenty.
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      {/* 02 ---------------------------------------------------------- */}
      <Section
        id={sections[1].id}
        eyebrow="02 — Inwentarz"
        title="Co już jest, czego brakuje"
        lead="Lista kontrolna względem spisu treści brandbooka i zamówionego zestawu komponentów. Zielone pozycje mają działającą implementację w tym repozytorium, żółte są opisane tylko częściowo, szare czekają."
      >
        <div className="flex flex-col gap-8">
          {inventory.map((group) => (
            <div key={group.group}>
              <SubHeading>{group.group}</SubHeading>
              <ul className="border border-[#e0e0e0]">
                {group.items.map((item) => {
                  const badge = stateBadge[item.state];
                  return (
                    <li
                      key={item.name}
                      className="flex flex-wrap items-center gap-3 border-b border-[#e0e0e0] p-3 last:border-b-0"
                    >
                      <span
                        className="shrink-0 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em]"
                        style={{ backgroundColor: badge.bg, color: badge.color }}
                      >
                        {badge.label}
                      </span>
                      {item.where ? (
                        <a href={item.where} className="text-sm text-[#161616] underline-offset-2 hover:underline">
                          {item.name}
                        </a>
                      ) : (
                        <span className="text-sm text-[#525252]">{item.name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 03 ---------------------------------------------------------- */}
      <Section
        id={sections[2].id}
        eyebrow="03 — Struktura systemu"
        title="Mapa identyfikacji"
        lead="To ta sama struktura, którą w brandbooku rysuje mapa myśli o wymiarach 6 000 × 33 000 px. Tutaj jest drzewem: rozwijasz gałąź, którą chcesz zobaczyć, a status po prawej mówi, ile z niej trafiło już do systemu."
      >
        <BrandStructure />
      </Section>

      {/* 04 ---------------------------------------------------------- */}
      <Section
        id={sections[3].id}
        eyebrow="04 — Marki i logotypy"
        title="Marka parasolowa i marki rozszerzone"
        lead="Sport Data to marka nadrzędna systemów kontroli dostępu. SD Park obsługuje rozwiązania parkingowe. Oba logotypy zbudowane są tak samo: wordmark w wersalikach i podkreślenie przerwane ukośnikiem — i oba używają tego samego pomarańczu."
      >
        <div className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] lg:grid-cols-2">
          {(Object.keys(brands) as Brand[]).map((key) => {
            const b = brands[key];
            return (
              <div key={key} className="flex flex-col bg-white">
                <div className="grid grid-cols-2">
                  <div className="flex min-h-40 flex-col items-center justify-center gap-4 bg-brand-50 p-6">
                    <Image
                      src={b.logo}
                      alt={`${b.name} — wersja na jasne tło`}
                      width={220}
                      height={52}
                      className="h-9 w-auto lg:h-10"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f]">
                      na jasnym
                    </span>
                  </div>
                  <div className="flex min-h-40 flex-col items-center justify-center gap-4 bg-[#161616] p-6">
                    <Image
                      src={b.logoDark}
                      alt={`${b.name} — wersja na ciemne tło`}
                      width={220}
                      height={52}
                      className="h-9 w-auto lg:h-10"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8d8d8d]">
                      na ciemnym
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-medium">{b.name}</h3>
                    <span className="font-mono text-xs text-[#6f6f6f]">{b.site}</span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#6f6f6f]">{b.role}</p>
                  <p className="text-sm leading-6 text-[#525252]">{b.note}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <SubHeading note="Reguły wspólne dla obu logotypów.">Użycie logotypu</SubHeading>
          <DoDont
            items={[
              { ok: true, text: "Pole ochronne równe wysokości znaku „S” z logotypu — z każdej strony." },
              { ok: false, text: "Umieszczanie logotypu na zdjęciu bez przyciemnienia lub jednolitego pola." },
              { ok: true, text: "Wersja jasna na tłach ciemniejszych niż gray-500; pomarańcz podkreślenia bez zmian." },
              { ok: false, text: "Rozciąganie, obracanie albo zmiana proporcji między wordmarkiem a podkreśleniem." },
              { ok: true, text: "Wersja pełna z tagline’em „Open yourself to safety” w stopce i materiałach firmowych." },
              { ok: false, text: "Zestawianie Sport Data i SD Park bez hierarchii — marka parasolowa jest pierwsza." },
            ]}
          />
        </div>

        <div className="mt-10">
          <SubHeading note="Wartości zastane w kodzie, które nie pochodzą z brandbooka. Do podmiany przy najbliższym wydaniu.">
            Rozjazdy do posprzątania
          </SubHeading>
          <div className="overflow-x-auto border border-[#e0e0e0]">
            <table className="w-full min-w-150 border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#e0e0e0] bg-[#f4f4f4] text-left">
                  <th className="p-4 font-medium">Gdzie</th>
                  <th className="p-4 font-medium">Zastane</th>
                  <th className="p-4 font-medium">Systemowe</th>
                  <th className="p-4 font-medium">Działanie</th>
                </tr>
              </thead>
              <tbody>
                {legacyValues.map((v) => (
                  <tr key={v.where} className="border-b border-[#e0e0e0] last:border-b-0">
                    <td className="p-4"><Token>{v.where}</Token></td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-2 font-mono text-xs">
                        <span className="size-4 border border-[#e0e0e0]" style={{ background: v.found }} />
                        {v.found}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-2 font-mono text-xs">
                        <span className="size-4 border border-[#e0e0e0]" style={{ background: v.system }} />
                        {v.system}
                      </span>
                    </td>
                    <td className="p-4 text-[#525252]">{v.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* 05 ---------------------------------------------------------- */}
      <Section id={sections[4].id} eyebrow="05 — Ton komunikacji" title="Jak mówimy" lead={voice.claim}>
        <div className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
          {voice.traits.map((t) => (
            <div key={t.name} className="bg-white p-6">
              <h3 className="text-lg font-medium">{t.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#525252]">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <SubHeading note="Dwanaście zasad ze strony „Brand voice” w brandbooku.">Zasady</SubHeading>
          <ol className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
            {voice.rules.map((rule, i) => (
              <li key={rule} className="flex gap-3 bg-white p-4 text-sm leading-6 text-[#525252]">
                <span className="font-mono text-xs text-[#6f6f6f]">{String(i + 1).padStart(2, "0")}</span>
                {rule}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <SubHeading note="Do kogo mówimy. Ten sam komunikat musi działać dla wszystkich pięciu.">
              Odbiorcy
            </SubHeading>
            <ul className="border border-[#e0e0e0]">
              {voice.audiences.map((a, i) => (
                <li
                  key={a}
                  className="flex gap-3 border-b border-[#e0e0e0] p-4 text-sm leading-6 text-[#525252] last:border-b-0"
                >
                  <span className="font-mono text-xs text-[#6f6f6f]">{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SubHeading>W praktyce</SubHeading>
            <DoDont items={voice.examples} />
          </div>
        </div>

        <div className="mt-10">
          <SubHeading note="Gotowe komunikaty do ofert, prezentacji i stopek mailowych.">
            Przykładowe komunikaty
          </SubHeading>
          <ul className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
            {voice.messages.map((m) => (
              <li key={m.name} className="bg-white p-6">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#6f6f6f]">{m.name}</p>
                <p className="mt-2 text-base leading-7 text-[#161616]">„{m.text}”</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 06 ---------------------------------------------------------- */}
      <Section
        id={sections[5].id}
        eyebrow="06 — Kolory"
        title="Paleta"
        lead="Pomarańcz 700 to jedyny kolor akcji — ten sam we wszystkich markach. Neutrale niosą 90% powierzchni, kolory uzupełniające obsługują materiały techniczne, a kolory funkcyjne wyłącznie statusy urządzeń."
      >
        {sportdataScales.map((scale) => (
          <ColorScale key={scale.name} scale={scale} />
        ))}

        <div className="mb-10">
          <SubHeading note="Statusy w aplikacji i na wyświetlaczach terminali. Nigdy jako kolor dekoracyjny.">
            Kolory funkcyjne
          </SubHeading>
          {functionalScales.map((scale) => (
            <ColorScale key={scale.name} scale={scale} />
          ))}
        </div>

        <DoDont
          items={[
            { ok: true, text: "Tekst ciągły w gray-600 na bieli — kontrast 10,6:1." },
            { ok: false, text: "Pomarańcz 700 jako kolor tekstu akapitowego na bieli (3,1:1 — poniżej AA)." },
            { ok: true, text: "Pomarańcz 700 na tekście od 24 px wzwyż lub jako tło pod białym tekstem." },
            { ok: false, text: "Zielony i pomarańczowy obok siebie jako jedyne rozróżnienie statusu." },
          ]}
        />
      </Section>

      {/* 07 ---------------------------------------------------------- */}
      <Section
        id={sections[6].id}
        eyebrow="07 — Nazewnictwo tokenów"
        title="Od wartości do komponentu"
        lead="Token przechodzi przez cztery poziomy. Im wyżej, tym bardziej mówi o roli, a mniej o wyglądzie. Komponent nigdy nie zna wartości — zna tylko swój token."
      >
        <ol className="mb-10 flex flex-col gap-px border border-[#e0e0e0] bg-[#e0e0e0] lg:flex-row">
          {tokenTiers.map((t, i) => (
            <li key={t.tier} className="flex flex-1 flex-col gap-2 bg-white p-5">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#6f6f6f]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-medium text-[#161616]">{t.tier}</h3>
              <code className="w-fit bg-[#f4f4f4] px-2 py-1 font-mono text-xs text-[#161616]">
                {t.example}
              </code>
              <p className="text-sm leading-6 text-[#525252]">{t.what}</p>
            </li>
          ))}
        </ol>

        <SubHeading note="Warstwa, której używamy na co dzień. Zmiana motywu to zmiana tej tabeli, nie komponentów.">
          Tokeny semantyczne
        </SubHeading>
        <div className="mb-10 overflow-x-auto border border-[#e0e0e0]">
          <table className="w-full min-w-150 border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#e0e0e0] bg-[#f4f4f4] text-left">
                <th className="p-3 font-medium">Token semantyczny</th>
                <th className="p-3 font-medium">Prymityw</th>
                <th className="p-3 font-medium">Zastosowanie</th>
              </tr>
            </thead>
            <tbody>
              {semanticTokens.map((t) => (
                <tr key={t.name} className="border-b border-[#e0e0e0] last:border-b-0">
                  <td className="p-3"><Token>{t.name}</Token></td>
                  <td className="p-3 font-mono text-xs text-[#6f6f6f]">{t.primitive}</td>
                  <td className="p-3 text-[#525252]">{t.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <DoDont
          items={[
            { ok: true, text: "W komponencie sięgamy po `surface/brand`, nie po `orange/700`." },
            { ok: false, text: "Wpisanie `#ed7c00` bezpośrednio w JSX albo w arkuszu stylów." },
            { ok: true, text: "Token komponentowy powstaje dopiero wtedy, gdy komponent ma realny wyjątek." },
            { ok: false, text: "Token nazwany od wyglądu („orange-button”) zamiast od roli („button/primary”)." },
          ]}
        />
      </Section>

      {/* 08 ---------------------------------------------------------- */}
      <Section
        id={sections[7].id}
        eyebrow="08 — Typografia"
        title="Roboto w pięciu skalach"
        lead="Jeden krój, pięć rodzin tokenów. Skale „title” obsługują materiały wystawiennicze, „header” interfejs, „paragraph” tekst ciągły, „label” i „button” elementy sterujące."
      >
        {typography.map((group) => (
          <TypeTable key={group.name} group={group} />
        ))}

        <div className="border border-[#e0e0e0] p-6">
          <SubHeading note="Tak dobieramy parę mobile → desktop na stronie.">Pary mobile-first</SubHeading>
          <div className="overflow-x-auto">
            <table className="w-full min-w-125 border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#e0e0e0] text-left">
                  <th className="py-2 pr-4 font-medium">Rola</th>
                  <th className="py-2 pr-4 font-medium">Mobile (base)</th>
                  <th className="py-2 font-medium">Desktop (lg)</th>
                </tr>
              </thead>
              <tbody className="text-[#525252]">
                {[
                  ["H1 strony", "32/38", "56/64 — header/web/large/700"],
                  ["Nagłówek sekcji", "28/34", "40/48 — header/web/medium/700"],
                  ["Nagłówek karty", "20/28", "24/28 — header/mobile/small/500"],
                  ["Akapit", "16/24 — paragraph/s/400", "18/28 — paragraph/sm/400"],
                  ["Przycisk", "16/24", "20/24 — button/large/500"],
                ].map(([role, mobile, desktop]) => (
                  <tr key={role} className="border-b border-[#e0e0e0] last:border-b-0">
                    <td className="py-2 pr-4 text-[#161616]">{role}</td>
                    <td className="py-2 pr-4 font-mono text-xs">{mobile}</td>
                    <td className="py-2 font-mono text-xs">{desktop}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* 09 ---------------------------------------------------------- */}
      <Section
        id={sections[8].id}
        eyebrow="09 — Siatka i odstępy"
        title="Siatka, kontener, odstępy"
        lead="Makieta powstaje na 1440 px z marginesem 64 px. W kodzie kontener jest płynny: rośnie z 16 px na telefonie do 64 px na desktopie, z maksymalną szerokością 1440 px."
      >
        <SubHeading>Breakpointy</SubHeading>
        <div className="mb-10 overflow-x-auto border border-[#e0e0e0]">
          <table className="w-full min-w-150 border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#e0e0e0] bg-[#f4f4f4] text-left">
                <th className="p-4 font-medium">Nazwa</th>
                <th className="p-4 font-medium">Od</th>
                <th className="p-4 font-medium">Kolumny kart</th>
                <th className="p-4 font-medium">Margines</th>
                <th className="p-4 font-medium">Co się zmienia</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map((b) => (
                <tr key={b.name} className="border-b border-[#e0e0e0] last:border-b-0">
                  <td className="p-4"><Token>{b.name}</Token></td>
                  <td className="p-4 font-mono text-xs">{b.min}</td>
                  <td className="p-4 font-mono text-xs">{b.cols}</td>
                  <td className="p-4 font-mono text-xs">{b.container}</td>
                  <td className="p-4 text-[#525252]">{b.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <SubHeading note="Skala 4-punktowa. Wartości spoza listy wymagają uzasadnienia w review.">
          Odstępy
        </SubHeading>
        <ul className="border border-[#e0e0e0]">
          {spacing.map((s) => (
            <li key={s.token} className="flex items-center gap-4 border-b border-[#e0e0e0] p-3 last:border-b-0">
              <span className="w-16 shrink-0 font-mono text-[13px]">{s.token}</span>
              <span className="w-14 shrink-0 font-mono text-xs text-[#6f6f6f]">{s.px}px</span>
              <span className="h-4 shrink-0 bg-brand-700" style={{ width: s.px }} />
              <span className="text-sm text-[#525252]">{s.use}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10 ---------------------------------------------------------- */}
      <Section
        id={sections[9].id}
        eyebrow="10 — Elevation"
        title="Cienie"
        lead="Cienie są miękkie i wielowarstwowe — pochodzą ze stylów efektów w brandbooku. Przycisk główny ma cień w kolorze marki, zdjęcia w nagłówku cień kierunkowy."
      >
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {elevation.map((e) => (
            <li key={e.token} className="flex flex-col gap-3">
              <div className="flex h-32 items-center justify-center bg-[#f4f4f4] p-6">
                <div className="size-20 bg-white" style={{ boxShadow: e.css }} />
              </div>
              <div>
                <Token>{e.token}</Token>
                <p className="mt-1 text-sm leading-6 text-[#525252]">{e.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* 11 ---------------------------------------------------------- */}
      <Section
        id={sections[10].id}
        eyebrow="11 — Ikony"
        title="Zestaw brandowy"
        lead="Dwadzieścia cztery ikony wyeksportowane z brandbooka i wyczyszczone z siatki konstrukcyjnej — w pliku źródłowym każda miała pod spodem niebieskie i czerwone prowadnice, przez które była nieczytelna. Zostały same rysunki, wszystkie w jednym pomarańczu."
      >
        <SubHeading note="Nazwy plików są po polsku, bez odmiany; w kodzie sięgamy po nie przez /img/icons/<nazwa>.svg. Wyjątek w zestawie: „Szkolenia i konsultacje” istnieje w brandbooku tylko w wersji pełnej (wypełnienie zamiast kreski) — do przerysowania jako ikona liniowa.">
          Ikony brandowe
        </SubHeading>
        <ul className="mb-10 grid grid-cols-2 gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-3 lg:grid-cols-4">
          {brandIcons.map((icon) => (
            <li key={icon.file} className="flex flex-col items-center gap-3 bg-white p-5">
              <div className="flex size-20 items-center justify-center bg-brand-50">
                <Image
                  src={`/img/icons/${icon.file}.svg`}
                  alt=""
                  width={60}
                  height={60}
                  className="size-12"
                />
              </div>
              <span className="text-center text-sm text-[#161616]">{icon.label}</span>
              <code className="text-center font-mono text-[11px] text-[#6f6f6f]">{icon.file}</code>
            </li>
          ))}
        </ul>

        <div className="mb-10">
          <SubHeading note="Zestaw 20–24 px dziedziczący kolor tekstu — strzałki, telefon, koperta, pinezka. Nie mieszamy go z ikonami brandowymi w jednym bloku.">
            Ikony interfejsu
          </SubHeading>
          <ul className="grid grid-cols-3 gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-6">
            {iconGroups[1].icons.map((icon) => (
              <li key={icon.src} className="flex flex-col items-center gap-3 bg-white p-5">
                <div
                  className={`flex size-12 items-center justify-center ${
                    "dark" in icon && icon.dark ? "bg-[#161616]" : "bg-[#f4f4f4]"
                  }`}
                >
                  <Image src={icon.src} alt="" width={24} height={24} className="size-6" />
                </div>
                <span className="text-center font-mono text-[11px] text-[#6f6f6f]">{icon.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10">
          <SubHeading note="Grafiki drukowane na obudowach urządzeń. Prowadzą użytkownika przez jedną czynność, więc są prostsze niż ikony brandowe i zawsze mają podpis w dwóch językach.">
            Piktogramy na urządzenia
          </SubHeading>
          <ul className="flex flex-wrap gap-2">
            {pictograms.map((p) => (
              <li key={p}>
                <Tag>{p}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <DoDont
          items={[
            { ok: true, text: "Ikona zawsze z etykietą albo z tekstem `sr-only` dla czytnika ekranu." },
            { ok: false, text: "Eksport ikony razem z siatką konstrukcyjną — to wersja robocza, nie produkcyjna." },
            { ok: true, text: "Ikona brandowa na podkładzie orange-50, pole 80 px, rysunek 48–60 px." },
            { ok: false, text: "Skalowanie ikony brandowej poniżej 32 px — kreska zlewa się w plamę." },
          ]}
        />
      </Section>

      {/* 12 ---------------------------------------------------------- */}
      <Section
        id={sections[11].id}
        eyebrow="12 — Ruch"
        title="Cztery czasy trwania"
        lead="Ruch potwierdza działanie użytkownika i nic poza tym. Cztery czasy pokrywają wszystko, co dzieje się na stronie."
      >
        <ul className="mb-10 grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
          {motion.map((m) => (
            <li key={m.token} className="flex flex-col gap-3 bg-white p-6">
              <Token>{m.token}</Token>
              <p className="text-sm leading-6 text-[#525252]">{m.use}</p>
            </li>
          ))}
        </ul>

        <SubHeading>Zasady</SubHeading>
        <ul className="border border-[#e0e0e0]">
          {motionRules.map((rule) => (
            <li key={rule} className="border-b border-[#e0e0e0] p-4 text-sm leading-6 text-[#525252] last:border-b-0">
              {rule}
            </li>
          ))}
        </ul>
      </Section>

      {/* 13 ---------------------------------------------------------- */}
      <Section id={sections[12].id} eyebrow="13 — Fotografia" title="Zdjęcia i wizualizacje" lead={photography.lead}>
        <div className="mb-10 flex flex-col gap-10">
          {photography.categories.map((cat) => (
            <div key={cat.name} className="grid gap-6 border border-[#e0e0e0] p-6 lg:grid-cols-[280px_minmax(0,1fr)]">
              <div className="relative aspect-square overflow-hidden">
                <Image src={cat.sample} alt={`Przykład: ${cat.name}`} fill sizes="280px" className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-medium leading-7">{cat.name}</h3>
                <ul className="mt-4 flex flex-col gap-2">
                  {cat.rules.map((rule) => (
                    <li key={rule} className="flex gap-3 text-sm leading-6 text-[#525252]">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-brand-700" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-10">
          <SubHeading>Czego nie robimy</SubHeading>
          <DoDont items={photography.dontRules.map((text) => ({ ok: false, text }))} />
        </div>

        <div>
          <SubHeading note={photography.renders.lead}>Wizualizacje produktów</SubHeading>
          <ul className="border border-[#e0e0e0]">
            {photography.renders.rules.map((rule) => (
              <li key={rule} className="border-b border-[#e0e0e0] p-4 text-sm leading-6 text-[#525252] last:border-b-0">
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 14 ---------------------------------------------------------- */}
      <Section id={sections[13].id} eyebrow="14 — Dane liczbowe" title="Jak pokazujemy liczby" lead={dataViz.lead}>
        <SubHeading note="Kafel liczbowy na slajdzie i w panelu. Etykieta wprowadza, liczba niesie akcent, opis domyka zdanie.">
          Kafle
        </SubHeading>
        <div className="mb-10 border border-[#e0e0e0] bg-[#050505] p-8">
          <div className="mb-6 flex items-baseline justify-between border-b border-[#373737] pb-4">
            <p className="text-base text-white">W liczbach</p>
            <p className="text-right text-[11px] leading-4 text-[#8d8d8d]">
              2025
              <br />O nas
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {dataViz.tiles.map((tile) => (
              <li key={tile.description}>
                <StatTile {...tile} />
              </li>
            ))}
          </ul>
        </div>

        <SubHeading note="Mikrowykres trendu — jedna seria, kolor marki, wypełnienie gradientem. Zgodny z biblioteką IBM Data Visualization, z której korzysta brandbook.">
          Sparkline
        </SubHeading>
        <div className="mb-10 flex flex-wrap gap-10 border border-[#e0e0e0] p-6">
          <Sparkline points={[4, 6, 5, 9, 8, 12, 11, 15]} label="Przejścia — 8 tygodni" />
          <Sparkline points={[12, 11, 13, 9, 10, 7, 8, 6]} label="Zgłoszenia serwisowe" />
          <Sparkline points={[2, 3, 3, 5, 8, 8, 10, 14]} label="Nowe instalacje" />
        </div>

        <SubHeading>Zasady</SubHeading>
        <ul className="border border-[#e0e0e0]">
          {dataViz.rules.map((rule) => (
            <li key={rule} className="border-b border-[#e0e0e0] p-4 text-sm leading-6 text-[#525252] last:border-b-0">
              {rule}
            </li>
          ))}
        </ul>
      </Section>

      {/* 15 ---------------------------------------------------------- */}
      <Section
        id={sections[14].id}
        eyebrow="15 — Komponenty"
        title="Biblioteka"
        lead="Podglądy renderują prawdziwe komponenty z repozytorium. Kluczowe elementy mają dodatkowo wymiarowanie — tak jak w brandbooku opisany jest przycisk."
      >
        <div className="flex flex-col gap-12">
          <div>
            <SubHeading note="Trzy warianty i dwa rozmiary. Główny zawsze jeden na sekcję — to on niesie akcję nadrzędną.">
              Button
            </SubHeading>
            <Preview label="button / primary · secondary · danger · link" description="Rozmiar lg (domyślny) i md dla akcji w stopce sekcji.">
              <Button href="#komponenty">Zadzwoń</Button>
              <Button href="#komponenty" variant="secondary">
                Zapytaj o ofertę
              </Button>
              <Button href="#komponenty" size="md">
                Zobacz wszystkie urządzenia
              </Button>
              <Button variant="danger" size="md">
                Usuń obiekt
              </Button>
              <Button variant="link">Link</Button>
              <Button disabled>Niedostępny</Button>
            </Preview>

            <div className="mt-6 border border-[#e0e0e0] p-6">
              <SubHeading note="Wymiarowanie kluczowego komponentu — te same wielkości obowiązują w Figmie i w kodzie.">
                Specyfikacja
              </SubHeading>
              <Redline
                specs={[
                  { label: "Wysokość (lg)", value: "48 px" },
                  { label: "Padding poziomy", value: "24 px (lg) / 20 px (md)" },
                  { label: "Padding pionowy", value: "12 px" },
                  { label: "Rozmiar tekstu", value: "20 px (lg) / 16 px (md)" },
                  { label: "Interlinia", value: "24 px" },
                  { label: "Rozstrzelenie", value: "0,02 em" },
                  { label: "Promień", value: "8 px" },
                  { label: "Obrys", value: "1 px, orange-500" },
                ]}
              >
                <Button href="#komponenty">Zadzwoń</Button>
              </Redline>
            </div>
          </div>

          <div>
            <SubHeading note="Tag opisuje typ obiektu albo model urządzenia. W CMS-ie jest powiązany z konkretnym produktem, więc może być linkiem.">
              Tag
            </SubHeading>
            <Preview label="tag">
              <Tag>Stadion</Tag>
              <Tag>Hala targowa</Tag>
              <Tag href="#komponenty">Czytnik modulo6 lite</Tag>
              <Tag>Parking strzeżony</Tag>
            </Preview>
          </div>

          <div>
            <SubHeading note="Akcja drugorzędna w kartach — przejście do wpisu, produktu, realizacji.">
              Arrow link
            </SubHeading>
            <Preview label="arrow-link">
              <ArrowLink href="#komponenty">Przejdź do wpisu</ArrowLink>
            </Preview>
          </div>

          <div>
            <SubHeading note="Wysokość 48 px, etykieta zawsze nad polem, błąd pod polem i powiązany przez aria-describedby.">
              Pola formularza
            </SubHeading>
            <Preview label="field · input · textarea · select">
              <div className="grid w-full gap-6 sm:grid-cols-2">
                <Field id="ds-name" label="Imię i nazwisko" required>
                  {({ id, describedBy, invalid }) => (
                    <Input id={id} aria-describedby={describedBy} invalid={invalid} placeholder="Jan Kowalski" />
                  )}
                </Field>
                <Field id="ds-object" label="Typ obiektu" hint="Pomaga dobrać urządzenia do wyceny.">
                  {({ id, describedBy }) => (
                    <Select id={id} aria-describedby={describedBy} defaultValue="">
                      <option value="" disabled>
                        Wybierz…
                      </option>
                      <option>Stadion</option>
                      <option>Hala targowa</option>
                      <option>Parking</option>
                      <option>Muzeum</option>
                    </Select>
                  )}
                </Field>
                <Field id="ds-mail" label="E-mail" error="Podaj adres w formacie nazwa@domena.pl">
                  {({ id, describedBy, invalid }) => (
                    <Input id={id} aria-describedby={describedBy} invalid={invalid} defaultValue="biuro@" />
                  )}
                </Field>
                <Field id="ds-msg" label="Wiadomość" hint="Im więcej szczegółów, tym trafniejsza wycena.">
                  {({ id, describedBy }) => <Textarea id={id} aria-describedby={describedBy} />}
                </Field>
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Cel dotykowy 44 px liczony razem z etykietą — dlatego etykieta jest częścią kontrolki.">
              Checkbox i radio
            </SubHeading>
            <Preview label="checkbox · radio">
              <div className="grid w-full gap-6 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-gray-800">Zakres</legend>
                  <Checkbox name="ds-scope" label="Dostawa urządzeń" defaultChecked />
                  <Checkbox name="ds-scope" label="Montaż" />
                  <Checkbox name="ds-scope" label="Serwis" hint="Umowa roczna lub na wezwanie." />
                </fieldset>
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-gray-800">Kontakt</legend>
                  <Radio name="ds-contact" label="Telefon" defaultChecked />
                  <Radio name="ds-contact" label="E-mail" />
                </fieldset>
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Rzuty obiektu, dokumentacja przetargowa, zdjęcie usterki. Przeciąganie jest dodatkiem — pole działa też z klawiatury.">
              Upload
            </SubHeading>
            <Preview label="upload">
              <UploadDemo />
            </Preview>
          </div>

          <div>
            <SubHeading note="Umawianie wizji lokalnej i przeglądu serwisowego. Zajęte terminy są przekreślone, nie tylko wyszarzone.">
              Kalendarz i wybór godziny
            </SubHeading>
            <Preview label="calendar · time-picker">
              <SchedulingDemo />
            </Preview>
          </div>

          <div>
            <SubHeading note="Wyłącznie kolory funkcyjne. Pomarańcz marki nigdy nie oznacza statusu — mylił by się z akcją.">
              Notification
            </SubHeading>
            <Preview label="notification / info · success · warning · error">
              <div className="flex w-full flex-col gap-3">
                <Notification kind="success" title="Zgłoszenie przyjęte">
                  Odpowiemy w ciągu jednego dnia roboczego.
                </Notification>
                <Notification kind="warning" title="Urządzenie w trybie serwisowym">
                  Kołowrót 3 na wejściu B nie zlicza przejść.
                </Notification>
                <Notification kind="error" title="Bilet odrzucony">
                  Kod został już wykorzystany o 18:42.
                </Notification>
                <Notification kind="info" title="Aktualizacja systemu w nocy 12.06" />
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Stan urządzenia na liście obiektów. Kropka plus etykieta — status nigdy nie zależy od samego koloru.">
              Status badge
            </SubHeading>
            <Preview label="status-badge">
              <StatusBadge status="online" />
              <StatusBadge status="offline" />
              <StatusBadge status="service" />
              <StatusBadge status="error" />
            </Preview>
          </div>

          <div>
            <SubHeading note="Okna dialogowe: dodawanie, udostępnianie, samouczek, potwierdzenie akcji nieodwracalnej i arkusz wyjeżdżający od dołu. Oparte na natywnym <dialog>, więc pułapka fokusu i Escape działają bez dodatkowego kodu.">
              Modale
            </SubHeading>
            <Preview label="modal / default · alert · sheet" description="Kliknij, żeby otworzyć — okna są w pełni działające.">
              <ModalDemos />
            </Preview>
          </div>

          <div>
            <SubHeading note="Akcje przy elemencie listy. Strzałki przechodzą po pozycjach, Escape zamyka.">
              Menu kontekstowe
            </SubHeading>
            <Preview label="context-menu">
              <ContextMenuDemo />
            </Preview>
          </div>

          <div>
            <SubHeading note="Wybór obiektu po zalogowaniu do panelu. Cała karta jest kontrolką radio.">
              Karta wyboru konta
            </SubHeading>
            <Preview label="account-card">
              <AccountDemo />
            </Preview>
          </div>

          <div>
            <SubHeading note="Kafel wiodący sekcji — realizacja, wpis, produkt wyróżniony.">Karta główna</SubHeading>
            <Preview label="main-card">
              <div className="w-full max-w-140">
                <MainCard
                  href="#komponenty"
                  image="/img/case-mtp.jpg"
                  imageAlt="Bramki kontroli dostępu na Międzynarodowych Targach Poznańskich"
                  eyebrow="Realizacja"
                  title="Międzynarodowe Targi Poznańskie"
                  text="Kolumny parkingowe, sprawdzarki i integracja z TicketAPI na obiekcie obsługującym kilkadziesiąt wydarzeń rocznie."
                  action="Zobacz realizację"
                />
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Wariant FAQ dla długich list — centrum pomocy, karta produktu.">Accordion</SubHeading>
            <Preview label="accordion">
              <div className="w-full bg-white p-4">
                <Accordion
                  defaultOpen={0}
                  items={[
                    {
                      question: "Ile to kosztuje?",
                      answer:
                        "Każdy proces zaczynamy od rozmowy ze specjalistą i wizji lokalnej, jeżeli jest taka potrzeba — dopiero wtedy powstaje wycena.",
                    },
                    {
                      question: "Do czego służy czytnik?",
                      answer:
                        "Skanuje i weryfikuje kod kreskowy lub QR, a dodatkowo odczytuje kartę RFID. Poprawny kod odnotowuje wejście i otwiera przejście.",
                    },
                    {
                      question: "Jak korzystać z systemu?",
                      answer:
                        "Po montażu przechodzimy z klientem przez szkolenie. Analizy i kontrola urządzeń są dostępne z panelu TicketAPI.",
                    },
                  ]}
                />
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Karta produktu w CMS: opis, specyfikacja, zastosowania. Strzałki przełączają zakładki z klawiatury.">
              Tabs
            </SubHeading>
            <Preview label="tabs">
              <div className="w-full bg-white p-4">
                <Tabs
                  tabs={[
                    {
                      label: "Opis",
                      content: "Wszechstronność w małym opakowaniu — najważniejsze funkcje czytnika w kompaktowej formie.",
                    },
                    {
                      label: "Specyfikacja",
                      content: (
                        <SpecTable
                          caption="Specyfikacja czytnika modulo6 lite"
                          rows={productSheet.specExample.slice(0, 4)}
                        />
                      ),
                    },
                    {
                      label: "Zastosowania",
                      content: (
                        <ul className="flex flex-wrap gap-2">
                          {["Muzeum", "Biuro", "Hala targowa", "Szkoły i biblioteki"].map((t) => (
                            <li key={t}>
                              <Tag>{t}</Tag>
                            </li>
                          ))}
                        </ul>
                      ),
                    },
                  ]}
                />
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Nawigacja podstron CMS. Okruszki pokazują ścieżkę, paginacja zamyka listę wpisów.">
              Breadcrumbs i paginacja
            </SubHeading>
            <Preview label="breadcrumbs · pagination">
              <div className="flex w-full flex-col gap-8 bg-white p-4">
                <Breadcrumbs
                  items={[
                    { label: "Strona główna", href: "/" },
                    { label: "Produkty", href: "#komponenty" },
                    { label: "Czytniki biletowe" },
                  ]}
                />
                <Pagination page={2} pages={5} hrefFor={() => "#komponenty"} />
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Licznik rozwija się do wartości docelowej po wejściu w widok.">Stat card</SubHeading>
            <Preview label="stat-card">
              <div className="flex w-full flex-col gap-4 sm:flex-row">
                <StatCard
                  steps={["2.3", "2.4", "2.5"]}
                  text={"Liczba osób, która skorzystała\nz naszych urządzeń w tym roku"}
                  unit="milionów"
                />
                <StatCard
                  steps={["56", "57", "58"]}
                  text={"Większość polskich stadionów\nligowych korzysta z naszych usług"}
                  unit="procent"
                />
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Karta produktu na stronie: zdjęcie 1:1, nazwa, opis z wyróżnioną korzyścią, tagi zastosowań.">
              Karta podrzędna / produktu
            </SubHeading>
            <Preview label="product-card">
              <div className="w-full max-w-76 bg-white p-4">
                <div className="relative aspect-square overflow-hidden">
                  <Image src="/img/product-czytniki.jpg" alt="Czytniki biletowe" fill sizes="304px" className="object-cover" />
                </div>
                <h4 className="mt-5 text-lg font-bold text-gray-900">Czytniki biletowe</h4>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Wszechstronność w małym opakowaniu -{" "}
                  <strong className="font-bold text-gray-800">najważniejsze funkcje</strong> w kompaktowej formie.
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {["Muzeum", "Biuro", "Hala targowa"].map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </Preview>
          </div>

          <div>
            <SubHeading note="Opinia linkuje do wpisu w Google. Gdy brakuje zdjęcia lub stanowiska, wiersz autora się nie renderuje.">
              Karta opinii i avatar
            </SubHeading>
            <Preview label="testimonial-card · avatar">
              <div className="flex w-full max-w-105 flex-col gap-6 border border-gray-200 bg-white p-6">
                <Image src="/img/stars.svg" alt="Ocena 5 na 5" width={116} height={19} />
                <p className="text-base leading-relaxed text-gray-600">
                  Profesjonalni i doświadczeni ludzie, którzy znają się na rzeczy. Wiele firm korzysta z usług, bo wiedzą,
                  że się nie zawiodą.
                </p>
                <div className="flex items-end gap-4">
                  {[32, 40, 56].map((size) => (
                    <Image
                      key={size}
                      src="/img/avatar-filip.png"
                      alt=""
                      width={size}
                      height={size}
                      className="rounded-full object-cover"
                      style={{ width: size, height: size }}
                    />
                  ))}
                  <span className="text-base font-semibold text-black">Filip Ordakowski</span>
                </div>
              </div>
            </Preview>
          </div>
        </div>
      </Section>

      {/* 16 ---------------------------------------------------------- */}
      <Section
        id={sections[15].id}
        eyebrow="16 — Karta produktu"
        title="Jednostronicowy A4"
        lead={productSheet.lead}
      >
        <div className="mb-10 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          {/* Makieta karty w proporcji A4 */}
          <figure className="flex flex-col gap-2">
          <div className="flex aspect-[595/842] w-full flex-col border border-[#e0e0e0] bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <Image src="/img/logo-sportdata.svg" alt="Sport Data" width={110} height={28} className="h-5 w-auto" />
              <span className="font-mono text-[9px] text-[#6f6f6f]">KAT. 06-TP6</span>
            </div>
            <h3 className="mt-4 text-lg font-bold leading-6 text-gray-900">Kolumna parkingowa TP6</h3>
            <div className="relative mt-3 flex-1 bg-gradient-to-b from-[#f5f7f6] to-white">
              <Image
                src="/img/product-kolumna.jpg"
                alt=""
                fill
                sizes="320px"
                className="object-contain p-2"
              />
            </div>
            <p className="mt-3 text-[10px] leading-4 text-gray-600">
              Przyspiesza wjazd i wyjazd pojazdów na teren i umożliwia pobranie opłaty bez obsługi.
            </p>
            <ul className="mt-2 flex flex-wrap gap-1">
              {["Parking biurowy", "Parking płatny"].map((t) => (
                <li key={t} className="bg-brand-50 px-1.5 py-0.5 text-[8px] font-semibold text-brand-900">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-gray-100 pt-2 text-[8px] leading-3 text-gray-400">
              biuro@sportdata.pl · tel. 508 582 856 · sportdata.pl · wersja 06/2025
            </div>
          </div>
            <figcaption className="text-xs leading-5 text-[#6f6f6f]">
              Makieta układu. W polu wizualizacji docelowo render na jasnym tle — tutaj zdjęcie
              zastępcze z katalogu.
            </figcaption>
          </figure>

          <div>
            <SubHeading note="Sześć bloków, zawsze w tej samej kolejności.">Anatomia</SubHeading>
            <ul className="border border-[#e0e0e0]">
              {productSheet.anatomy.map((a) => (
                <li key={a.part} className="border-b border-[#e0e0e0] p-4 last:border-b-0">
                  <p className="text-sm font-medium text-[#161616]">{a.part}</p>
                  <p className="mt-1 text-sm leading-6 text-[#525252]">{a.spec}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-10">
          <SubHeading note="Maksymalnie osiem wierszy. Wartości bez skrótów — „stal nierdzewna szczotkowana”, nie „stal nierdz.”.">
            Tabela specyfikacji
          </SubHeading>
          <div className="border border-[#e0e0e0] p-6">
            <SpecTable caption="Przykładowa specyfikacja karty produktu" rows={productSheet.specExample} />
          </div>
        </div>

        <DoDont items={productSheet.rules} />
      </Section>

      {/* 17 ---------------------------------------------------------- */}
      <Section id={sections[16].id} eyebrow="17 — Prezentacje" title="Slajd firmowy" lead={presentations.lead}>
        {/* Makieta slajdu 16:9 */}
        <div className="mb-10 aspect-video w-full overflow-hidden border border-[#e0e0e0] bg-[#050505] p-6 lg:p-10">
          <div className="flex items-baseline justify-between border-b border-[#373737] pb-3">
            <p className="text-sm text-white lg:text-base">W liczbach</p>
            <p className="text-right text-[9px] leading-3 text-[#8d8d8d] lg:text-[11px] lg:leading-4">
              2025
              <br />O nas
            </p>
          </div>
          <ul className="mt-6 grid grid-cols-3 gap-x-6 gap-y-8">
            {dataViz.tiles.slice(0, 6).map((tile) => (
              <li key={tile.description} className="scale-[0.85] origin-top-left">
                <StatTile {...tile} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10 grid gap-10 lg:grid-cols-2">
          <div>
            <SubHeading>Anatomia slajdu</SubHeading>
            <ul className="border border-[#e0e0e0]">
              {presentations.anatomy.map((a) => (
                <li key={a.part} className="border-b border-[#e0e0e0] p-4 last:border-b-0">
                  <p className="text-sm font-medium text-[#161616]">{a.part}</p>
                  <p className="mt-1 text-sm leading-6 text-[#525252]">{a.spec}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SubHeading note="Zestaw slajdów, z których składamy prezentację firmową i ofertową.">
              Typy slajdów
            </SubHeading>
            <ul className="border border-[#e0e0e0]">
              {presentations.slides.map((s) => (
                <li key={s.name} className="border-b border-[#e0e0e0] p-4 last:border-b-0">
                  <p className="text-sm font-medium text-[#161616]">{s.name}</p>
                  <p className="mt-1 text-sm leading-6 text-[#525252]">{s.what}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DoDont items={presentations.rules} />
      </Section>

      {/* 18 ---------------------------------------------------------- */}
      <Section
        id={sections[17].id}
        eyebrow="18 — Wzorce"
        title="Powtarzalne układy"
        lead="Sekcje strony budujemy z trzech wzorców. Trzymanie się ich sprawia, że nowa podstrona nie wymaga nowych decyzji projektowych."
      >
        <div className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] lg:grid-cols-3">
          {[
            {
              title: "Nagłówek sekcji",
              text: "Tytuł po lewej, akapit wprowadzający po prawej. Na mobile jedno pod drugim, odstęp 16 px; od lg dwie kolumny z gapem 64 px.",
            },
            {
              title: "Siatka kart",
              text: "1 kolumna → 2 od sm → 3 (blog) lub 4 (produkty) od lg. Gap pionowy zawsze większy od poziomego, żeby wiersze się nie zlewały.",
            },
            {
              title: "Domknięcie sekcji",
              text: "Cienka linia gray-100, pod nią jeden przycisk główny wyrównany do lewej. To zamyka listę i prowadzi do podstrony.",
            },
          ].map((p) => (
            <div key={p.title} className="bg-white p-6">
              <h3 className="text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#525252]">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <SubHeading>Reguły mobile-first</SubHeading>
          <DoDont
            items={[
              { ok: true, text: "Zaczynamy od stylów bazowych (mobile) i dokładamy warianty sm/md/lg/xl." },
              { ok: false, text: "Pisanie stylów desktopowych i wygaszanie ich przez max-width." },
              { ok: true, text: "Cel dotykowy min. 44 × 44 px — dotyczy też przycisku menu i kropek karuzeli." },
              { ok: false, text: "Poziome przewijanie strony. Karuzele przewijają się we własnym kontenerze." },
            ]}
          />
        </div>
      </Section>

      {/* 19 ---------------------------------------------------------- */}
      <Section
        id={sections[18].id}
        eyebrow="19 — Dostępność"
        title="Minimum, które trzymamy"
        lead="Systemy kontroli dostępu obsługują wszystkich — także osoby, które nie widzą kolorów tak jak projektantka."
      >
        <div className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
          {[
            {
              t: "Kontrast",
              d: "Tekst ciągły min. 4,5:1 (gray-600 na bieli = 10,6:1). Pomarańcz 700 na bieli tylko od 24 px lub jako tło pod bielą.",
            },
            { t: "Focus", d: "Globalny :focus-visible — obrys 2 px w kolorze marki z odstępem 2 px. Nie usuwamy go nigdzie." },
            {
              t: "Ruch",
              d: "prefers-reduced-motion wyłącza animacje i płynne przewijanie; licznik statystyk pokazuje wtedy wartość docelową.",
            },
            {
              t: "Semantyka",
              d: "FAQ jako lista definicji, accordion, tabs i menu zgodne z WAI-ARIA, modale na natywnym <dialog>.",
            },
            {
              t: "Formularze",
              d: "Etykieta zawsze widoczna, błąd powiązany przez aria-describedby i ogłaszany przez role=\"alert\".",
            },
            { t: "Status bez koloru", d: "Każdy status ma ikonę albo etykietę tekstową. Sam kolor nigdy nie niesie znaczenia." },
          ].map((i) => (
            <div key={i.t} className="bg-white p-6">
              <h3 className="text-lg font-medium">{i.t}</h3>
              <p className="mt-2 text-sm leading-6 text-[#525252]">{i.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 20 ---------------------------------------------------------- */}
      <Section
        id={sections[19].id}
        eyebrow="20 — Tokeny w kodzie"
        title="Jak używać tokenów"
        lead="Tokeny żyją w jednym miejscu — bloku @theme w globals.css. Tailwind generuje z nich utility, więc nazwa z Figmy prowadzi wprost do klasy w JSX."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SubHeading>Definicja</SubHeading>
            <CodeBlock
              code={`@theme {
  --color-brand-700: #ed7c00;  /* orange/700 → surface/brand */
  --color-gray-600:  #373737;  /* gray/600   → text/secondary */
  --font-sans: var(--font-roboto), system-ui, sans-serif;
}`}
            />
          </div>
          <div>
            <SubHeading>Użycie</SubHeading>
            <CodeBlock
              code={`<Button href="/kontakt">Zapytaj o ofertę</Button>

<p className="text-base leading-7 text-gray-600
              lg:text-lg">
  Tekst ciągły — paragraph/s → paragraph/sm od lg.
</p>`}
            />
          </div>
        </div>

        <div className="mt-8 border border-[#e0e0e0] p-6">
          <SubHeading note="Jeden zestaw tokenów obsługuje obie marki — różni je logotyp i treść, nie kolor.">
            Czego nie robimy
          </SubHeading>
          <CodeBlock
            code={`/* NIE: osobny motyw per marka */
<div style={{ "--color-brand-700": "#ff9119" }}>…</div>

/* NIE: wartość wpisana w komponencie */
<div className="bg-[#ed7c00]">…</div>

/* TAK: token */
<div className="bg-brand-700">…</div>`}
          />
        </div>
      </Section>
    </DsShell>
  );
}
