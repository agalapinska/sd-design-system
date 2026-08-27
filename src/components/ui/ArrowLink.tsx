import Image from "next/image";
import Link from "next/link";

type Props = {
  href: string;
  children: string;
  className?: string;
};

/** Tekstowy link akcji z ikoną „arrow-up-right” (eksport z Figmy, 20×20). */
export default function ArrowLink({ href, children, className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`group -my-2 inline-flex min-h-11 items-center gap-2 py-2 font-display text-base font-semibold leading-6 text-brand-700 transition-colors hover:text-brand-900 ${className}`}
    >
      {children}
      <Image
        src="/img/arrow-up-right.svg"
        alt=""
        width={20}
        height={20}
        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
