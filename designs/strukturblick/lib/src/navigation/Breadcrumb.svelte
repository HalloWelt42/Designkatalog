<script>
  // strukturblick/breadcrumb, strukturblick/breadcrumb-phone - Brotkrumen des Pfads (Vorgabe B11, I2).
  // Mono in --sb-klein, Teile durch Winkel getrennt, der letzte Teil im Akzent (aria-current). Klick auf einen
  // Teil wählt diesen Knoten (onselect) oder folgt dem Verweis (href).
  // Rechner: ist der Pfad zu lang, wird vorn gekürzt, das Ende bleibt sichtbar; mit split steht die Wurzel
  // links und der Rest rechtsbündig (Werkzeugzeile). Telefon: eigene Zeile auf der Zweitfläche, rollt waagrecht
  // ohne Leiste und steht beim Einhängen am Ende, Teile mit größerer Tippfläche. Ist der Rechnerpfad vorn gekürzt,
  // zeigt eine Auslassung nach der Wurzel, dass Teile fehlen.
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';
  import { CRUMB, CRUMB_PHONE, CRUMB_IDLE, CRUMB_LAST, CRUMB_SEPARATOR } from './classes.js';

  /**
   * @typedef {{ label: string, href?: string, value?: string }} Crumb
   * @type {{
   *   items: Crumb[], variant?: 'desktop' | 'phone', split?: boolean, label?: string,
   *   onselect?: (item: Crumb, index: number) => void, class?: string
   * }}
   */
  let { items, variant = 'desktop', split = false, label = 'Pfad', onselect, class: className = '' } = $props();

  const ids = { desktop: 'strukturblick/breadcrumb', phone: 'strukturblick/breadcrumb-phone' };
  const phone = $derived(variant === 'phone');
  const root = $derived(items[0]);
  const rest = $derived(items.slice(1));

  /** Am Telefon steht das Ende im Blick */
  /** @param {HTMLElement} node */
  function toEnd(node) {
    node.scrollLeft = node.scrollWidth;
  }

  // Rechner: ist der Rest vorn abgeschnitten, steht nach der Wurzel eine Auslassung
  let clipped = $state(false);
  /** @param {HTMLElement} node */
  function watchClip(node) {
    // Überstand liegt vorn (justify-end) und zählt darum nicht in scrollWidth: Lage des ersten Teils messen
    const measure = () => {
      const first = node.firstElementChild;
      clipped = !!first && first.getBoundingClientRect().left < node.getBoundingClientRect().left - 1;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return { destroy: () => observer.disconnect() };
  }
</script>

{#snippet crumb(/** @type {Crumb} */ item, /** @type {number} */ index)}
  {@const last = index === items.length - 1}
  {@const cls = [phone ? CRUMB_PHONE : CRUMB, last ? CRUMB_LAST : CRUMB_IDLE, 'shrink-0 font-sb-mono whitespace-nowrap', FOCUS_RING_INSET]}
  {#if item.href}
    <a href={item.href} aria-current={last ? 'location' : undefined} onclick={onselect ? () => onselect(item, index) : undefined} class={cls}>{item.label}</a>
  {:else}
    <button type="button" aria-current={last ? 'location' : undefined} onclick={onselect ? () => onselect(item, index) : undefined} class={cls}>
      {item.label}
    </button>
  {/if}
{/snippet}

{#snippet separator()}
  <span class={CRUMB_SEPARATOR} aria-hidden="true"><Icon name="chevron-right" /></span>
{/snippet}

{#if phone}
  <nav
    data-el={ids.phone}
    aria-label={label}
    use:toEnd
    class={['flex min-w-0 gap-0.5 overflow-x-auto bg-sb-panel-2 px-2 py-1.5 font-sb-mono text-sb-klein whitespace-nowrap sb-linie-unten sb-ohne-leiste', className]}
  >
    {#each items as item, i (i)}
      {#if i > 0}{@render separator()}{/if}
      {@render crumb(item, i)}
    {/each}
  </nav>
{:else}
  <nav data-el={ids.desktop} aria-label={label} class={['flex min-w-0 items-center gap-0.5 font-sb-mono text-sb-klein whitespace-nowrap', className]}>
    {#if root}{@render crumb(root, 0)}{/if}
    {#if rest.length}
      {#if clipped}<span class="shrink-0 px-0.5 text-sb-text-3" title="Pfad vorn gekürzt">…</span>{/if}
      <span use:watchClip class={['flex min-w-0 items-center justify-end gap-0.5 overflow-hidden', split && 'flex-1']}>
        {#each rest as item, i (i)}
          {@render separator()}
          {@render crumb(item, i + 1)}
        {/each}
      </span>
    {/if}
  </nav>
{/if}
