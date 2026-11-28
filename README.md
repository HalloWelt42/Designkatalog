# Designkatalog

Ein Repo, viele Designs. Jedes Design ist ein vollständiger Baukasten (Grundlagen, Layout, Inhalt, Formulare, Komponenten, Abschnitte, Effekte) mit eigener Bibliothek, eigenem Kitchensink und beliebig vielen Demos. Designs teilen keinen Code miteinander; jede Demo baut für sich.

**Ansehen:** [hallowelt42.github.io/Designkatalog](https://hallowelt42.github.io/Designkatalog/)

## Aufbau

```
designs/<design>/            ein Design, eigener npm-Arbeitsbereich
  design.json                Name, Version, Schrift, Farben, Schlagworte
  lib/                       Bibliothek: Marken (CSS), Svelte-Bauteile, Icons
    elements.json            Verzeichnis aller benannten Elemente
  demos/<demo>/              jede Demo eine eigene Vite-App
katalog/                     Startseite der Pages: Designs, Demos, Elementsuche
tools/demo-kit/              Werkzeugleiste für alle Demos (Hell, Dunkel, System, Schriftgröße, Namen)
tools/                       Einrichten, Bauen, Prüfen, Versionen
```

## Elementnamen

Jedes Element hat eine feste Kennung der Form `design/name`, etwa `mirage/announcement-bar`. Sie steht

- im Verzeichnis `designs/<design>/lib/elements.json` mit englischem und deutschem Namen, Kurzbeschreibung und Suchbegriffen,
- am Element selbst als Attribut `data-el`,
- im Katalog in der Elementsuche (Klick kopiert),
- in jeder Demo über **Namen** in der Werkzeugleiste oder **Alt+N**: Umrisse zeigen alle Elemente, der Zeiger zeigt Name und Kennung, ein Klick kopiert sie.

Wer eine Kennung nennt, meint genau dieses Element. `_site/catalog.json` (auf der Pages-Seite unter `catalog.json`) enthält alles maschinenlesbar.

`node tools/check-elements.mjs` prüft, dass Verzeichnis und Code übereinstimmen; der Haken vor jedem Commit ruft das auf.

## Arbeiten

```bash
node tools/setup.mjs
```

```bash
npm run dev -w katalog
```

```bash
npm run dev --prefix designs/mirage
```

```bash
node tools/build-pages.mjs
```

## Gesamtbild je Design

Die Startseite zeigt je Design genau ein gebautes Bild, hell und dunkel: die Vorschauseite (`preview` in `design.json`) auf Laptop und Telefon in Metalloptik. Das Bild liegt als `designs/<design>/preview-dark.png und preview-light.png` im Repo und wird neu gebaut mit:

```bash
node tools/build-pages.mjs
```

```bash
node tools/preview/build-previews.mjs <design>
```

## Versionen

`version.json` gilt für Katalog und Werkzeuge, `designs/<design>/design.json` für das jeweilige Design. Der Haken vor jedem Commit zählt beide Patch-Stände hoch (das Design nur, wenn es geändert wurde). Neue Funktionen: `node tools/version.mjs minor [design]`.

## Neues Design

1. Ordner `designs/<design>/` mit `design.json`, `package.json` (Arbeitsbereich), `lib/` und `demos/kitchensink/` anlegen, am besten aus einem bestehenden Design kopieren und alles Gestalterische ersetzen.
2. `node tools/setup.mjs`
3. Kennungen beginnen mit dem Ordnernamen des Designs.

## Lizenz

**Nicht-kommerzielle Nutzung** - Siehe [LICENSE](LICENSE)

Erlaubt: Private Nutzung, Installation, persönliche Anpassungen, Teilen mit Quellenangabe

Verboten: Kommerzielle Nutzung, Verkauf, Einbindung in kommerzielle Produkte

---

## Unterstützen

Designkatalog ist ein privates Hobby-Projekt. Kein Tracking, keine Werbung, keine Kompromisse.

Wenn dir das Projekt gefällt, kannst du ein Design in deinem eigenen Projekt ausprobieren - oder direkt hier:

[![Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/HalloWelt42)

**Crypto:**

| Coin | Adresse |
|------|---------|
| BTC | `bc1qnd599khdkv3v3npmj9ufxzf6h4fzanny2acwqr` |
| DOGE | `DL7tuiYCqm3xQjMDXChdxeQxqUGMACn1ZV` |
| ETH | `0x8A28fc47bFFFA03C8f685fa0836E2dBe1CA14F27` |

Copyright (c) 2025-2026 HalloWelt42
