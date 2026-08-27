import type { ReactNode } from "react";
import type { Scale, TypeGroup } from "@/content/design-system";

/* ------------------------------------------------------------------ *
 * Prymitywy dokumentacji. Język wizualny inspirowany Carbon Design
 * System: zero zaokrągleń, cienkie linie 1 px, gęsta siatka, nazwy
 * tokenów pisane krojem monospace.
 * ------------------------------------------------------------------ */

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-[#e0e0e0] py-12 first:border-t-0 lg:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#6f6f6f]">{eyebrow}</p>
      <h2 className="mt-3 text-[32px] font-light leading-[1.15] tracking-[-0.02em] text-[#161616] lg:text-[42px]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-2xl text-base leading-7 text-[#525252]">{lead}</p>}
      <div className="mt-8 lg:mt-10">{children}</div>
    </section>
  );
}

export function SubHeading({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <div className="mb-4">
      <h3 className="text-xl font-medium leading-7 text-[#161616]">{children}</h3>
      {note && <p className="mt-1 max-w-2xl text-sm leading-6 text-[#525252]">{note}</p>}
    </div>
  );
}

export function Token({ children }: { children: string }) {
  return (
    <code className="font-mono text-[13px] leading-5 text-[#161616]">{children}</code>
  );
}

/** Ramka na żywy komponent — treść na siatce, pod spodem opis. */
export function Preview({
  children,
  label,
  description,
  dark = false,
}: {
  children: ReactNode;
  label: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <figure className="border border-[#e0e0e0]">
      <div
        className={`flex flex-wrap items-center gap-4 p-6 lg:p-8 ${
          dark ? "bg-[#161616]" : "bg-[#f4f4f4]"
        }`}
      >
        {children}
      </div>
      <figcaption className="border-t border-[#e0e0e0] bg-white px-4 py-3">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#6f6f6f]">{label}</span>
        {description && <p className="mt-1 text-sm leading-6 text-[#525252]">{description}</p>}
      </figcaption>
    </figure>
  );
}

export function ColorScale({ scale }: { scale: Scale }) {
  return (
    <div className="mb-10">
      <SubHeading note={scale.description}>{scale.name}</SubHeading>
      <ul className="grid grid-cols-2 border border-[#e0e0e0] sm:grid-cols-3 lg:grid-cols-4">
        {scale.swatches.map((s) => (
          <li
            key={s.token}
            className="flex min-h-24 flex-col justify-between border-r border-b border-[#e0e0e0] p-3 last:border-r-0"
            style={{ backgroundColor: s.value, color: s.onDark ? "#ffffff" : "#161616" }}
          >
            <span className="font-mono text-[13px] leading-5">{s.token}</span>
            <span className="font-mono text-xs uppercase opacity-80">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TypeTable({ group }: { group: TypeGroup }) {
  return (
    <div className="mb-10">
      <SubHeading note={group.description}>{group.name}</SubHeading>
      <div className="border border-[#e0e0e0]">
        {group.tokens.map((t) => (
          <div
            key={t.token}
            className="grid gap-3 border-b border-[#e0e0e0] p-4 last:border-b-0 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-baseline lg:gap-6"
          >
            <div className="flex flex-col gap-1">
              <Token>{t.token}</Token>
              <span className="font-mono text-xs text-[#6f6f6f]">
                {t.size}/{t.lineHeight} · {t.tracking} · {t.weight}
              </span>
            </div>
            <p
              className="overflow-hidden text-ellipsis whitespace-nowrap text-[#161616]"
              style={{
                fontSize: `min(${t.size}px, 8vw)`,
                lineHeight: 1.1,
                letterSpacing: t.tracking.endsWith("%")
                  ? `${parseFloat(t.tracking) / 100}em`
                  : t.tracking,
                fontWeight: t.weight,
              }}
            >
              {t.sample ?? "Kontrola dostępu"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto border border-[#e0e0e0] bg-[#161616] p-4 text-[13px] leading-6 text-[#f4f4f4]">
      <code className="font-mono">{code}</code>
    </pre>
  );
}

export function DoDont({ items }: { items: { ok: boolean; text: string }[] }) {
  return (
    <ul className="grid gap-px border border-[#e0e0e0] bg-[#e0e0e0] sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.text} className="flex gap-3 bg-white p-4">
          <span
            aria-hidden
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center text-xs font-bold text-white ${
              item.ok ? "bg-[#248a2d]" : "bg-[#c60000]"
            }`}
          >
            {item.ok ? "✓" : "✕"}
          </span>
          <span className="text-sm leading-6 text-[#161616]">
            <span className="sr-only">{item.ok ? "Zalecane: " : "Niezalecane: "}</span>
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
