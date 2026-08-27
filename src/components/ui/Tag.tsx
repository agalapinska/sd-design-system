import Link from "next/link";

type Props = {
  children: string;
  /**
   * Tag jest powiązany z konkretnym produktem (adnotacja z Figmy: „Oferta i produkty”),
   * więc gdy znamy docelowy adres — renderujemy go jako link.
   */
  href?: string;
};

const styles =
  "inline-flex bg-brand-50 px-2 py-1 text-xs font-semibold leading-relaxed text-brand-900 sm:text-sm";

export default function Tag({ children, href }: Props) {
  if (href) {
    return (
      <Link href={href} className={`${styles} transition-colors hover:bg-brand-500/30`}>
        {children}
      </Link>
    );
  }

  return <span className={styles}>{children}</span>;
}
