/** Dane globalne serwisu — kolejność i treści zgodne z makietą WEB_SD. */

export type NavLink = {
  label: string;
  href: string;
  /** Miejsce na rozwijane menu zapowiedziane w adnotacji projektowej. */
  children?: NavLink[];
};

export const navLinks: NavLink[] = [
  { label: "Oferta", href: "/oferta" },
  { label: "Produkty", href: "/produkty" },
  { label: "Realizacje", href: "/realizacje" },
  { label: "Blog", href: "/blog" },
  { label: "Pomoc", href: "/pomoc" },
];

export const contact = {
  phone: "508 582 856",
  phoneRaw: "+48508582856",
  fax: "58/550 01 83",
  email: "biuro@sportdata.pl",
  street: "ul. Kasztanowa 13a,",
  city: "81-515 Gdynia",
  hours: "Jesteśmy dla Państwa dostępni\nod poniedziałku do piątku\nw godzinach 8-16.",
};

export const footerLinks: NavLink[][] = [
  [
    { label: "Pomoc techniczna", href: "/pomoc" },
    { label: "Kontakt", href: "/kontakt" },
    { label: "Oferta", href: "/oferta" },
    { label: "Produkty", href: "/produkty" },
    { label: "Realizacje", href: "/realizacje" },
  ],
  [
    { label: "Blog", href: "/blog" },
    { label: "Strona główna", href: "/" },
  ],
];

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: "/img/icon-facebook.svg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "/img/icon-linkedin.svg" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: "/img/icon-instagram.svg" },
];
