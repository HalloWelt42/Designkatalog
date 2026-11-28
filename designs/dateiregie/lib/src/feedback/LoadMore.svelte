<script>
  // dateiregie/load-more - Wächterzeile zum Nachladen (Vorgabe C8): letzte Zeile einer langen Liste, 13 px leise,
  // mittig ("Weitere 230 Dateien folgen beim Rollen."). Kommt sie bis 600 px an den sichtbaren Teil des Rollfelds
  // heran, ruft sie onload (je 200 nach). as row für Tabellen (eine Zelle über colspan), block für Kartenlisten.
  // button zeigt zusätzlich einen stillen kleinen Knopf "Weitere laden" für Tastatur und Vorleser.
  import Button from '../actions/Button.svelte';

  /**
   * @type {{ remaining: number, noun?: string, text?: string, onload?: () => void, as?: 'row' | 'block', colspan?: number,
   *   button?: boolean, rootMargin?: string, class?: string }}
   */
  let { remaining, noun = 'Dateien', text, onload, as = 'row', colspan = 1, button = false, rootMargin = '600px 0px', class: className = '' } = $props();

  const words = $derived(text ?? `Weitere ${remaining.toLocaleString('de-DE')} ${noun} folgen beim Rollen.`);

  /** nächster Vorfahr, der selbst rollt; sonst das Fenster */
  function scrollParent(/** @type {HTMLElement} */ node) {
    for (let el = node.parentElement; el; el = el.parentElement) {
      const o = getComputedStyle(el).overflowY;
      if (o === 'auto' || o === 'scroll') return el;
    }
    return null;
  }

  /** @param {HTMLElement} node */
  function watch(node) {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && remaining > 0 && onload?.(), {
      root: scrollParent(node),
      rootMargin,
    });
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }
</script>

{#if as === 'row'}
  <tr data-el="dateiregie/load-more" class={className}>
    <td {colspan} class="border-0 p-3 text-center text-dr-marke text-dr-text-3" use:watch>
      <span class="inline-flex flex-wrap items-center justify-center gap-2">{words}{#if button && onload}<Button size="sm" variant="quiet" onclick={onload}>Weitere laden</Button>{/if}</span>
    </td>
  </tr>
{:else}
  <div data-el="dateiregie/load-more" class={['flex flex-wrap items-center justify-center gap-2 p-3 text-center text-dr-marke text-dr-text-3', className]} use:watch>
    {words}{#if button && onload}<Button size="sm" variant="quiet" onclick={onload}>Weitere laden</Button>{/if}
  </div>
{/if}
