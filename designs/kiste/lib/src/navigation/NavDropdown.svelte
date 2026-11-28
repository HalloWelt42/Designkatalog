<script>
  // kiste/nav-dropdown - Menü der Kopfleiste (Abschnitt 4): ein Knopf im Seitenkopf oder Kopf öffnet ein Menü (Menu aus
  // overlays) unter sich in der obersten Ebene, am Telefon das Aktions-Blatt. Mit text ein Knopf mit Wort und
  // fa-chevron-down (offen fa-chevron-up), sonst ein Symbolknopf (icon, label Pflicht; nackt im Kopf, variant
  // standard im Seitenkopf). Einträge mit Symbol, Wort, Kürzel rechts in Mono, Trennern und Gruppenköpfen; align end
  // für Knöpfe am rechten Rand. aria-haspopup und aria-expanded am Knopf, der Fokus kehrt nach dem Schließen zurück.
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Menu from '../overlays/Menu.svelte';

  /**
   * @type {{ items: any[], label: string, text?: string, icon?: string, variant?: 'standard' | 'bare',
   *   presentation?: 'auto' | 'liste' | 'blatt', align?: 'start' | 'end', open?: boolean, preview?: boolean,
   *   onselect?: (id: string) => void, class?: string }}
   */
  let {
    items,
    label,
    text,
    icon = 'ellipsis',
    variant = 'standard',
    presentation = 'auto',
    align = 'start',
    open = $bindable(false),
    preview = false,
    onselect,
    class: className = '',
  } = $props();

  /** @type {HTMLElement | null} */
  let anchor = $state(null);
  /** @param {MouseEvent} event */
  function toggle(event) {
    anchor = /** @type {HTMLElement} */ (event.currentTarget);
    open = !open;
  }
</script>

<span data-el="kiste/nav-dropdown" class={['relative inline-flex flex-col', align === 'end' ? 'items-end' : 'items-start', className]}>
  {#if text}
    <Button {icon} iconRight={open ? 'chevron-up' : 'chevron-down'} aria-haspopup="menu" aria-expanded={open} onclick={toggle}>{text}</Button>
  {:else}
    <IconButton {icon} {label} variant={variant === 'bare' ? 'bare' : 'standard'} aria-haspopup="menu" aria-expanded={open} onclick={toggle} />
  {/if}
  {#if preview && presentation !== 'blatt'}
    <span class="mt-1.5"><Menu {items} bind:open {label} {presentation} {align} preview {onselect} /></span>
  {/if}
</span>
{#if preview && presentation === 'blatt'}
  <!-- das Blatt liegt in der Musterfläche, nicht am Knopf -->
  <Menu {items} bind:open {label} title={text ?? label} presentation="blatt" preview {onselect} />
{:else if !preview}
  <Menu {items} bind:open {anchor} {label} title={text ?? label} {presentation} {align} {onselect} />
{/if}
