"use client";

/** Wspólne klocki interfejsu trackera — styl niezależny od strony marketingowej. */

import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

export const S = {
  ink: "#14232B",
  muted: "#5C6B74",
  line: "#D8DEE2",
  bg: "#EDF0F2",
  card: "#FFFFFF",
  up: "#17604A",
  down: "#A63A2B",
  accent: "#C79236",
};

export type Ton = "up" | "down" | undefined;

export function Kafel({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  tone?: Ton;
}) {
  const kolor = tone === "up" ? S.up : tone === "down" ? S.down : S.ink;
  return (
    <div
      style={{
        background: S.card,
        border: `1px solid ${S.line}`,
        borderRadius: 10,
        padding: "12px 14px",
        minWidth: 0,
      }}
    >
      <div style={{ fontSize: 12, color: S.muted, marginBottom: 4 }}>{label}</div>
      <div
        style={{
          fontSize: 19,
          fontWeight: 700,
          color: kolor,
          fontVariantNumeric: "tabular-nums",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {value}
      </div>
      {sub && <div style={{ fontSize: 11, color: S.muted, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        border: `1px solid ${S.line}`,
        borderRadius: 8,
        padding: "10px 10px",
        fontSize: 16,
        minHeight: 44,
        background: "#fff",
        color: S.ink,
        width: "100%",
        boxSizing: "border-box",
        fontVariantNumeric: "tabular-nums",
        ...props.style,
      }}
    />
  );
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      style={{
        border: `1px solid ${S.line}`,
        borderRadius: 8,
        padding: "10px 10px",
        fontSize: 16,
        minHeight: 44,
        background: "#fff",
        color: S.ink,
        width: "100%",
        boxSizing: "border-box",
        ...props.style,
      }}
    />
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { kind?: "primary" | "ghost" | "danger" };

export function Btn({ children, kind = "primary", ...rest }: BtnProps) {
  const styles = {
    primary: { background: S.up, color: "#fff", border: "none" },
    ghost: { background: "transparent", color: S.ink, border: `1px solid ${S.line}` },
    danger: { background: "transparent", color: S.down, border: `1px solid ${S.line}` },
  }[kind];
  return (
    <button
      type="button"
      {...rest}
      style={{
        ...styles,
        borderRadius: 8,
        padding: "10px 16px",
        fontSize: 14,
        fontWeight: 600,
        minHeight: 44,
        cursor: "pointer",
        ...rest.style,
      }}
    >
      {children}
    </button>
  );
}

export function MiniBtn(props: BtnProps) {
  return (
    <Btn
      kind="ghost"
      {...props}
      style={{ padding: "8px 12px", fontSize: 13, minHeight: 38, ...props.style }}
    />
  );
}

export function UsunBtn({ onClick, label }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label || "Usuń"}
      title={label || "Usuń"}
      style={{
        border: "none",
        background: "none",
        color: S.down,
        cursor: "pointer",
        width: 36,
        height: 36,
        minWidth: 36,
        fontSize: 18,
        lineHeight: 1,
        borderRadius: 8,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      ×
    </button>
  );
}

export function Sekcja({
  tytul,
  opis,
  prawa,
  children,
}: {
  tytul: string;
  opis?: ReactNode;
  prawa?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        background: S.card,
        border: `1px solid ${S.line}`,
        borderRadius: 10,
        padding: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: opis ? 4 : 10,
          gap: 8,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700 }}>{tytul}</div>
        {prawa}
      </div>
      {opis && (
        <div style={{ fontSize: 12, color: S.muted, marginBottom: 10, lineHeight: 1.5 }}>{opis}</div>
      )}
      {children}
    </div>
  );
}

/** Pasek ostrzeżenia — np. przekroczony drugi próg podatkowy. */
export function Ostrzezenie({
  ton = "uwaga",
  tytul,
  children,
}: {
  ton?: "uwaga" | "alarm" | "info";
  tytul: string;
  children?: ReactNode;
}) {
  const kolory = {
    uwaga: { tlo: "#FDF6E7", ramka: S.accent, tekst: "#6B4E12" },
    alarm: { tlo: "#FBEDEA", ramka: S.down, tekst: "#7A2A1E" },
    info: { tlo: "#EAF3EF", ramka: S.up, tekst: "#11402F" },
  }[ton];
  return (
    <div
      role="status"
      style={{
        background: kolory.tlo,
        border: `1px solid ${kolory.ramka}`,
        borderLeft: `4px solid ${kolory.ramka}`,
        borderRadius: 10,
        padding: "12px 14px",
        color: kolory.tekst,
        fontSize: 13,
        lineHeight: 1.55,
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: children ? 4 : 0 }}>{tytul}</div>
      {children}
    </div>
  );
}

export const inpS = { padding: "8px 8px", fontSize: 16, minHeight: 40 } as const;

export const siatka = (min: number) => ({
  display: "grid" as const,
  gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
  gap: 10,
});

export const ZAKLADKI = [
  "Dashboard",
  "Pozycje",
  "Transakcje",
  "Cele",
  "Oszczędności",
  "Zobowiązania",
  "Budżet",
  "PIT roczny",
  "Podatek giełdowy",
  "Historia",
] as const;

export type Zakladka = (typeof ZAKLADKI)[number];
