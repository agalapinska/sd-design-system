import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System — Sport Data i SD Park",
  description:
    "Kolory, typografia, siatka i komponenty marek Sport Data oraz SD Park. Tokeny pochodzą z brandbooka „SD: Brand system” i są zaimplementowane w kodzie strony.",
  robots: { index: false, follow: false },
};

export default function DesignSystemLayout({ children }: LayoutProps<"/design-system">) {
  return children;
}
