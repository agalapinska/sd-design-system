"use client";

/**
 * Ostrzeżenie o drugim progu podatkowym (32% powyżej 120 000 zł podstawy).
 *
 * Liczy z danych wpisanych w zakładce „PIT roczny”. Jeśli ich nie ma, sięga po
 * przychody z budżetu i annualizuje je — wtedy to tylko zgrubny sygnał.
 */

import { PROG_2, ostrzezenieProgu, prognozaZBudzetu, symulacjaPit } from "@/lib/portfel/obliczenia";
import { fmtZl, num, odmiana, type Stan } from "@/lib/portfel/model";
import { Ostrzezenie } from "./ui";

export function PasekProgu({
  state,
  rok,
  naPit = false,
}: {
  state: Stan;
  rok: string;
  naPit?: boolean;
}) {
  const pit = state.pit?.[rok];
  const maDanePit = !!pit && pit.osoby.some((o) => num(o.przychodEtat) > 0 || num(o.przychodInne) > 0);

  if (maDanePit && pit) {
    const sym = symulacjaPit(pit);
    const przekroczone = sym.progi.filter((p) => p.status === "przekroczony");
    const blisko = sym.progi.filter((p) => p.status === "blisko");
    const gdzieSzukac = naPit ? "" : " Szczegóły i symulacja: zakładka „PIT roczny”.";

    if (przekroczone.length > 0) {
      const nadwyzka = przekroczone.reduce((s, p) => s + p.nadwyzka, 0);
      const dodatkowy = przekroczone.reduce((s, p) => s + p.dodatkowyPodatek, 0);

      // Przy wspólnym rozliczeniu liczy się połowa łącznej podstawy — bywa, że
      // mimo przekroczenia u jednej osoby całość zostaje w pierwszym progu.
      if (sym.wspolnie && sym.progWspolny.status !== "przekroczony") {
        return (
          <Ostrzezenie ton="info" tytul="Wspólne rozliczenie trzyma Was w pierwszym progu">
            Indywidualna podstawa przekracza 120 000 zł o {fmtZl(nadwyzka)}, ale przy wspólnym
            rozliczeniu podatek liczy się od połowy łącznej podstawy, czyli{" "}
            {fmtZl(sym.podstawaWspolna / 2)} — cała kwota mieści się w stawce 12%. Oszczędność
            względem rozliczenia osobno: {fmtZl(sym.korzyscWspolnie)}.
          </Ostrzezenie>
        );
      }

      const ratuje = sym.korzyscWspolnie > 0 && !sym.wspolnie;
      return (
        <Ostrzezenie ton="alarm" tytul={`Drugi próg podatkowy przekroczony o ${fmtZl(nadwyzka)}`}>
          Nadwyżka ponad 120 000 zł podstawy jest opodatkowana stawką 32% zamiast 12% — to
          dodatkowo {fmtZl(dodatkowy)} podatku za {rok} rok.
          {ratuje ? (
            <>
              {" "}
              Wspólne rozliczenie z małżonkiem obniżyłoby podatek o {fmtZl(sym.korzyscWspolnie)} —
              {naPit ? " zaznacz opcję powyżej." : " zaznacz je w zakładce „PIT roczny”."}
            </>
          ) : (
            gdzieSzukac
          )}
        </Ostrzezenie>
      );
    }

    if (blisko.length > 0) {
      const doProgu = Math.min(...blisko.map((p) => p.doProgu));
      return (
        <Ostrzezenie ton="uwaga" tytul={`Blisko drugiego progu — zostało ${fmtZl(doProgu)}`}>
          Po przekroczeniu 120 000 zł podstawy każda kolejna złotówka kosztuje 32% zamiast 12%.
          Podstawę obniżają jeszcze w tym roku: wpłata na IKZE, składki społeczne i darowizny.
          {gdzieSzukac}
        </Ostrzezenie>
      );
    }

    if (sym.danina > 0) {
      return (
        <Ostrzezenie ton="uwaga" tytul="Danina solidarnościowa">
          Dochód powyżej 1 000 000 zł oznacza dodatkowe 4% — w symulacji {fmtZl(sym.danina)} (PIT-DS
          do 30 kwietnia).
        </Ostrzezenie>
      );
    }
    return null;
  }

  const prognoza = prognozaZBudzetu(state, rok);
  if (prognoza.roczna <= PROG_2 * 0.85) return null;
  const o = ostrzezenieProgu(prognoza.roczna);

  return (
    <Ostrzezenie
      ton={o.status === "przekroczony" ? "alarm" : "uwaga"}
      tytul={
        o.status === "przekroczony"
          ? `Prognoza z budżetu przekracza drugi próg o ${fmtZl(o.nadwyzka)}`
          : `Prognoza z budżetu zbliża się do drugiego progu — zostało ${fmtZl(o.doProgu)}`
      }
    >
      Szacunek z {prognoza.miesiecy}{" "}
      {odmiana(prognoza.miesiecy, "miesiąca", "miesięcy", "miesięcy")} budżetu (
      {fmtZl(prognoza.srednia)} miesięcznie razy dwanaście). Wpisy budżetowe to zwykle kwoty na rękę,
      a próg dotyczy podstawy opodatkowania — żeby policzyć to dokładnie, uzupełnij zakładkę „PIT
      roczny”.
    </Ostrzezenie>
  );
}
