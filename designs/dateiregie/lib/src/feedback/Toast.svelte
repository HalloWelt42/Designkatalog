<script>
  // dateiregie/toast - Meldung (Vorgabe G2): Tafelfläche mit schwebendem Schatten, Ecke 6 px, drei Spalten Symbol,
  // Text, Schließen (stiller Quadratknopf 28 px). Nur das Symbol trägt die Farbe: info, fehler, gut, warn.
  // Info ist role status, Fehler role alert. Lange Texte brechen an jeder Stelle um.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { TOAST, TOAST_ICON, TOAST_GLYPH } from './classes.js';

  /** @type {{ tone?: 'info' | 'fehler' | 'gut' | 'warn', onclose?: () => void, class?: string, children: import('svelte').Snippet }} */
  let { tone = 'info', onclose, class: className = '', children } = $props();
</script>

<div data-el="dateiregie/toast" role={tone === 'fehler' ? 'alert' : 'status'} class={[TOAST, className]}>
  <Icon name={TOAST_GLYPH[tone]} class={TOAST_ICON[tone]} />
  <p class="min-w-0 dr-umbruch">{@render children()}</p>
  {#if onclose}<CloseButton size="sm" label="Meldung schließen" onclick={onclose} />{:else}<span></span>{/if}
</div>
