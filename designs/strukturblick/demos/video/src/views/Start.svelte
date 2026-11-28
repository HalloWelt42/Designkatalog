<script>
  // Startansicht der Mediathek: Im Blick, Weiterschauen, Zahlen mit Titelbild, dann die Reihen Neu und Wissen.
  import Feature from '../parts/Feature.svelte';
  import Row from '../parts/Row.svelte';
  import Overview from '../parts/Overview.svelte';
  import { titleById, featuredId, rows } from '../data.js';
  import { started } from '../lib/store.svelte.js';
  import { href } from '../lib/router.svelte.js';

  const others = rows.filter((r) => r.title !== 'Weiterschauen');
  const icons = { Neu: 'circle-plus', Wissen: 'lightbulb' };
</script>

<div class="flex min-w-0 flex-col gap-5">
  <Feature item={titleById(featuredId)} />
  {#if started().length}
    <Row title="Weiterschauen" icon="clock-rotate-left" items={started()} more={{ label: 'Als Liste', href: href('weiterschauen') }} />
  {/if}
  <Overview />
  {#each others as row (row.title)}
    <Row title={row.title} icon={icons[row.title] ?? 'film'} items={row.ids.map(titleById)} more={{ label: 'Alle Titel', href: href('alle') }} />
  {/each}
</div>
