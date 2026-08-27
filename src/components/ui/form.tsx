import type {
  ComponentPropsWithoutRef,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

/*
 * Pola formularza. W makiecie WEB_SD są tylko dwa gotowe bloki „Form”
 * (realizacje, kontakt), więc kontrolki opisujemy tu jako pełny zestaw —
 * inaczej każdy nowy formularz wymyślałby je od nowa.
 *
 * Wspólne zasady: wysokość 48 px (cel dotykowy), obrys gray-200, focus
 * w kolorze marki, komunikat błędu zawsze pod polem i powiązany przez
 * aria-describedby.
 */

const control =
  "w-full rounded-lg border bg-white px-4 py-3 text-base leading-6 text-gray-900 transition-colors placeholder:text-gray-300 focus:border-brand-700 focus:outline-none disabled:bg-gray-50 disabled:text-gray-300";

const stateBorder = (invalid?: boolean) =>
  invalid ? "border-[#c60000]" : "border-gray-200 hover:border-gray-400";

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (props: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
};

/** Etykieta + podpowiedź + błąd. Zawsze owija kontrolkę — nie używamy placeholdera zamiast etykiety. */
export function Field({ id, label, hint, error, required, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-base font-medium leading-6 text-gray-800">
        {label}
        {required && (
          <span className="ml-1 text-brand-700" aria-hidden>
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="text-sm leading-5 text-gray-400">
          {hint}
        </p>
      )}
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error && (
        <p id={errorId} role="alert" className="text-sm leading-5 text-[#c60000]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  invalid,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"input"> & { invalid?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={`${control} ${stateBorder(invalid)} ${className}`}
    />
  );
}

export function Textarea({
  invalid,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"textarea"> & { invalid?: boolean }) {
  return (
    <textarea
      {...props}
      aria-invalid={invalid || undefined}
      className={`${control} ${stateBorder(invalid)} min-h-32 resize-y ${className}`}
    />
  );
}

export function Select({
  invalid,
  className = "",
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select
        {...props}
        aria-invalid={invalid || undefined}
        className={`${control} ${stateBorder(invalid)} appearance-none pr-10 ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

type ChoiceProps = ComponentPropsWithoutRef<"input"> & { label: string; hint?: string };

/** Checkbox i radio dzielą układ: kontrolka 20 px, etykieta klikalna, cel dotykowy 44 px. */
export function Checkbox({ label, hint, className = "", ...props }: ChoiceProps) {
  return (
    <label className={`flex min-h-11 cursor-pointer items-start gap-3 py-1.5 ${className}`}>
      <input
        type="checkbox"
        {...props}
        className="mt-0.5 size-5 shrink-0 appearance-none rounded-sm border border-gray-200 bg-white bg-center bg-no-repeat transition-colors checked:border-brand-700 checked:bg-brand-700 checked:[background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22><path d=%22m5 12 5 5 9-9%22/></svg>')]"
      />
      <span className="flex flex-col">
        <span className="text-base leading-6 text-gray-800">{label}</span>
        {hint && <span className="text-sm leading-5 text-gray-400">{hint}</span>}
      </span>
    </label>
  );
}

export function Radio({ label, hint, className = "", ...props }: ChoiceProps) {
  return (
    <label className={`flex min-h-11 cursor-pointer items-start gap-3 py-1.5 ${className}`}>
      <input
        type="radio"
        {...props}
        className="mt-0.5 size-5 shrink-0 appearance-none rounded-full border border-gray-200 bg-white transition-colors checked:border-6 checked:border-brand-700"
      />
      <span className="flex flex-col">
        <span className="text-base leading-6 text-gray-800">{label}</span>
        {hint && <span className="text-sm leading-5 text-gray-400">{hint}</span>}
      </span>
    </label>
  );
}
