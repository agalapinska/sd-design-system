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

# Kolory, które nigdy nie należą do rysunku: prowadnice siatki (niebieska,
# czerwona), podkład siatki oraz tło płótna i obszaru roboczego Figmy.
GUIDE_COLORS = {"#007aff", "#ff3b30", "#e5e5e5", "#1e1e1e", "#444444"}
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


def drop_background_rects(svg: str) -> str:
    """
    Usuwa prostokąty tła: podkład na pełne płótno i kafel, w który ikona jest
    wstawiona w makiecie. Kafel dodajemy w kodzie, więc w pliku jest zbędny —
    inaczej ikona nie działa na ciemnym tle. Pomarańczowe wypełnienia zostają:
    część ikon ma wariant pełny i wtedy prostokąt jest częścią rysunku.
    """
    head = re.search(r'<svg[^>]*width="([\d.]+)"[^>]*height="([\d.]+)"', svg)
    if not head:
        return svg
    canvas_w, canvas_h = float(head.group(1)), float(head.group(2))

    def maybe_drop(match: re.Match[str]) -> str:
        tag = match.group(0)
        fill = re.search(r'fill="([^"]+)"', tag)
        if fill and fill.group(1).lower() in ORANGE_ALIASES:
            return tag
        def num(attr: str, default: float = 0.0) -> float:
            m = re.search(rf'{attr}="(-?[\d.]+)"', tag)
            return float(m.group(1)) if m else default
        x, y = num("x"), num("y")
        w, h = num("width", -1), num("height", -1)
        covers = x <= 0 and y <= 0 and w >= canvas_w and h >= canvas_h
        return "" if covers else tag

    return re.sub(r"<rect\b[^>]*/>", maybe_drop, svg)


def protect_defs(svg: str) -> tuple[str, list[str]]:
    """
    Wyjmuje bloki <defs> spod czyszczenia. Siedzą w nich m.in. maski
    przycinające — usunięcie prostokąta z <clipPath> przycina całą ikonę
    do zera i plik renderuje się jako pusty.
    """
    stash: list[str] = []

    def take(match: re.Match[str]) -> str:
        stash.append(match.group(0))
        return f"<!--defs{len(stash) - 1}-->"

    return re.sub(r"<defs>.*?</defs>", take, svg, flags=re.DOTALL), stash


def restore_defs(svg: str, stash: list[str]) -> str:
    for i, block in enumerate(stash):
        svg = svg.replace(f"<!--defs{i}-->", block)
    return svg


def clean(path: Path) -> tuple[bool, str]:
    svg = path.read_text()
    original = svg
    svg, defs = protect_defs(svg)

    svg = drop_group(svg, 'id="App Icon Grid"')
    svg = drop_group(svg, 'id="Grid"')
    svg = drop_elements_with_guide_colors(svg)
    svg = drop_background_rects(svg)

    # jeden pomarańcz w całym zestawie
    for alias in ORANGE_ALIASES:
        svg = re.sub(alias, BRAND, svg, flags=re.IGNORECASE)

    svg = restore_defs(svg, defs)
    # puste definicje po usunięciu siatki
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
