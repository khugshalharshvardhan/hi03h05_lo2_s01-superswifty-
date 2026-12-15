"""Refresh the lesson's inline platform game from the standalone Game.html."""

import argparse
from pathlib import Path
import re

BUILD = Path(__file__).resolve().parents[2] / "3_BUILD"
START = "<!-- BEGIN BUNDLED PLATFORM GAME -->"
END = "<!-- END BUNDLED PLATFORM GAME -->"


def bundle(game: str) -> str:
    styles = re.search(r"<style>\n(.*?)\n</style>", game, re.S)[1]
    font_faces = re.findall(r"^@font-face.*$", styles, re.M)
    styles = re.sub(r"^@font-face.*\n", "", styles, flags=re.M)
    markup = re.search(r"<main\b.*?</main>", game, re.S)[0]
    runtime = re.search(
        r"/\* BEGIN PLATFORM GAME RUNTIME \*/\n(.*?)\n/\* END PLATFORM GAME RUNTIME \*/",
        game,
        re.S,
    )[1]
    # Game.html owns the canvas and controls. Only their sizing changes inside the lesson stage.
    embedded_styles = """
:host{display:block;height:100%;font-family:'Nirmala UI','Mangal',system-ui,sans-serif;touch-action:none;user-select:none}
main{width:100%;height:100%;aspect-ratio:auto}
""".strip()
    return "\n".join((
        START,
        "<!-- Generated from Game.html by 4_SOURCE/scripts/sync_platform_game.py. -->",
        '<script async src="assets/js/gsap.min.js"></script>',
        "<style>", *font_faces, "</style>",
        '<template id="platformGameTemplate">',
        "<style>", styles, embedded_styles, "</style>",
        markup, "</template>",
        "<script>", runtime, "</script>",
        END,
    ))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="report a stale bundle without writing")
    args = parser.parse_args()
    lesson = BUILD / "HI03H05_L02_S01.html"
    current = lesson.read_text(encoding="utf-8")
    first = current.index(START)
    last = current.index(END, first) + len(END)
    generated = bundle((BUILD / "Game.html").read_text(encoding="utf-8"))
    updated = current[:first] + generated + current[last:]
    if args.check and updated != current:
        parser.exit(1, "The bundled platform game is stale. Run sync_platform_game.py.\n")
    if updated != current:
        lesson.write_text(updated, encoding="utf-8")


if __name__ == "__main__":
    main()
