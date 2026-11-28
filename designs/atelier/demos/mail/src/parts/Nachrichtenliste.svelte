<script>
  // atelier/mail-message-list - Nachrichtenliste (Vorgabe 5.2, C6): Kopf mit Postfach, Anzahl und Filter als Segment
  // (Alle, Ungelesen, Markiert, Mit Anhang, je mit Zahl); darunter dichte Zeilen mit Punkt in Akzent für ungelesen,
  // Absender (ungelesen 600), Anhang und Markierung als Symbol, Zeit in Chakra Petch rechts, Betreff und eine Zeile
  // Vorschau leise. In Gesendet und Entwürfe steht der Empfänger vorn. Mehrfachauswahl aus atelier/selection
  // (Klick, Befehlstaste, Umschalt, Aufziehen, Pfeile, Befehlstaste-A, Esc); Enter und Doppelklick öffnen Entwürfe.
  import { SelectionArea, Segmented, Icon, Counter, EmptyState, SCROLLBARS } from '@designkatalog/atelier';
  import { FILTER_NAMEN, nachrichten, vorschau } from '../lib/zustand.svelte.js';
  import { zeitKurz } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Mail }} */
  let { z } = $props();

  const alle = $derived(z.post.in(z.postfach));
  const filter = $derived(
    /** @type {const} */ (['alle', 'ungelesen', 'markiert', 'anhang']).map((f) => ({
      value: f,
      label: FILTER_NAMEN[f],
      count: f === 'alle' ? undefined : alle.filter((m) => (f === 'ungelesen' ? !m.gelesen : f === 'markiert' ? m.markiert : m.anhaenge.length > 0)).length,
    })),
  );
  const items = $derived(z.liste.map((m) => ({ id: m.id, label: `${m.von.name}: ${m.betreff}`, m })));
  const ungelesen = $derived(alle.filter((m) => !m.gelesen).length);

  /** @param {string} id */
  function oeffne(id) {
    const m = z.post.get(id);
    if (m && z.post.postfach(m.ordner)?.art === 'entwuerfe') z.bearbeiteEntwurf(id);
    else if (m) z.post.gelesen([id], true);
  }
  const leer = $derived(
    z.suche.trim()
      ? `Keine Treffer für "${z.suche}" in ${z.ordner?.name}.`
      : z.filter !== 'alle'
        ? `Keine Nachrichten mit dem Filter ${FILTER_NAMEN[z.filter]}.`
        : `${z.ordner?.name} ist leer.`,
  );
</script>

<section data-el="atelier/mail-message-list" aria-label="Nachrichten in {z.ordner?.name}" class="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-at-flaeche">
  <header class="grid gap-at-l4 bg-at-leiste px-at-l8 py-at-l5 shadow-[inset_0_-1px_0_var(--at-rand)]">
    <div class="flex min-w-0 flex-wrap items-baseline gap-x-at-l8 gap-y-at-l2">
      <h2 class="flex min-w-0 items-center gap-at-l6 font-semibold">
        <Icon name={z.ordner?.icon ?? 'inbox'} class="text-at-text-2" /><span class="truncate">{z.ordner?.name}</span>
        {#if z.ordner?.konto}<span class="font-normal text-at-text-3">{z.post.konten.find((k) => k.id === z.ordner?.konto)?.name}</span>{/if}
      </h2>
      <span class="ml-auto text-at-status whitespace-nowrap text-at-text-2">
        <Counter value={alle.length} /> {alle.length === 1 ? 'Nachricht' : 'Nachrichten'}{#if ungelesen}, <Counter value={ungelesen} tone="akzent" /> ungelesen{/if}
      </span>
    </div>
    <Segmented options={filter} bind:value={() => z.filter, (v) => z.setzeFilter(/** @type {any} */ (v))} label="Filter der Liste" />
  </header>
  <div class={['min-h-0 flex-1 overflow-y-auto bg-at-feld', SCROLLBARS]}>
    {#if items.length}
      <SelectionArea {items} bind:selected={z.auswahl} label="Nachrichten" onopen={oeffne} class="grid content-start">
        {#snippet item({ item, selected })}
          {@const m = item.m}
          {@const wer = z.zeigtEmpfaenger ? `An: ${m.an.map((a) => a.name).join(', ') || 'noch niemand'}` : m.von.name}
          <div
            class={[
              'grid cursor-default grid-cols-[calc(0.625rem*var(--at-faktor))_minmax(0,1fr)] gap-x-at-l4 py-at-l5 pr-at-l8 pl-at-l4 shadow-[inset_0_-1px_0_var(--at-rand)]',
              selected ? 'bg-at-wahl text-at-text' : 'hover:bg-at-hover',
            ]}
          >
            <span class="grid h-[1.3em] place-items-center">
              {#if !m.gelesen}<span class="size-at-punkt rounded-full bg-at-akzent" title="Ungelesen"></span>{/if}
            </span>
            <span class="grid min-w-0 gap-at-l1">
              <span class="flex min-w-0 items-center gap-at-l6">
                <span class={['min-w-0 flex-1 truncate', !m.gelesen && 'font-semibold']}>{wer}</span>
                {#if m.anhaenge.length}<Icon name="paperclip" label="mit Anhang" class="text-at-einheit text-at-text-3" />{/if}
                {#if m.markiert}<Icon name="flag" label="markiert" class="text-at-einheit text-at-akzent" />{/if}
                <span class="font-at-zahl text-at-status whitespace-nowrap text-at-text-3">{zeitKurz(m.zeit)}</span>
              </span>
              <span class={['truncate', m.gelesen ? 'text-at-text-2' : 'text-at-text']}>{m.betreff}</span>
              <span class="truncate text-at-status text-at-text-3">{vorschau(m.text) || 'Ohne Text'}</span>
            </span>
          </div>
        {/snippet}
      </SelectionArea>
    {:else}
      <EmptyState icon={z.suche ? 'magnifying-glass' : 'inbox'} text={leer} />
    {/if}
  </div>
  <p class="at-nur-vorleser" aria-live="polite">{nachrichten(z.liste.length)} in der Liste</p>
</section>
