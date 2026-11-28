<script>
  // dateiregie/collapse - Aufklapper (Vorgabe C3: Endungen zugeklappt und offen). Ohne Bewegung.
  // knopf: der sichtbare Teil (peek) steht immer da, darunter oder daneben ein kleiner Standardknopf mit Pfeil und
  // Zahl ("+9" zu, "Weniger" offen); der Rest erscheint darunter. kopf: Zeile mit Etikett und Pfeil (fa-chevron-down
  // zu, fa-chevron-up offen) in einer Tafel, wie die zugeklappte Anweisung am Telefon (5.3). aria-expanded am Auslöser.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import { PANEL, DISCLOSURE_HEAD, DISCLOSURE_SIZES } from './classes.js';

  /**
   * @type {{ open?: boolean, variant?: 'knopf' | 'kopf', title?: string, icon?: string, more?: string, less?: string,
   *   onchange?: (open: boolean) => void, class?: string, peek?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { open = $bindable(false), variant = 'knopf', title = '', icon, more = 'Mehr zeigen', less = 'Weniger', onchange, class: className = '', peek, children } = $props();

  const uid = $props.id();
  function toggle() {
    open = !open;
    onchange?.(open);
  }
</script>

{#if variant === 'kopf'}
  <section data-el="dateiregie/collapse" class={[PANEL.normal, 'grid min-w-0 p-1', className]}>
    <button type="button" aria-expanded={open} aria-controls={uid} onclick={toggle} class={[DISCLOSURE_HEAD, DISCLOSURE_SIZES.md]}>
      <span class="dr-etikett flex items-center gap-2">{#if icon}<Icon name={icon} />{/if}{title}</span>
      <Icon name={open ? 'chevron-up' : 'chevron-down'} class="text-dr-marke text-dr-text-2" />
    </button>
    <div id={uid} hidden={!open} class="grid gap-3 px-3 pt-2 pb-3">{@render children()}</div>
  </section>
{:else}
  <div data-el="dateiregie/collapse" class={['grid min-w-0 gap-2', className]}>
    {@render peek?.()}
    <div id={uid} hidden={!open} class="grid gap-2">{@render children()}</div>
    <div>
      <Button size="sm" icon={open ? 'chevron-up' : 'chevron-down'} aria-expanded={open} aria-controls={uid} onclick={toggle}>{open ? less : more}</Button>
    </div>
  </div>
{/if}
