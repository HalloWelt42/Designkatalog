// Zustand der Oberfläche, der nicht zu den Inhalten gehört: Meldungen, Schreibblatt, Bildansicht, Rückfrage.
import { createToasts } from '@designkatalog/mirage';

export const toasts = createToasts({ duration: 5000 });

/** Meldung in Klartext: Titel sagt was geschah, Text die Folge. */
export const notify = (title, text = '', tone = 'success') => toasts.push({ tone, title, text });

export const ui = $state({
  /** Schreibblatt am Telefon */
  composeOpen: false,
  /** Eingabefeld im Verlauf fokussieren, sobald es steht */
  focusComposer: false,
  /** Entwurf aus "Als Nachricht senden", wird ins nächste geöffnete Gespräch übernommen */
  shareDraft: '',
  /** Bildansicht: Bilder eines Beitrags und gezeigtes Bild */
  lightbox: /** @type {{ items: Array<{ seed: string, caption: string, bild?: object | null }>, index: number } | null} */ (null),
  /** Rückfrage vor dem Löschen eines eigenen Beitrags */
  confirmDelete: /** @type {string | null} */ (null),
});
