import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agalapinska.github.io/sd-design-system"),
  // Podgląd roboczy z materiałem wewnętrznym — poza wynikami wyszukiwania.
  robots: { index: false, follow: false, nocache: true },
  title: {
    default: "Sport Data — kompleksowy system kontroli dostępu",
    template: "%s | Sport Data",
  },
  description:
    "Tworzymy kompleksowy system kontroli dostępu dla Twojego bezpieczeństwa. Łączymy urządzenia i jeden zoptymalizowany system, z którego zarządzasz wieloma obiektami.",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Sport Data",
    title: "Sport Data — kompleksowy system kontroli dostępu",
    description:
      "Ponad 20 lat doświadczenia w systemach kontroli dostępu na obiektach sportowych, targowych i komercyjnych.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${roboto.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
