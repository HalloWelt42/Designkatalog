// Was der Bereich eines Designs festlegt (tools/bereiche.json über virtual:catalog): Geräte und Inventar.
// Alle Katalogseiten fragen hier nach, keine Seite nennt Geräte oder Inventar selbst.
import catalog from 'virtual:catalog';

/** Bereich eines Designs (catalog.bereiche). */
export const bereichVon = (design) => catalog.bereiche.find((b) => b.id === design?.bereich);

/** Geräte eines Designs in der Reihenfolge seines Bereichs; das erste ist die Vorgabe der Ansicht. */
export const geraeteVon = (design) =>
  (bereichVon(design)?.devices ?? []).map((id) => catalog.devices.find((d) => d.id === id)).filter(Boolean);

/** Erstes Gerät eines Designs (Vorgabe der Ansicht und Größe der Vorschaukacheln). */
export const erstesGeraet = (design) => geraeteVon(design)[0];

/** Pflichtumfang eines Designs: das Inventar seines Bereichs mit Gruppen und Arten. */
export const inventarVon = (design) => catalog.inventories[bereichVon(design)?.inventory] ?? { groups: [], kinds: [] };

/** Kennung der Wahl "alle Geräte nebeneinander" in der Ansicht; nur sinnvoll bei mehr als einem Gerät. */
export const ALLE = 'all';

/** Gerätewahl, die ein Design zulässt: seine Geräte, bei mehreren dazu alle nebeneinander. */
export function geraeteWahl(design) {
  const geraete = geraeteVon(design).map((d) => d.id);
  return geraete.length > 1 ? [...geraete, ALLE] : geraete;
}

/** Gültige Gerätewahl für ein Design: der Wunsch, wenn das Design ihn zulässt, sonst sein erstes Gerät. */
export const gueltigesGeraet = (design, wunsch) => (geraeteWahl(design).includes(wunsch ?? '') ? wunsch : (erstesGeraet(design)?.id ?? ''));
