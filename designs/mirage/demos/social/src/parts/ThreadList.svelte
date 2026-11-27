<script>
  // Seitenteil mirage/social-thread-list - Gesprächsliste: Filterfeld, je Gespräch Avatar, Name, letzte Nachricht, Zeit
  // und Zahl ungelesener Nachrichten; das offene Gespräch ist markiert. Leerzustand, wenn der Filter nichts findet.
  import { Avatar, SearchInput, EmptyState, Badge } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { avatarTone } from '../data.js';
  import { FOCUS, NAV_ACTIVE, NAV_IDLE } from '../lib/classes.js';

  /** @type {{ activeId?: string | null, class?: string }} */
  let { activeId = null, class: className = '' } = $props();

  let filter = $state('');

  const threads = $derived(
    social.threads.filter((t) => {
      const q = filter.trim().toLowerCase();
      if (!q) return true;
      const person = personById(t.with);
      return person.name.toLowerCase().includes(q) || t.messages.some((m) => m.text.toLowerCase().includes(q));
    }),
  );
</script>

<section data-el="mirage/social-thread-list" aria-label="Gespräche" class={['flex min-h-0 flex-col', className]}>
  <div class="p-3 pb-2">
    <SearchInput bind:value={filter} placeholder="Gespräche filtern" label="Gespräche filtern" />
  </div>
  {#if threads.length}
    <ul class="min-h-0 flex-1 space-y-1 overflow-y-auto p-2 pt-1">
      {#each threads as thread (thread.id)}
        {@const person = personById(thread.with)}
        <li>
          <a
            href={href('nachrichten', thread.id)}
            aria-current={thread.id === activeId ? 'true' : undefined}
            class={['flex items-center gap-3 rounded-xl p-2.5 transition duration-200', thread.id === activeId ? NAV_ACTIVE : NAV_IDLE, FOCUS]}
          >
            <Avatar name={person.name} tone={avatarTone[person.id]} />
            <span class="min-w-0 flex-1">
              <span class="flex items-baseline justify-between gap-2">
                <span class={['truncate text-sm text-gray-900 dark:text-white', thread.unread ? 'font-semibold' : 'font-medium']}>{person.name}</span>
                <span class="shrink-0 text-xs text-gray-500 dark:text-zinc-500">{thread.ago}</span>
              </span>
              <span class="mt-0.5 flex items-center justify-between gap-2">
                <span class={['truncate text-sm', thread.unread ? 'text-gray-800 dark:text-zinc-200' : 'text-gray-500 dark:text-zinc-500']}>
                  {#if thread.typing}<span class="text-violet-600 dark:text-violet-300">schreibt …</span>{:else}{thread.last || 'Noch keine Nachrichten'}{/if}
                </span>
                {#if thread.unread}
                  <Badge variant="new">{thread.unread}<span class="sr-only"> ungelesen</span></Badge>
                {/if}
              </span>
            </span>
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <div class="p-3">
      <EmptyState icon="comments" title="Kein Gespräch gefunden">Kein Name und keine Nachricht passt zu "{filter.trim()}".</EmptyState>
    </div>
  {/if}
</section>
