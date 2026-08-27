import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger" | "link";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-[0.02em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "border border-brand-500 bg-brand-700 text-white shadow-brand hover:bg-brand-600 active:bg-brand-900",
  secondary:
    "border border-[#efefef] bg-white text-gray-600 shadow-soft hover:border-gray-200 hover:text-gray-900",
  // Akcja nieodwracalna: kolor funkcyjny „error”, nigdy pomarańcz marki.
  danger: "border border-[#c60000] bg-[#c60000] text-white hover:bg-[#f70000] active:bg-[#630000]",
  link: "text-brand-700 hover:text-brand-900",
};

const sizes: Record<Size, string> = {
  // mobile-first: mniejszy target na telefonie, docelowe 24px/12px z Figmy od `lg`
  md: "px-4 py-2.5 text-base leading-6 lg:px-5 lg:py-3",
  lg: "px-5 py-3 text-base leading-6 lg:px-6 lg:text-xl lg:leading-6",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type LinkRest = Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children">;
type ButtonRest = Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

type Props = BaseProps & ((LinkRest & { href: string }) | (ButtonRest & { href?: never }));

export default function Button({
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...rest
}: Props) {
  const cls = [base, variants[variant], variant === "link" ? "" : sizes[size], className]
    .filter(Boolean)
    .join(" ");

  if (typeof rest.href === "string") {
    const { href, ...linkRest } = rest as LinkRest & { href: string };
    return (
      <Link href={href} className={cls} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...(rest as ButtonRest)}>
      {children}
    </button>
  );
}
