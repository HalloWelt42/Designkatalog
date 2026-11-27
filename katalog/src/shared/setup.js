// Gemeinsamer Start jeder Katalogseite: Schrift, Symbole, Grundstil, Einstellungen anwenden und abgleichen.
import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-600.css';
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '../katalog.css';
import { mount } from 'svelte';

/** Hängt die Seite ein. Die Einstellungen wendet SiteHeader bzw. die Ansicht an. */
export function startPage(Component) {
  return mount(Component, { target: document.getElementById('app') });
}
