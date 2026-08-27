"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import ContextMenu from "@/components/ui/ContextMenu";
import Upload from "@/components/ui/Upload";
import { Calendar, TimePicker } from "@/components/ui/Calendar";
import { AccountCard } from "@/components/ui/cards";

/** Interaktywne podglądy do dokumentacji — stan trzymamy tu, komponenty zostają bezstanowe. */

export function ModalDemos() {
  const [open, setOpen] = useState<null | "add" | "share" | "tutorial" | "alert" | "sheet">(null);
  const close = () => setOpen(null);

  return (
    <>
      <Button size="md" onClick={() => setOpen("add")}>
        Dodaj urządzenie
      </Button>
      <Button size="md" variant="secondary" onClick={() => setOpen("share")}>
        Udostępnij raport
      </Button>
      <Button size="md" variant="secondary" onClick={() => setOpen("tutorial")}>
        Samouczek
      </Button>
      <Button size="md" variant="secondary" onClick={() => setOpen("alert")}>
        Usuń obiekt
      </Button>
      <Button size="md" variant="secondary" onClick={() => setOpen("sheet")}>
        Arkusz od dołu
      </Button>

      <Modal
        open={open === "add"}
        onClose={close}
        title="Dodaj urządzenie"
        description="Urządzenie pojawi się na liście obiektu po sparowaniu."
        footer={
          <>
            <Button size="md" variant="secondary" onClick={close}>
              Anuluj
            </Button>
            <Button size="md" onClick={close}>
              Dodaj
            </Button>
          </>
        }
      >
        <p>
          Wpisz numer seryjny z tabliczki znamionowej albo zeskanuj kod QR z obudowy. Urządzenie
          zgłosi się do systemu w ciągu kilku minut od podłączenia zasilania.
        </p>
      </Modal>

      <Modal
        open={open === "share"}
        onClose={close}
        title="Udostępnij raport"
        description="Odbiorca zobaczy dane bez możliwości edycji."
        footer={
          <>
            <Button size="md" variant="secondary" onClick={close}>
              Anuluj
            </Button>
            <Button size="md" onClick={close}>
              Wyślij link
            </Button>
          </>
        }
      >
        <p>Link wygasa po 30 dniach. Możesz go unieważnić wcześniej w ustawieniach raportu.</p>
      </Modal>

      <Modal
        open={open === "tutorial"}
        onClose={close}
        title="Jak czytać panel obiektu"
        description="Krok 1 z 3"
        footer={
          <>
            <Button size="md" variant="secondary" onClick={close}>
              Pomiń
            </Button>
            <Button size="md" onClick={close}>
              Dalej
            </Button>
          </>
        }
      >
        <p>
          Górny pasek pokazuje status wszystkich przejść w czasie rzeczywistym. Kropka przy nazwie
          urządzenia mówi, czy odpowiada ono na zapytania systemu.
        </p>
      </Modal>

      <Modal
        open={open === "alert"}
        onClose={close}
        variant="alert"
        title="Usunąć obiekt „Hala targowa”?"
        description="Razem z obiektem znikną powiązane urządzenia i historia przejść. Operacja jest nieodwracalna."
        footer={
          <>
            <Button size="md" variant="secondary" onClick={close}>
              Zostaw
            </Button>
            <Button size="md" onClick={close} className="!border-[#c60000] !bg-[#c60000] !shadow-none">
              Usuń obiekt
            </Button>
          </>
        }
      />

      <Modal
        open={open === "sheet"}
        onClose={close}
        variant="sheet"
        title="Filtry"
        description="Zawęź listę urządzeń."
        footer={
          <>
            <Button size="md" variant="secondary" onClick={close}>
              Wyczyść
            </Button>
            <Button size="md" onClick={close}>
              Pokaż wyniki
            </Button>
          </>
        }
      >
        <p>
          Na telefonie okna dialogowe wjeżdżają od dołu — kciuk jest bliżej akcji, a treść pod
          spodem zostaje widoczna.
        </p>
      </Modal>
    </>
  );
}

export function ContextMenuDemo() {
  return (
    <div className="flex w-full max-w-105 items-center justify-between border border-gray-200 bg-white p-4">
      <span className="text-base text-gray-900">Kołowrót 3 — wejście B</span>
      <ContextMenu
        items={[
          { label: "Podgląd urządzenia" },
          { label: "Zgłoś serwis" },
          { label: "Pobierz raport przejść" },
          { label: "Odłącz od obiektu", danger: true },
        ]}
      />
    </div>
  );
}

export function UploadDemo() {
  return (
    <div className="w-full max-w-125 bg-white p-4">
      <Upload id="ds-upload" />
    </div>
  );
}

export function SchedulingDemo() {
  const [day, setDay] = useState(12);
  const [slot, setSlot] = useState("10:00");

  return (
    <div className="flex w-full flex-col gap-6 bg-white p-4 sm:flex-row">
      <Calendar year={2025} month={5} today={9} selected={day} onSelect={setDay} />
      <TimePicker
        slots={["08:00", "09:00", "10:00", "11:00", "12:00", "13:00"]}
        taken={["09:00", "12:00"]}
        selected={slot}
        onSelect={setSlot}
      />
    </div>
  );
}

export function AccountDemo() {
  const [active, setActive] = useState("Stadion Miejski");
  const accounts = [
    { name: "Stadion Miejski", role: "Administrator obiektu", status: "online" as const, devices: 24 },
    { name: "Hala targowa", role: "Operator", status: "service" as const, devices: 12 },
    { name: "Parking P1", role: "Podgląd", status: "offline" as const, devices: 6 },
  ];

  return (
    <div className="flex w-full max-w-125 flex-col gap-3 bg-white p-4">
      {accounts.map((a) => (
        <AccountCard
          key={a.name}
          {...a}
          checked={active === a.name}
          onChange={() => setActive(a.name)}
        />
      ))}
    </div>
  );
}
