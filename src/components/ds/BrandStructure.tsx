"use client";

import { useState } from "react";
import { brandStructure, type StructureNode } from "@/content/design-system";

/**
 * Uproszczona mapa systemu identyfikacji. W brandbooku jest to mapa myśli
 * o wymiarach 6 000 × 33 000 px — nie da się jej czytać. Tutaj ta sama treść
 * jest drzewem: rozwijasz gałąź, którą chcesz zobaczyć, a status mówi, ile
 * z niej jest już opisane w tym design systemie.
 */

const stateStyle: Record<StructureNode["state"], { dot: string; label: string }> = {
  done: { dot: "bg-[#248a2d]", label: "opisane" },
  partial: { dot: "bg-[#d6b322]", label: "częściowo" },
  todo: { dot: "bg-[#cdcdcd]", label: "do zrobienia" },
};

function Node({ node, depth }: { node: StructureNode; depth: number }) {
  const [open, setOpen] = useState(depth === 0);
  const hasChildren = Boolean(node.children?.length);
  const state = stateStyle[node.state];

  return (
    <li>
      <div
        className={`flex items-center gap-2 border-b border-[#e0e0e0] ${
          depth === 0 ? "py-3" : "py-2"
        }`}
        style={{ paddingLeft: depth * 16 }}
      >
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex size-6 shrink-0 items-center justify-center text-[#525252] hover:text-[#161616]"
          >
            <span className="sr-only">{open ? "Zwiń" : "Rozwiń"} — {node.label}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
              className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`}
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        ) : (
          <span className="size-6 shrink-0" aria-hidden />
        )}

        <span
          aria-hidden
          className={`size-2 shrink-0 rounded-full ${state.dot}`}
          title={state.label}
        />

        {node.href ? (
          <a
            href={node.href}
            className={`${depth === 0 ? "text-base font-medium" : "text-sm"} text-[#161616] underline-offset-2 hover:underline`}
          >
            {node.label}
          </a>
        ) : (
          <span className={depth === 0 ? "text-base font-medium" : "text-sm text-[#525252]"}>
            {node.label}
          </span>
        )}

        <span className="ml-auto shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f]">
          {state.label}
        </span>
      </div>

      {hasChildren && open && (
        <ul>
          {node.children!.map((child) => (
            <Node key={child.label} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function BrandStructure() {
  const [allOpen, setAllOpen] = useState(false);

  return (
    <div className="border border-[#e0e0e0]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e0e0e0] bg-[#f4f4f4] px-4 py-3">
        <ul className="flex flex-wrap gap-4 text-xs text-[#525252]">
          {(Object.keys(stateStyle) as StructureNode["state"][]).map((key) => (
            <li key={key} className="flex items-center gap-2">
              <span aria-hidden className={`size-2 rounded-full ${stateStyle[key].dot}`} />
              {stateStyle[key].label}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setAllOpen((v) => !v)}
          className="text-xs font-medium text-[#161616] underline underline-offset-2"
        >
          {allOpen ? "Zwiń wszystko" : "Rozwiń wszystko"}
        </button>
      </div>

      <ul key={String(allOpen)}>
        {allOpen ? (
          <ExpandedRoot />
        ) : (
          <Node node={brandStructure} depth={0} />
        )}
      </ul>
    </div>
  );
}

/** Wariant „rozwiń wszystko” — te same dane, każdy węzeł otwarty. */
function ExpandedRoot() {
  const render = (node: StructureNode, depth: number): React.ReactNode => {
    const state = stateStyle[node.state];
    return (
      <li key={`${depth}-${node.label}`}>
        <div
          className={`flex items-center gap-2 border-b border-[#e0e0e0] ${depth === 0 ? "py-3" : "py-2"}`}
          style={{ paddingLeft: depth * 16 + 24 }}
        >
          <span aria-hidden className={`size-2 shrink-0 rounded-full ${state.dot}`} />
          {node.href ? (
            <a
              href={node.href}
              className={`${depth === 0 ? "text-base font-medium" : "text-sm"} text-[#161616] underline-offset-2 hover:underline`}
            >
              {node.label}
            </a>
          ) : (
            <span className={depth === 0 ? "text-base font-medium" : "text-sm text-[#525252]"}>
              {node.label}
            </span>
          )}
          <span className="ml-auto shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f]">
            {state.label}
          </span>
        </div>
        {node.children?.map((child) => render(child, depth + 1))}
      </li>
    );
  };

  return <>{render(brandStructure, 0)}</>;
}
