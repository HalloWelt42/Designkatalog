<script>
  // Eintrag eines Einstellungsbereichs: hält eine Zeile mit Kennung, damit die Suche dorthin springen kann. Die
  // gefundene Zeile liegt auf --at-wahl, bis ein anderer Bereich gewählt wird; der Fokus geht auf ihr erstes Feld.
  import { einstellungen } from '../lib/einstellungen.svelte.js';

  /** @type {{ key: string, children: import('svelte').Snippet }} */
  let { key, children } = $props();

  /** @type {HTMLDivElement | undefined} */
  let el = $state();
  const an = $derived(einstellungen.markiert === key);

  $effect(() => {
    if (!an || !el) return;
    el.scrollIntoView({ block: 'center' });
    /** @type {HTMLElement | null} */ (el.querySelector('input, select, button, [role="slider"], [tabindex="0"]'))?.focus({ preventScroll: true });
  });
</script>

<div bind:this={el} id="einstellung-{key}" data-el="atelier/einstellungen-eintrag" class={['-mx-at-l6 px-at-l6 py-at-l1', an && 'bg-at-wahl']}>
  {@render children()}
</div>
