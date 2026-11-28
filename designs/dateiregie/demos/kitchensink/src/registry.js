// Verzeichnis und Angaben des Designs, eine Quelle für Leiste, Navigation und Musterblöcke.
import { registry } from '@designkatalog/dateiregie/registry';
import design from '../../../design.json';

export { registry, design };

export const byId = new Map(registry.elements.map((el) => [el.id, el]));

/** Anker im Dokument für eine Kennung, z. B. dateiregie/button -> el-dateiregie-button */
export const anchorFor = (id) => `el-${id.replace('/', '-')}`;

export const designVersion = `v${design.version}-${design.id}`;
