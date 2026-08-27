"use client";

import { useRef, useState } from "react";

/**
 * Wgrywanie plików — rzut obiektu, dokumentacja przetargowa, zdjęcie usterki
 * w zgłoszeniu serwisowym.
 *
 * Pole to `label` z ukrytym `input[type=file]`, więc działa z klawiatury tak samo
 * jak myszą; przeciąganie jest dodatkiem, nie jedyną drogą.
 */
export default function Upload({
  id = "upload",
  accept = ".pdf,.dwg,.png,.jpg",
  hint = "PDF, DWG, PNG lub JPG do 20 MB",
}: {
  id?: string;
  accept?: string;
  hint?: string;
}) {
  const [files, setFiles] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (list: FileList | null) => {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list).map((f) => f.name)]);
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-8 text-center transition-colors ${
          dragging ? "border-brand-700 bg-brand-50" : "border-gray-200 bg-gray-50 hover:border-gray-400"
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-700" aria-hidden>
          <path d="M12 16V4m0 0L8 8m4-4 4 4" />
          <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
        <span className="text-base font-medium text-gray-800">
          Przeciągnij pliki albo <span className="text-brand-700 underline">wybierz z dysku</span>
        </span>
        <span className="text-sm text-gray-400">{hint}</span>
        <input
          ref={inputRef}
          id={id}
          type="file"
          multiple
          accept={accept}
          className="sr-only"
          onChange={(e) => add(e.target.files)}
        />
      </label>

      {files.length > 0 && (
        <ul className="flex flex-col gap-2" aria-label="Wgrane pliki">
          {files.map((name, i) => (
            <li
              key={`${name}-${i}`}
              className="flex items-center justify-between gap-3 border border-gray-100 px-4 py-3"
            >
              <span className="truncate text-base text-gray-800">{name}</span>
              <button
                type="button"
                onClick={() => setFiles((prev) => prev.filter((_, index) => index !== i))}
                className="shrink-0 text-sm font-medium text-gray-400 transition-colors hover:text-[#c60000]"
              >
                Usuń<span className="sr-only"> {name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
