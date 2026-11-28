<script>
  // dateiregie/blog-filter - Tafel zum Suchen und Filtern: Suche in Titel und Anriss mit Trefferzahl, Schlagwort als
  // Auswahl, Reihenfolge als Segment (am Telefon als Auswahl mit 44 px), gesetzte Filter als Chips zum Entfernen.
  // Alles steht in der Adresse (?q=, ?tag=, ?sort=) und ersetzt den Eintrag im Verlauf.
  import { Panel, FormTable, FormRow, SearchInput, Select, Segmented, Chip } from '@designkatalog/dateiregie';
  import { tags, postsWithTag, ORDERS } from '../posts.js';
  import { route, href, navigate } from '../lib/router.svelte.js';

  /** @type {{ count: number, phone?: boolean }} */
  let { count, phone = false } = $props();

  let q = $state(route.query.q ?? '');
  const tag = $derived(route.query.tag ?? '');
  const sort = $derived(route.query.sort ?? 'neu');

  /** @param {Record<string, string>} change */
  function update(change) {
    const next = { ...route.query, ...change };
    delete next.aufnahme;
    navigate(href(next), { replace: true, keepScroll: true });
  }

  // Die Suche folgt der Adresse (Zurück, Chip entfernen)
  $effect(() => {
    const fromUrl = route.query.q ?? '';
    if (fromUrl !== q.trim()) q = fromUrl;
  });

  const tagOptions = $derived(tags.map((t) => ({ value: t, label: `${t} (${postsWithTag(t).length})` })));
  const orderLabel = $derived(ORDERS.find((o) => o.value === sort)?.label ?? 'Neueste');
</script>

<Panel title="Suchen und filtern" icon="filter">
  <div data-el="dateiregie/blog-filter" class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <FormTable label="Filter der Beiträge">
      <FormRow label="Suche">
        {#snippet children({ id })}
          <SearchInput {id} bind:value={q} label="Beiträge durchsuchen" placeholder="Titel oder Anriss" count={count} oninput={(v) => update({ q: v.trim() })} size={phone ? 'lg' : 'md'} />
        {/snippet}
      </FormRow>
      <FormRow label="Schlagwort">
        {#snippet children({ id })}
          <Select {id} options={tagOptions} placeholder="Alle Schlagworte" value={tag} size={phone ? 'lg' : 'md'} onchange={(v) => update({ tag: v })} />
        {/snippet}
      </FormRow>
      <FormRow label="Reihenfolge" labelAs={phone ? 'label' : 'span'}>
        {#snippet children({ id })}
          {#if phone}
            <Select {id} options={ORDERS} value={sort} size="lg" onchange={(v) => update({ sort: v === 'neu' ? '' : v })} />
          {:else}
            <Segmented label="Reihenfolge" options={ORDERS} value={sort} full onchange={(v) => update({ sort: v === 'neu' ? '' : v })} />
          {/if}
        {/snippet}
      </FormRow>
    </FormTable>
    {#if tag || route.query.q || sort !== 'neu'}
      <div class="flex flex-wrap items-center gap-2" aria-label="Gesetzte Filter">
        {#if route.query.q}<Chip field="Suche" label={route.query.q} removeLabel="Suche entfernen" onremove={() => update({ q: '' })} />{/if}
        {#if tag}<Chip field="Schlagwort" label={tag} removeLabel="Schlagwort entfernen" onremove={() => update({ tag: '' })} />{/if}
        {#if sort !== 'neu'}<Chip field="Reihenfolge" label={orderLabel} tone="neutral" removeLabel="Reihenfolge zurücksetzen" onremove={() => update({ sort: '' })} />{/if}
      </div>
    {/if}
  </div>
</Panel>
