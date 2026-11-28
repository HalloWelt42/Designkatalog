<script>
  // Filterzeile über der Artikelliste: Suche im Titel und Anriss, Reihenfolge (neueste oder kürzeste zuerst),
  // aktives Schlagwort als Chip zum Entfernen und die Trefferzahl in Mono. Alles steht in der Adresse
  // (?q=, ?sort=, ?tag=), damit Zurück und Vor den Filter mitnehmen.
  import { SearchInput, Segmented, Chip, Counter } from '@designkatalog/strukturblick';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';

  /** @type {{ count: number, total: number }} */
  let { count, total } = $props();

  const phone = $derived(mode() === 'phone');
  const tag = $derived(route.query.tag ?? '');
  let q = $state(route.query.q ?? '');

  // Adresse geändert (Zurück, Chip entfernt): Feld nachziehen, ohne beim Tippen Leerzeichen zu schlucken
  $effect(() => {
    const fromUrl = route.query.q ?? '';
    if (fromUrl !== q.trim()) q = fromUrl;
  });

  /** @param {Record<string, string | undefined>} change */
  function update(change) {
    navigate(href({ ...route.query, ...change }), { replace: true, keepScroll: true });
  }

  const sortOptions = [
    { value: 'neu', label: 'Neueste', icon: 'arrow-down-wide-short' },
    { value: 'kurz', label: 'Kürzeste', icon: 'clock' },
  ];
</script>

<div data-el="strukturblick/blog-filter" class="flex min-w-0 flex-col gap-2">
  <div class="flex min-w-0 flex-wrap items-center gap-2">
    <SearchInput
      bind:value={q}
      label="Beiträge durchsuchen"
      placeholder="Titel oder Anriss"
      size={phone ? 'lg' : 'md'}
      class="min-w-0 flex-1 basis-56"
      oninput={() => update({ q: q.trim() || undefined })}
      onclear={() => update({ q: undefined })}
    />
    <Segmented
      options={sortOptions}
      value={route.query.sort === 'kurz' ? 'kurz' : 'neu'}
      label="Reihenfolge"
      size={phone ? 'lg' : 'md'}
      full={phone}
      class={phone ? 'w-full' : ''}
      onchange={(value) => update({ sort: value === 'kurz' ? 'kurz' : undefined })}
    />
  </div>
  <div class="flex min-w-0 flex-wrap items-center gap-2 text-sb-klein text-sb-text-2">
    <span class="flex items-center gap-1.5 whitespace-nowrap"><Counter value={count} tone="strong" /> von <Counter value={total} /> Beiträgen</span>
    {#if tag}
      <Chip field="Schlagwort" label={tag} size={phone ? 'lg' : 'md'} removeLabel="Schlagwort {tag} entfernen" onremove={() => update({ tag: undefined })} />
    {/if}
    {#if route.query.q}
      <Chip field="Suche" label={route.query.q} size={phone ? 'lg' : 'md'} removeLabel="Suche leeren" onremove={() => update({ q: undefined })} />
    {/if}
  </div>
</div>
