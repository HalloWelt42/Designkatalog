// Mirage - alle Bauteile, je Gruppe ein Ordner mit index.js. Jede Komponente trägt ihre Kennung (data-el).
// Verzeichnis: ../elements/<gruppe>.json
export * from './foundations/index.js';
export * from './layout/index.js';
export * from './content/index.js';
export * from './actions/index.js';
export * from './forms/index.js';
export * from './navigation/index.js';
export * from './display/index.js';
export * from './feedback/index.js';
export * from './overlays/index.js';
export * from './sections/index.js';
export * from './effects/index.js';
export * from './helpers/index.js';
export * from './icons/index.js';
export { registry, groups, elements } from './registry.js';
