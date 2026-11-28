<script>
  // dateiregie/social-thread-list - Gespräche als Liste: je Gespräch Avatar, Name, letzte Nachricht und Zeit, ungelesene
  // mit Leuchte und Zahl; das offene Gespräch liegt auf dem weichen Akzent. Ein Feld filtert nach Name oder Text.
  import { Avatar, Counter, StatusLight, SearchInput, EmptyState } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { net } from '../lib/social.svelte.js';

  /** @type {{ current?: string }} */
  let { current = '' } = $props();

  let query = $state('');
  const list = $derived(
    net.threads.filter((t) => {
      const needle = query.trim().toLowerCase();
      if (!needle) return true;
      const who = personById(t.with);
      return [who.name, who.handle, t.last].some((s) => s.toLowerCase().includes(needle));
    }),
  );
</script>

<div data-el="dateiregie/social-thread-list" class="grid min-w-0 content-start gap-2">
  <SearchInput bind:value={query} label="Gespräche durchsuchen" placeholder="Name oder Text" count={query ? list.length : undefined} />
  {#if list.length}
    <nav aria-label="Gespräche" class="grid gap-0.5">
      {#each list as t (t.id)}
        {@const who = personById(t.with)}
        {@const open = t.id === current}
        <a
          href={href('nachrichten', t.id)}
          aria-current={open ? 'page' : undefined}
          class={[
            'grid min-h-dr-h3 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-dr-r2 px-2 py-2 text-dr-text no-underline',
            open ? 'bg-dr-akzent-weich dr-fokus-gewaehlt' : 'hover:bg-dr-flaeche-2 dr-fokus',
          ]}
        >
          <Avatar initials={initials(who.name)} label={who.name} tone={open ? 'akzent' : 'neutral'} />
          <span class="grid min-w-0">
            <b class={['truncate font-semibold', open && 'text-dr-akzent']}>{who.name}</b>
            <span class={['truncate text-dr-marke', t.unread ? 'font-semibold text-dr-text' : 'text-dr-text-2']}>{t.last}</span>
          </span>
          <span class="grid justify-items-end gap-1">
            <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-3">{t.ago}</span>
            {#if t.unread}
              <StatusLight tone="info"><Counter value={t.unread} tone="akzent" label="ungelesen" /></StatusLight>
            {/if}
          </span>
        </a>
      {/each}
    </nav>
  {:else}
    <EmptyState icon="envelope" tone="leise" title="Kein Gespräch gefunden" headingLevel={3}>Anderer Name oder anderes Wort?</EmptyState>
  {/if}
</div>
