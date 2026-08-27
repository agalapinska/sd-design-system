import Link from "next/link";

/*
 * Nawigacja pomocnicza dla podstron z sekcji CMS: okruszki, paginacja
 * i zakładki. Nie ma ich w makiecie strony głównej, ale bez nich nie da się
 * zbudować listy realizacji, wpisu blogowego ani karty produktu.
 */

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Okruszki">
      <ol className="flex flex-wrap items-center gap-2 text-sm leading-6 text-gray-400">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} className="transition-colors hover:text-brand-700">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className="text-gray-600">
                  {item.label}
                </span>
              )}
              {!last && (
                <span aria-hidden className="text-gray-200">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Pagination({
  page,
  pages,
  hrefFor,
}: {
  page: number;
  pages: number;
  hrefFor: (page: number) => string;
}) {
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginacja" className="flex items-center justify-between gap-4 border-t border-gray-100 pt-4">
      <Link
        href={hrefFor(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={`inline-flex min-h-11 items-center gap-2 px-2 text-base font-medium ${
          page === 1 ? "pointer-events-none text-gray-200" : "text-gray-600 hover:text-brand-700"
        }`}
      >
        <span aria-hidden>←</span> Poprzednia
      </Link>

      <ul className="hidden items-center gap-1 sm:flex">
        {numbers.map((n) => (
          <li key={n}>
            <Link
              href={hrefFor(n)}
              aria-current={n === page ? "page" : undefined}
              className={`inline-flex size-11 items-center justify-center text-base font-medium transition-colors ${
                n === page
                  ? "bg-brand-700 text-white"
                  : "text-gray-600 hover:bg-brand-50 hover:text-brand-900"
              }`}
            >
              {n}
            </Link>
          </li>
        ))}
      </ul>

      <span className="text-sm text-gray-400 sm:hidden">
        {page} z {pages}
      </span>

      <Link
        href={hrefFor(Math.min(pages, page + 1))}
        aria-disabled={page === pages}
        className={`inline-flex min-h-11 items-center gap-2 px-2 text-base font-medium ${
          page === pages ? "pointer-events-none text-gray-200" : "text-gray-600 hover:text-brand-700"
        }`}
      >
        Następna <span aria-hidden>→</span>
      </Link>
    </nav>
  );
}

/** Specyfikacja techniczna urządzenia — na mobile zamienia się w listę par. */
export function SpecTable({
  caption,
  rows,
}: {
  caption: string;
  rows: { name: string; value: string }[];
}) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name} className="border-b border-gray-100 last:border-b-0">
            <th
              scope="row"
              className="w-1/2 py-3 pr-4 align-top text-sm font-medium leading-6 text-gray-500 sm:w-2/5 sm:text-base"
            >
              {row.name}
            </th>
            <td className="py-3 align-top text-sm leading-6 text-gray-900 sm:text-base">
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
