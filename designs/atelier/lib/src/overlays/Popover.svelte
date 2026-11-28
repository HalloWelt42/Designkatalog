<script>
  // atelier/popover - Infofenster (Aufklappfeld der Pinselspitze und des Farbwählers, gebaut Aufklapp.svelte; C7
  // Menüfenster der Masken): schwebende Tafel mit der Fläche des Menüs, 1 px Linie, Ecke 3 px, Schatten der Menüs,
  // 6 px unter dem Auslöser (darüber, wenn unten kein Platz), immer ganz im Fenster (oberste Ebene, rückt am Rand
  // zurück). Kopf wahlweise mit Titel 600 und Schließen (CloseButton xs). Breiten schmal 220, mittel 250, breit 320 px, auto nach Inhalt (im Fenster gehalten).
  // Nicht modal: Fokus beim Öffnen auf das erste Teil im Fenster, Esc und Klick daneben schließen, der Fokus kehrt
  // zum Auslöser zurück. Auslöser ist ein Knopf (label, icon) oder ein eigenes Teil (Snippet trigger mit attrs).
  // preview zeigt es offen in der Musterfläche unter dem Auslöser im Fluss, ohne oberste Ebene.
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { focusables, onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { LAYER, POPOVER, POPOVER_WIDTHS, POPOVER_HEAD } from './classes.js';

  /**
   * @type {{
   *   label: string, title?: string, icon?: string, iconOnly?: boolean, width?: 'schmal' | 'mittel' | 'breit' | 'auto',
   *   align?: 'start' | 'end', open?: boolean, preview?: boolean, disabled?: boolean, reason?: string, onclose?: () => void,
   *   trigger?: import('svelte').Snippet<[Record<string, any>]>, children: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    label,
    title,
    icon,
    iconOnly = false,
    width = 'mittel',
    align = 'start',
    open = $bindable(false),
    preview = false,
    disabled = false,
    reason,
    onclose,
    trigger,
    children,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLSpanElement | undefined} */
  let anchor = $state();
  /** @type {HTMLDivElement | undefined} */
  let panel = $state();

  const triggerEl = () => /** @type {HTMLElement | null | undefined} */ (anchor?.querySelector('button, a, [tabindex]'));

  // Fokus geht nur hinein, wenn jemand es öffnet (nicht, wenn es offen eingehängt wird)
  let byUser = false;
  function toggle() {
    if (open) hide();
    else {
      byUser = true;
      open = true;
    }
  }
  function hide(refocus = true) {
    open = false;
    onclose?.();
    if (refocus) triggerEl()?.focus();
  }

  $effect(() => {
    if (!open || preview) return;
    return onPointerOutside(() => [anchor, panel], () => hide(false));
  });

  /** @param {HTMLElement} node */
  function enter(node) {
    if (!byUser) return;
    byUser = false;
    // erstes Teil im Inhalt (nicht Schließen im Kopf), sonst das Fenster selbst
    const body = /** @type {HTMLElement | null} */ (node.querySelector('[data-inhalt]'));
    queueMicrotask(() => ((body && focusables(body)[0]) ?? focusables(node)[0] ?? node).focus());
  }

  /** Oberste Ebene und Lage am Auslöser, außer in der Musterfläche (dort steht es unter dem Auslöser und bleibt im Fenster) */
  /** @param {HTMLElement} node */
  function float(node) {
    if (preview) return imFenster(node);
    const layer = topLayer(node);
    const place = keepInViewport(node, { anchor, axis: 'both', align });
    return {
      destroy() {
        layer.destroy?.();
        place.destroy();
      },
    };
  }

  /** Musterfläche: ragt die offene Tafel rechts aus dem Fenster, richtet sie sich am rechten Rand des Auslösers aus */
  /** @param {HTMLElement} node */
  function imFenster(node) {
    const pruefe = () => {
      node.style.left = node.style.right = '';
      const r = node.getBoundingClientRect();
      if (r.right > document.documentElement.clientWidth) {
        node.style.left = 'auto';
        node.style.right = '0';
      }
    };
    pruefe();
    window.addEventListener('resize', pruefe);
    return { destroy: () => window.removeEventListener('resize', pruefe) };
  }

  const attrs = $derived({
    'aria-haspopup': 'dialog',
    'aria-expanded': open ? 'true' : 'false',
    'aria-controls': open ? `${uid}-fenster` : undefined,
    onclick: toggle,
  });
</script>

<span bind:this={anchor} data-el="atelier/popover" class={['inline-flex', preview && 'relative', className]}>
  {#if trigger}
    {@render trigger(attrs)}
  {:else if iconOnly && icon}
    <IconButton {label} {icon} {disabled} {reason} class="aria-expanded:bg-at-hover aria-expanded:text-at-text" {...attrs} />
  {:else}
    <Button {icon} iconRight="chevron-down" {disabled} {reason} class="aria-expanded:bg-at-hover" {...attrs}>{label}</Button>
  {/if}
  {#if open && preview}{@render fenster()}{/if}
</span>

{#snippet fenster()}
  <div
    bind:this={panel}
    id="{uid}-fenster"
    role="dialog"
    aria-label={title ?? label}
    tabindex="-1"
    class={[
      preview ? ['absolute top-full mt-at-l6', align === 'end' ? 'right-0' : 'left-0'] : 'fixed',
      'overflow-visible outline-none',
      LAYER.kontext,
      POPOVER,
      POPOVER_WIDTHS[width],
    ]}
    use:float
    use:enter
    onkeydown={(e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        hide();
      }
    }}
  >
    {#if title}
      <div class={POPOVER_HEAD}>
        <span class="min-w-0 flex-1 truncate">{title}</span>
        <CloseButton size="xs" onclick={() => hide()} />
      </div>
    {/if}
    <div data-inhalt class="grid gap-at-l6 p-at-l8">{@render children()}</div>
  </div>
{/snippet}

{#if open && anchor && !preview}{@render fenster()}{/if}
