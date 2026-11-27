// Eine Meldungsliste für die ganze Demo (ToastStack in App.svelte zeigt sie an).
import { createToasts } from '@designkatalog/mirage';

export const toasts = createToasts({ duration: 6000 });
