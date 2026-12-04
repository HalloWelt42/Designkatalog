#!/usr/bin/env python3
"""Übernimmt eine Symbolrunde aus den privaten Entwürfen als Set in assets/symbole/ (HELF-329).

  python3 tools/symbole-uebernehmen.py "<Pfad zur Runde, z. B. .../App-Symbole/RadioHub 2026-12-04>" --set <set-id>
      [--gewaehlt <nr>-<kennung> ...]

Die Runde hat je Entwurf einen Ordner <nr>-<kennung> mit den Fassungen; gewählte liegen oben, verworfene in archiv/.
Ältere Runden ohne archiv/ nennen die gewählten Ordner mit --gewaehlt, alle übrigen gelten dann als archiviert.
Name und Idee jedes Entwurfs kommen aus quelle/e<nr>_<kennung>.py (ENTWURF). Je Entwurf entsteht
assets/symbole/<app>/<nr>-<kennung>/ mit den SVG-Dateien und stueck.json, der einzigen Beschreibung des Stücks
(tools/assets.mjs liest sie). Ein erneuter Lauf überschreibt die Stücke der Runde.
"""
from __future__ import annotations

import argparse
import importlib
import json
import re
import shutil
import sys
from pathlib import Path

ZIEL = Path(__file__).resolve().parent.parent / "assets" / "symbole"
FASSUNGEN = {"symbol.svg": "Symbol", "maskierbar.svg": "Maskierbar", "mac.svg": "Mac", "tab.svg": "Tab",
             "einfarbig.svg": "Einfarbig", "freigestellt.svg": "Freigestellt", "tab-flach.svg": "Tab flach",
             "tab-flach-16.svg": "Tab flach 16"}


def kennung(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower().translate(str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss"}))).strip("-")


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("runde", type=Path)
    a.add_argument("--set", required=True)
    a.add_argument("--gewaehlt", nargs="*", default=None)
    args = a.parse_args()
    runde = args.runde.resolve()
    app = runde.name.rsplit(" ", 1)[0]
    sys.path.insert(0, str(runde / "quelle"))
    sys.dont_write_bytecode = True
    for quelle in sorted((runde / "quelle").glob("e[0-9]*_*.py"), key=lambda p: int(p.stem[1:].split("_")[0])):
        e = importlib.import_module(quelle.stem).ENTWURF
        ordner, status = runde / e.ordner, "gewählt"
        if not ordner.exists():
            ordner, status = runde / "archiv" / e.ordner, "archiviert"
        if args.gewaehlt is not None:
            status = "gewählt" if e.ordner in args.gewaehlt else "archiviert"
        ziel = ZIEL / kennung(app) / e.ordner
        shutil.rmtree(ziel, ignore_errors=True)
        ziel.mkdir(parents=True)
        dateien = []
        for datei, fassung in FASSUNGEN.items():
            if (ordner / datei).exists():
                shutil.copyfile(ordner / datei, ziel / datei)
                dateien.append({"fassung": fassung, "datei": datei})
        stueck = {"titel": e.name, "beschreibung": e.idee, "set": args.set, "nummer": e.nummer,
                  "achsen": {"app": [app], "status": [status]}, "dateien": dateien}
        (ziel / "stueck.json").write_text(json.dumps(stueck, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{app} {e.nummer} {e.name}: {status}, {len(dateien)} Fassungen")


if __name__ == "__main__":
    main()
