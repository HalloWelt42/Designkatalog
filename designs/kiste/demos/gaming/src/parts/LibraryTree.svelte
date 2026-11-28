<script>
  // kiste/gaming-library-tree - Bibliothek als Baum der Vorlage (C11): Gerät (kurz), Reihe, Spiel, je mit Zahl
  // (Spiele beziehungsweise Stunden). Verliehene Spiele stehen leise. Das Suchfeld darüber filtert den Baum und hebt
  // Treffer als Messingfläche hervor; ohne Treffer der Leerzustand. Das gezeigte Spiel ist die Tintenzeile.
  import { EmptyState, SearchInput, Tree } from '@designkatalog/kiste';
  import { places, series } from '../data.js';
  import { shelf } from '../lib/store.svelte.js';
  import { hrefFor, route } from '../lib/router.svelte.js';

  /** @type {{ onpick?: () => void, class?: string }} */
  let { onpick, class: className = '' } = $props();

  const needle = $derived(shelf.query.trim().toLocaleLowerCase('de-DE'));
  const hit = (/** @type {string} */ text) => !needle || text.toLocaleLowerCase('de-DE').includes(needle);

  const nodes = $derived(
    places
      .map((p) => {
        const kids = series
          .filter((s) => s.place === p.id)
          .map((s) => {
            const games = shelf.games.filter((g) => g.series === s.id && (hit(g.title) || hit(s.label) || hit(p.label)));
            return {
              id: s.id,
              label: s.label,
              icon: s.icon,
              count: games.length,
              children: games.map((g) => ({ id: g.id, label: g.title, icon: g.icon, count: Math.round(g.hours), empty: !!g.lentTo, href: hrefFor('spiel', g.id) })),
            };
          })
          .filter((s) => s.children.length);
        return { id: p.id, label: p.short, icon: p.icon, count: kids.reduce((n, s) => n + s.children.length, 0), children: kids };
      })
      .filter((p) => p.children.length),
  );
  let expanded = $state(['rechner', 'konsole', 'tragbar', 'aufbau', 'ruhig', 'abenteuer', 'tempo', 'unterwegs']);
  const value = $derived(route.seite === 'spiel' ? (route.id ?? undefined) : undefined);
</script>

<div data-el="kiste/gaming-library-tree" class={['grid min-w-0 content-start gap-3', className]}>
  <SearchInput bind:value={shelf.query} label="In der Bibliothek suchen" placeholder="Spiel, Reihe, Gerät" />
  {#if nodes.length}
    <Tree {nodes} {value} bind:expanded label="Bibliothek" query={shelf.query} onselect={() => onpick?.()} />
    <p class="px-2 text-ki-klein text-ki-tinte-leise">Zahl am Spiel: gespielte Stunden. Leise: verliehen.</p>
  {:else}
    <EmptyState icon="magnifying-glass" title="Kein Spiel gefunden" text="Nichts passt zu &quot;{shelf.query}&quot;." level={3} />
  {/if}
</div>
