<script>
  // kiste/pagination - Seitenwahl (Abschnitt 4, Protokoll seitenweise r36): Zurück und Weiter als Symbolknöpfe, dazwischen
  // die Seitenzahlen als quadratische Tasten in Knopfhöhe (34, Tablet und Telefon 44, mindestens so breit wie hoch)
  // mit Tabellenziffern; die aktuelle Seite als Tintenfläche (aria-current), Lücken als Auslassung. Daneben in Worten
  // "Seite 3 von 12". size sm nimmt die kleine Höhe (28 / 44). Am Rand gesperrt mit Grund im title. Zeigt immer die
  // erste und letzte Seite und die Nachbarn der aktuellen (siblings).
  import IconButton from '../actions/IconButton.svelte';
  import { ICON_BUTTON_CORE, ICON_BUTTON_VARIANTS, BUTTON_PRESSED } from '../actions/classes.js';
  import { PAGE_NUMBER } from './classes.js';

  /**
   * @type {{ page?: number, pages: number, siblings?: number, size?: 'sm' | 'md', label?: string, summary?: boolean,
   *   onchange?: (page: number) => void, class?: string }}
   */
  let { page = $bindable(1), pages, siblings = 1, size = 'md', label = 'Seiten', summary = true, onchange, class: className = '' } = $props();

  const list = $derived.by(() => {
    /** @type {(number | 'gap')[]} */
    const out = [];
    for (let p = 1; p <= pages; p++) {
      if (p === 1 || p === pages || Math.abs(p - page) <= siblings) out.push(p);
      else if (out[out.length - 1] !== 'gap') out.push('gap');
    }
    return out;
  });

  function go(p) {
    const next = Math.min(pages, Math.max(1, p));
    if (next === page) return;
    page = next;
    onchange?.(next);
  }

  const SIZE = { sm: 'h-ki-griff-klein min-w-ki-griff-klein', md: 'h-ki-griff min-w-ki-griff' };
</script>

<nav data-el="kiste/pagination" aria-label={label} class={['flex flex-wrap items-center gap-x-3 gap-y-2', className]}>
  <ul class="flex flex-wrap items-center gap-1">
    <li>
      <IconButton
        icon="chevron-left"
        {size}
        label={page <= 1 ? 'Vorige Seite: schon auf der ersten Seite' : 'Vorige Seite'}
        disabled={page <= 1}
        onclick={() => go(page - 1)}
      />
    </li>
    {#each list as p, i (p === 'gap' ? `gap-${i}` : p)}
      <li>
        {#if p === 'gap'}
          <span class="grid min-w-6 place-items-center text-ki-tinte-leise" aria-hidden="true">…</span>
        {:else}
          <button
            type="button"
            aria-current={p === page ? 'page' : undefined}
            aria-label="Seite {p}"
            onclick={() => go(p)}
            class={[ICON_BUTTON_CORE, SIZE[size], 'px-1.5', p === page ? BUTTON_PRESSED : ICON_BUTTON_VARIANTS.standard]}
          >
            <span class={PAGE_NUMBER}>{p}</span>
          </button>
        {/if}
      </li>
    {/each}
    <li>
      <IconButton
        icon="chevron-right"
        {size}
        label={page >= pages ? 'Nächste Seite: schon auf der letzten Seite' : 'Nächste Seite'}
        disabled={page >= pages}
        onclick={() => go(page + 1)}
      />
    </li>
  </ul>
  {#if summary}
    <span class="ki-zahl text-ki-klein whitespace-nowrap text-ki-tinte-leise" aria-live="polite">Seite {page} von {pages}</span>
  {/if}
</nav>
