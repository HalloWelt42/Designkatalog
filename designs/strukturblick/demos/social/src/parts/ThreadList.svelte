<script>
  // strukturblick/social-thread-list - Gesprächsliste: je Gespräch Avatar, Name, letzte Nachricht gekürzt, Zeit und
  // ungelesene Nachrichten als Zähler. Das gewählte Gespräch ist hinterlegt; jede Zeile ist ein Verweis.
  import { Avatar, Badge } from '@designkatalog/strukturblick';
  import { personById } from '@designkatalog/demo-content';
  import { net } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ selected?: string }} */
  let { selected = '' } = $props();
</script>

<ul data-el="strukturblick/social-thread-list" class="m-0 flex list-none flex-col p-0" aria-label="Gespräche">
  {#each net.threads as t (t.id)}
    {@const p = personById(t.with)}
    <li>
      <a
        href={href('nachrichten', t.id)}
        aria-current={t.id === selected ? 'page' : undefined}
        class={[
          'flex min-h-[3.625rem] items-center gap-3 px-3 py-2 text-sb-text-1 no-underline sb-linie-unten sb-fokus-innen hover:bg-sb-akzent-weich',
          t.id === selected && 'bg-sb-gewaehlt',
        ]}
      >
        <Avatar label={p.name} />
        <span class="flex min-w-0 flex-1 flex-col">
          <span class={['truncate', (t.unread || t.id === selected) && 'font-semibold']}>{p.name}</span>
          <span class="truncate text-sb-klein text-sb-text-2">{t.last}</span>
        </span>
        <span class="flex shrink-0 flex-col items-end gap-1">
          <span class="text-sb-marke whitespace-nowrap text-sb-text-3">{t.ago}</span>
          {#if t.unread}<Badge font="mono" title="{t.unread} ungelesen">{t.unread}</Badge>{/if}
        </span>
      </a>
    </li>
  {/each}
</ul>
