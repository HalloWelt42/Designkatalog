<script>
  // kiste/social-thread-list - Unterhaltungen als Eintragsliste der Bibliothek (.r-kompakt, Vorgabe 5.7): je Gespräch
  // Nutzerbild, Name, darunter die letzte Nachricht, Zeit in Mono und die Zahl ungelesener Nachrichten als Marke. Das
  // offene Gespräch steht als Tintenfläche (Wahl). Am Rechner dicht in der Mittelspalte (kompakt), am Telefon und
  // Tablet als Karten in Griffhöhe.
  import { EntryList, EntryRow, EmptyState } from '@designkatalog/kiste';
  import { personById } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { visibleThreads, net } from '../lib/social.svelte.js';

  /** @type {{ current?: string, dense?: boolean, onpick?: () => void }} */
  let { current = '', dense = false, onpick } = $props();

  const threads = $derived(visibleThreads());
</script>

<div data-el="kiste/social-thread-list" class="min-w-0">
  {#if threads.length}
    <EntryList variant={dense ? 'kompakt' : 'zeilen'} label="Unterhaltungen">
      {#each threads as thread (thread.id)}
        {@const who = personById(thread.with)}
        <EntryRow
          name={who.name}
          sub={thread.last}
          subBelow
          stamp={thread.ago}
          avatar={{ name: who.name, status: thread.with === 'p1' ? 'verbunden' : undefined }}
          count={thread.unread || undefined}
          countLabel="ungelesen"
          state={thread.id === current ? 'gewaehlt' : 'normal'}
          current={thread.id === current}
          chevron={false}
          href={href('nachrichten', thread.id)}
          onclick={() => onpick?.()}
        />
      {/each}
    </EntryList>
  {:else}
    <EmptyState icon="comments" title="Kein Gespräch gefunden" text={`Zu "${net.threadQuery}" passt kein Name und keine Nachricht.`} level={3} />
  {/if}
</div>
