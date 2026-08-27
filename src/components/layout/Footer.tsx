import Image from "next/image";
import Link from "next/link";
import { contact, footerLinks, socialLinks } from "@/content/site";

const contactBlocks = [
  {
    icon: "/img/icon-phone.svg",
    title: "Telefon",
    text: contact.hours,
    values: [`tel. ${contact.phone}`, `tel./fax: ${contact.fax}`],
    href: `tel:${contact.phoneRaw}`,
  },
  {
    icon: "/img/icon-pin.svg",
    title: "Biuro",
    text: "W celu obejrzenia urządzeń umawiamy się z klientami indywidualnie.",
    values: [contact.street, contact.city],
  },
  {
    icon: "/img/icon-mail.svg",
    title: "E-mail",
    text: "Zachęcamy do załączenia od razu jak największej ilości informacji.",
    values: [contact.email],
    href: `mailto:${contact.email}`,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900 text-white">
      {/*
        Tło z makiety: poświata w kolorze marki w lewym dolnym rogu i cieplejszy
        narożnik po prawej u góry. Kadrujemy od lewej dolnej krawędzi, żeby przy
        wysokiej stopce na telefonie poświata została w kadrze.
      */}
      <Image
        src="/img/footer-bg.jpg"
        alt=""
        fill
        aria-hidden
        priority={false}
        sizes="100vw"
        className="object-cover object-left-bottom"
      />

      <div className="relative container-page section-y flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-10">
          <div className="flex flex-col gap-12 lg:w-[864px] lg:gap-20">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
              {contactBlocks.map((block) => (
                <div key={block.title} className="flex flex-col gap-3">
                  <Image
                    src={block.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5"
                  />
                  <div className="flex max-w-[220px] flex-col gap-5">
                    <div className="flex flex-col gap-1">
                      <h2 className="text-lg font-bold leading-[1.3] text-gray-25 lg:text-xl">
                        {block.title}
                      </h2>
                      <p className="whitespace-pre-line text-sm leading-relaxed text-gray-200">
                        {block.text}
                      </p>
                    </div>
                    <p className="flex flex-col text-base font-medium leading-relaxed tracking-[0.02em] text-gray-25">
                      {block.values.map((value) =>
                        block.href ? (
                          <a key={value} href={block.href} className="hover:text-brand-500">
                            {value}
                          </a>
                        ) : (
                          <span key={value}>{value}</span>
                        ),
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/" className="flex w-fit flex-col items-center" aria-label="Sport Data">
              <Image
                src="/img/footer-logo.svg"
                alt="Sport Data"
                width={249}
                height={64}
                className="h-12 w-auto lg:h-16"
              />
              <Image
                src="/img/footer-tagline.svg"
                alt="Open yourself to safety"
                width={222}
                height={10}
                className="mt-1 h-2 w-auto lg:h-2.5"
              />
            </Link>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-10 lg:items-end">
            <nav aria-label="Stopka" className="flex flex-col gap-4 lg:max-w-80 lg:w-full">
              {footerLinks.map((group, i) => (
                <ul key={i} className="flex flex-col gap-4">
                  {group.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-base font-semibold leading-relaxed text-white transition-colors hover:text-brand-500"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </nav>

            <ul className="flex gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-opacity hover:opacity-70"
                  >
                    <span className="sr-only">{social.label}</span>
                    <Image
                      src={social.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-8">
          <hr className="border-gray-200/50" />
          <div className="flex flex-col gap-3 text-sm leading-relaxed text-white sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Sportdata. All rights reserved.</p>
            <Link href="/polityka-prywatnosci" className="underline hover:text-brand-500">
              Polityka prywatności
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
