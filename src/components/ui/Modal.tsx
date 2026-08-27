"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Modal oparty na natywnym <dialog>: pułapka fokusu, Escape i tło pochodzą
 * z przeglądarki, więc nie odtwarzamy ich w JS.
 *
 * Warianty w systemie:
 *  — `default`  : okno na środku (dodawanie, udostępnianie, samouczek),
 *  — `alert`    : potwierdzenie akcji nieodwracalnej, dwa przyciski,
 *  — `sheet`    : arkusz wyjeżdżający od dołu, domyślny na telefonie.
 */

export type ModalVariant = "default" | "alert" | "sheet";

export default function Modal({
  open,
  onClose,
  title,
  description,
  variant = "default",
  footer,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  variant?: ModalVariant;
  footer?: ReactNode;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const surface =
    variant === "sheet"
      ? "mt-auto mb-0 w-full max-w-full rounded-t-2xl sm:mx-auto sm:mb-auto sm:max-w-125 sm:rounded-2xl"
      : "m-auto w-[calc(100%-2rem)] max-w-125 rounded-lg";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // kliknięcie w tło zamyka okno; w arkuszu i tak zamyka gest w dół
        if (e.target === ref.current && variant !== "alert") onClose();
      }}
      aria-labelledby="modal-title"
      aria-describedby={description ? "modal-desc" : undefined}
      className={`${surface} bg-white p-0 shadow-card backdrop:bg-black/40 open:flex open:flex-col`}
    >
      {variant === "sheet" && (
        <span aria-hidden className="mx-auto mt-3 h-1 w-10 rounded-full bg-gray-200 sm:hidden" />
      )}

      <div className="flex items-start justify-between gap-4 p-6 pb-2">
        <div className="flex flex-col gap-1">
          <h2 id="modal-title" className="text-xl font-bold leading-7 text-gray-900">
            {title}
          </h2>
          {description && (
            <p id="modal-desc" className="text-base leading-6 text-gray-600">
              {description}
            </p>
          )}
        </div>
        {variant !== "alert" && (
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 -mt-2 inline-flex size-11 shrink-0 items-center justify-center text-gray-400 transition-colors hover:text-gray-900"
          >
            <span className="sr-only">Zamknij</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        )}
      </div>

      {children && <div className="px-6 py-2 text-base leading-relaxed text-gray-600">{children}</div>}

      {footer && (
        <div className="flex flex-col gap-3 p-6 pt-4 sm:flex-row sm:justify-end">{footer}</div>
      )}
    </dialog>
  );
}
