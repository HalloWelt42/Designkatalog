<script>
  // atelier/close-button - Schließen (Vorgabe 4 close-button): Symbolknopf mit fa-xmark, xs 18 x 18 im Dokumentreiter
  // und im Chip, md 24 x 22 im Dialogkopf und an der schwebenden Tafel, tab 22 x 26 in einer Reiterzeile; oder mit
  // sichtbarem Wort als Knopf "Schließen" (showLabel). size fenster mit variant fensterZu ist Schließen am Fenster
  // (26 x 20, Überfahren auf der Gefahrfläche, kein Rand). Fokus als Flächenwechsel, nie als Ring.
  import IconButton from './IconButton.svelte';
  import Button from './Button.svelte';

  /**
   * @type {{ label?: string, showLabel?: boolean, size?: 'xs' | 'md' | 'tab' | 'fenster', variant?: 'still' | 'fensterZu', shortcut?: string, disabled?: boolean,
   *   reason?: string, onclick?: (event: MouseEvent) => void, class?: string, [key: string]: any }}
   */
  let { label = 'Schließen', showLabel = false, size = 'md', variant = 'still', shortcut, disabled = false, reason, onclick, class: className = '', ...rest } = $props();
</script>

{#if showLabel}
  <Button data-el="atelier/close-button" {disabled} {reason} {onclick} class={className} {...rest}>{label}</Button>
{:else}
  <IconButton data-el="atelier/close-button" {label} icon="xmark" {size} {variant} {shortcut} {disabled} {reason} {onclick} class={className} {...rest} />
{/if}
