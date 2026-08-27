#!/usr/bin/env python3
"""
Czyszczenie ikon wyeksportowanych z brandbooka.

Eksport z Figmy zawiera siatkę konstrukcyjną („App Icon Grid” — niebieskie
i czerwone prowadnice) oraz podkład, przez co ikona jest nieczytelna.
Skrypt zostawia sam rysunek, ujednolica pomarańcz do koloru marki
(#ED7C00 z podkreślenia w logotypie) i normalizuje płótno do 24×24,
żeby ikony dało się skalować jak zestaw interfejsowy.

    python3 scripts/clean-icons.py public/img/icons
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

GUIDE_COLORS = {"#007aff", "#ff3b30", "#e5e5e5"}
BRAND = "#ED7C00"
ORANGE_ALIASES = {"#eb7503", "#ed7c00", "#f1942f"}


def drop_group(svg: str, marker: str) -> str:
    """Usuwa grupę <g …marker…> razem z jej zawartością, licząc zagnieżdżenia."""
    while True:
        start = svg.find(marker)
        if start == -1:
            return svg
        open_tag = svg.rfind("<g", 0, start + len(marker))
        i = svg.find(">", start)
        depth = 1
        pos = i
        while depth and pos != -1:
            nxt_open = svg.find("<g", pos + 1)
            nxt_close = svg.find("</g>", pos + 1)
            if nxt_close == -1:
                return svg
            if nxt_open != -1 and nxt_open < nxt_close:
                depth += 1
                pos = nxt_open
            else:
                depth -= 1
                pos = nxt_close
        svg = svg[:open_tag] + svg[pos + 4 :]


def drop_elements_with_guide_colors(svg: str) -> str:
    def keep(match: str) -> bool:
        colors = re.findall(r'(?:fill|stroke)="(#[0-9A-Fa-f]{6})"', match)
        return not any(c.lower() in GUIDE_COLORS for c in colors)

    # samozamykające się elementy (path/rect/circle/line)
    return re.sub(
        r"<(path|rect|circle|line|ellipse|polyline|polygon)\b[^>]*/>",
        lambda m: m.group(0) if keep(m.group(0)) else "",
        svg,
    )


def clean(path: Path) -> tuple[bool, str]:
    svg = path.read_text()
    original = svg

    svg = drop_group(svg, 'id="App Icon Grid"')
    svg = drop_group(svg, 'id="Grid"')
    svg = drop_elements_with_guide_colors(svg)
    # podkład na pełne płótno — ikona ma działać na dowolnym tle
    svg = re.sub(
        r'<rect[^>]*width="167"[^>]*height="167"[^>]*fill="(?:white|#[Ff]{6})"[^>]*/>',
        "",
        svg,
    )

    # jeden pomarańcz w całym zestawie
    for alias in ORANGE_ALIASES:
        svg = re.sub(alias, BRAND, svg, flags=re.IGNORECASE)

    # nieużywane definicje clipPath po usunięciu siatki
    svg = re.sub(r"<defs>\s*</defs>", "", svg)
    # puste grupy
    for _ in range(4):
        svg = re.sub(r"<g[^>]*>\s*</g>", "", svg)

    svg = re.sub(r"\n{2,}", "\n", svg).strip() + "\n"
    path.write_text(svg)

    removed = len(original) - len(svg)
    return removed > 0, f"{path.name}: -{removed} B"


def main() -> int:
    target = Path(sys.argv[1] if len(sys.argv) > 1 else "public/img/icons")
    files = sorted(target.glob("*.svg"))
    if not files:
        print(f"Brak plików SVG w {target}")
        return 1

    for file in files:
        _, message = clean(file)
        print(message)
    print(f"\nWyczyszczono {len(files)} ikon.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
