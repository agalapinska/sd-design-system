import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import StatusBadge, { type DeviceStatus } from "@/components/ui/StatusBadge";

/*
 * Karty, które nie występują w makiecie strony, ale są potrzebne w panelu
 * TicketAPI i w procesie ofertowym.
 */

/** Karta główna — kafel wiodący sekcji: obraz, tytuł, opis, akcja. */
export function MainCard({
  href,
  image,
  imageAlt,
  eyebrow,
  title,
  text,
  action,
}: {
  href: string;
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  text: string;
  action: string;
}) {
  return (
    <article className="group relative flex w-full flex-col overflow-hidden border border-gray-100 bg-white transition-shadow hover:shadow-card">
      <div className="relative aspect-16/9 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-brand-700">{eyebrow}</p>
        )}
        <h3 className="text-2xl font-bold leading-8 text-gray-900">
          <Link href={href} className="after:absolute after:inset-0 hover:text-brand-700">
            {title}
          </Link>
        </h3>
        <p className="text-base leading-relaxed text-gray-600">{text}</p>
        <span className="mt-auto pt-2 text-base font-semibold text-brand-700">{action} →</span>
      </div>
    </article>
  );
}

/**
 * Karta wyboru konta — wybór obiektu lub organizacji po zalogowaniu do panelu.
 * Cała karta jest kontrolką radio, więc działa z klawiatury i czytnika ekranu.
 */
export function AccountCard({
  name,
  role,
  status,
  devices,
  checked,
  onChange,
  groupName = "account",
}: {
  name: string;
  role: string;
  status: DeviceStatus;
  devices: number;
  checked?: boolean;
  onChange?: () => void;
  groupName?: string;
}) {
  return (
    <label
      className={`flex w-full cursor-pointer items-start gap-4 border p-4 transition-colors ${
        checked ? "border-brand-700 bg-brand-50" : "border-gray-200 bg-white hover:border-gray-400"
      }`}
    >
      <input
        type="radio"
        name={groupName}
        checked={checked}
        onChange={onChange}
        className="mt-1 size-5 shrink-0 appearance-none rounded-full border border-gray-200 bg-white transition-colors checked:border-6 checked:border-brand-700"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold leading-6 text-gray-900">{name}</span>
          <StatusBadge status={status} />
        </span>
        <span className="text-sm leading-6 text-gray-500">{role}</span>
        <span className="text-sm leading-6 text-gray-400">{devices} urządzeń w obiekcie</span>
      </span>
    </label>
  );
}

/** Kafel liczbowy z prezentacji — etykieta, liczba w pomarańczu, opis. */
export function StatTile({
  label,
  value,
  description,
  dark = true,
}: {
  label: string;
  value: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1 ${dark ? "text-white" : "text-gray-900"}`}>
      <span className={`text-base leading-6 ${dark ? "text-white" : "text-gray-600"}`}>{label}</span>
      <span className="text-[40px] font-medium leading-[1.1] tracking-[-0.02em] text-brand-700 lg:text-[48px]">
        {value}
      </span>
      <span className="text-lg leading-7">{description}</span>
    </div>
  );
}

/** Sparkline — mikrowykres trendu w kolorze marki, zgodny z biblioteką IBM Data Visualization. */
export function Sparkline({
  points,
  label,
  width = 160,
  height = 48,
}: {
  points: number[];
  label: string;
  width?: number;
  height?: number;
}) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = max - min || 1;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [i * step, height - ((p - min) / span) * (height - 4) - 2]);
  const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${width} ${height} L0 ${height} Z`;

  return (
    <figure className="flex flex-col gap-2">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
        <defs>
          <linearGradient id={`spark-${label.replace(/\W/g, "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ed7c00" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ed7c00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#spark-${label.replace(/\W/g, "")})`} />
        <path d={line} fill="none" stroke="#ed7c00" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <figcaption className="text-sm text-gray-500">{label}</figcaption>
    </figure>
  );
}

/** Ramka pomiarowa — tak dokumentujemy kluczowe komponenty (redline z brandbooka). */
export function Redline({
  children,
  specs,
}: {
  children: ReactNode;
  specs: { label: string; value: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-center border border-dashed border-brand-500 bg-brand-25 p-8">
        {children}
      </div>
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {specs.map((s) => (
          <div key={s.label} className="flex justify-between gap-4 border-b border-gray-100 pb-1">
            <dt className="text-sm text-gray-500">{s.label}</dt>
            <dd className="font-mono text-xs text-gray-900">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
