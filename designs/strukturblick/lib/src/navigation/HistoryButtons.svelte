<script>
  // strukturblick/history-buttons - Rückgängig, Wiederholen und Verlauf der Kopfleiste (Vorgabe B4, B5).
  // Zwei Symbolknöpfe, deren Hinweis den Vorgang und das Kürzel nennt ("Rückgängig: Preis geändert (⌘ Z)");
  // ohne Vorgang sind sie gesperrt. Dahinter der Verlauf-Knopf mit Zähler der Vorgänge; sein Text verschwindet
  // im Container "kopf" unter 68,75rem (nur Symbol und Zahl).
  import IconButton from '../actions/IconButton.svelte';
  import Button from '../actions/Button.svelte';

  /**
   * @type {{
   *   undo?: string | null, redo?: string | null, count?: number, historyHref?: string,
   *   onundo?: () => void, onredo?: () => void, onhistory?: () => void, class?: string
   * }}
   */
  let { undo = null, redo = null, count, historyHref, onundo, onredo, onhistory, class: className = '' } = $props();

  const undoLabel = $derived(undo ? `Rückgängig: ${undo} (⌘ Z)` : 'Rückgängig: nichts zu tun (⌘ Z)');
  const redoLabel = $derived(redo ? `Wiederholen: ${redo} (⇧ ⌘ Z)` : 'Wiederholen: nichts zu tun (⇧ ⌘ Z)');
</script>

<div data-el="strukturblick/history-buttons" role="group" aria-label="Verlauf" class={['flex shrink-0 items-center gap-2', className]}>
  <IconButton icon="rotate-left" label={undoLabel} disabled={!undo} onclick={onundo} />
  <IconButton icon="rotate-right" label={redoLabel} disabled={!redo} onclick={onredo} />
  <Button icon="clock-rotate-left" href={historyHref} {count} onclick={onhistory} title="Verlauf aller Vorgänge">
    <span class="@max-[68.75rem]/kopf:sb-nur-vorleser">Verlauf</span>
  </Button>
</div>
