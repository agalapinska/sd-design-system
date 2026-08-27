import type { ReactNode } from "react";

/**
 * Komunikat statusu. Używa wyłącznie kolorów funkcyjnych z brandbooka —
 * pomarańcz marki nigdy nie oznacza statusu, żeby nie mylił się z akcją.
 * Kolor nigdy nie niesie znaczenia sam: zawsze towarzyszy mu ikona i tytuł.
 */

export type NotificationKind = "info" | "success" | "warning" | "error";

const kinds: Record<
  NotificationKind,
  { border: string; bg: string; icon: string; path: ReactNode; label: string }
> = {
  info: {
    border: "#2f4858",
    bg: "#e9eff3",
    icon: "#2f4858",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    label: "Informacja",
  },
  success: {
    border: "#248a2d",
    bg: "#e0f8e3",
    icon: "#248a2d",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    label: "Sukces",
  },
  warning: {
    border: "#836d11",
    bg: "#fff7d5",
    icon: "#836d11",
    path: (
      <>
        <path d="M12 4 3 20h18L12 4Z" />
        <path d="M12 10v4M12 17h.01" />
      </>
    ),
    label: "Ostrzeżenie",
  },
  error: {
    border: "#c60000",
    bg: "#fedede",
    icon: "#c60000",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m9 9 6 6M15 9l-6 6" />
      </>
    ),
    label: "Błąd",
  },
};

export default function Notification({
  kind = "info",
  title,
  children,
}: {
  kind?: NotificationKind;
  title: string;
  children?: ReactNode;
}) {
  const k = kinds[kind];

  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className="flex w-full gap-3 border-l-4 p-4"
      style={{ borderColor: k.border, backgroundColor: k.bg }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke={k.icon}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 shrink-0"
        aria-hidden
      >
        {k.path}
      </svg>
      <div className="flex flex-col gap-1">
        <p className="text-base font-bold leading-6 text-gray-900">
          <span className="sr-only">{k.label}: </span>
          {title}
        </p>
        {children && <div className="text-sm leading-6 text-gray-600">{children}</div>}
      </div>
    </div>
  );
}
