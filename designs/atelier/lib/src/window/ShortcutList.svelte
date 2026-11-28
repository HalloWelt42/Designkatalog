<script>
  // atelier/shortcut-list - Übersicht der Tastenkürzel (F1 als Inhalt, Fensterform G3 im Dialog kuerzel 720 px,
  // Menü Hilfe "Tastenkürzel ⌘/"): oben das Suchfeld, darunter je Bereich eine Spalte mit Kopfzeile und Zeilen 24 px
  // aus Befehl und Kürzel als Tastenkappen (atelier/kbd). Die Spalten richten sich nach der Breite des Felds
  // (mindestens 16 rem), gleich hoch je Reihe. Die Suche findet Befehl, Bereich und Kürzel ("⌘J", "Ebene"); ohne
  // Treffer ein leiser Satz. Kürzel brechen nie mitten um.
  import SearchInput from '../forms/SearchInput.svelte';
  import Kbd from '../content/Kbd.svelte';
  import Grid from '../layout/Grid.svelte';
  import { HEADLINE, QUIET } from '../foundations/classes.js';

  /**
   * @type {{
   *   groups: { title: string, items: { label: string, keys: string | string[], hint?: string }[] }[],
   *   query?: string, class?: string
   * }}
   */
  let { groups, query = $bindable(''), class: className = '' } = $props();

  const norm = (/** @type {string} */ s) => s.toLocaleLowerCase('de-DE');
  const shown = $derived.by(() => {
    const q = norm(query.trim());
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: norm(g.title).includes(q)
          ? g.items
          : g.items.filter((it) => norm(`${it.label} ${[it.keys].flat().join('')} ${it.hint ?? ''}`).includes(q)),
      }))
      .filter((g) => g.items.length);
  });
  const total = $derived(shown.reduce((n, g) => n + g.items.length, 0));
</script>

<div data-el="atelier/shortcut-list" class={['grid min-w-0 gap-at-l10', className]}>
  <SearchInput bind:value={query} label="Kürzel suchen" placeholder="Befehl oder Kürzel suchen" count={query ? total : undefined} />
  {#if shown.length}
    <Grid min={16} gap={12}>
      {#each shown as group (group.title)}
        <section aria-label={group.title} class="grid min-w-0 content-start gap-at-l1">
          <h3 class={[HEADLINE, 'pb-at-l2']}>{group.title}</h3>
          <dl class="m-0 grid gap-at-l1">
            {#each group.items as item (item.label)}
              <div class="grid min-h-at-zeile grid-cols-[minmax(0,1fr)_auto] items-center gap-x-at-l8 border-b border-at-rand-stark py-at-l1 last:border-b-0">
                <dt class="min-w-0">{item.label}{#if item.hint}<span class={[QUIET, 'block']}>{item.hint}</span>{/if}</dt>
                <dd class="m-0"><Kbd keys={item.keys} /></dd>
              </div>
            {/each}
          </dl>
        </section>
      {/each}
    </Grid>
  {:else}
    <p class={QUIET} role="status">Kein Kürzel gefunden für "{query}".</p>
  {/if}
</div>
