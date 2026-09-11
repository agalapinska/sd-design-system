import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finanse — portfel, budżet i podatki",
  description:
    "Prywatny tracker: portfel inwestycyjny, konta oszczędnościowe, kredyty i raty, budżet domowy oraz symulacja rocznego PIT ze wspólnym rozliczeniem małżonków.",
  robots: { index: false, follow: false, nocache: true },
};

export default function PortfelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
