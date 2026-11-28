<script>
  // strukturblick/command-field - Befehlsfeld der Kopfleiste (Vorgabe B6): eingelassene Mulde mit Lupe, Platzhalter
  // und Kürzel ⌘ K. Klick, Enter oder das Kürzel öffnen die Befehlspalette (onopen); das Kürzel lauscht am Fenster,
  // solange shortcut gilt. Feste Breite 280 px; im Container "kopf" unter 80rem 200 px, unter 68,75rem nur Lupe und
  // Tasten. Offen (expanded) trägt es den Akzentrand innen und die Lupe im Akzent.
  import Icon from '../foundations/Icon.svelte';
  import Kbd from '../content/Kbd.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{ placeholder?: string, keys?: string[], expanded?: boolean, shortcut?: boolean, onopen?: () => void, class?: string }}
   */
  let { placeholder = 'Befehl oder Dokument', keys = ['⌘', 'K'], expanded = false, shortcut = true, onopen, class: className = '' } = $props();

  /** @param {KeyboardEvent} event */
  function onwindowkey(event) {
    if (!shortcut || !onopen) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      onopen();
    }
  }
</script>

<svelte:window onkeydown={onwindowkey} />

<button
  type="button"
  data-el="strukturblick/command-field"
  aria-haspopup="dialog"
  aria-expanded={expanded}
  aria-label="Befehlspalette: {placeholder}"
  title="Befehlspalette"
  onclick={onopen}
  class={[
    'flex min-h-(--sb-knopf-hoehe) w-[17.5rem] shrink-0 items-center gap-2 border-0 bg-sb-eingabe pr-2 pl-3 text-left text-sb-klein text-sb-text-3 cursor-pointer',
    '@max-[80rem]/kopf:w-[12.5rem] @max-[68.75rem]/kopf:w-auto',
    expanded ? 'shadow-[var(--sb-vertieft),inset_0_0_0_1px_var(--sb-akzent-flaeche)]' : 'sb-mulde',
    FOCUS_RING,
    className,
  ]}
>
  <Icon name="magnifying-glass" class={expanded ? 'text-sb-akzent' : undefined} />
  <span class="min-w-0 truncate @max-[68.75rem]/kopf:hidden">{placeholder}</span>
  <Kbd {keys} class="ml-auto" />
</button>
