<script>
  // strukturblick/social-notification-list - Mitteilungen: Avatar mit Art-Symbol, Name und Satz, Zeit; ungelesene
  // sind hinterlegt und tragen eine Lampe. Antippen markiert als gelesen und öffnet das Profil.
  import { Avatar, Icon, StatusDot, EmptyState } from '@designkatalog/strukturblick';
  import { personById } from '@designkatalog/demo-content';
  import { markRead } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ items: { id: string, kind: string, who: string, text: string, ago: string, unread: boolean }[] }} */
  let { items } = $props();

  const kinds = {
    like: { icon: 'heart', label: 'Gefällt mir' },
    follow: { icon: 'user-plus', label: 'Folgt dir' },
    comment: { icon: 'comment', label: 'Kommentar' },
    mention: { icon: 'at', label: 'Erwähnung' },
  };
</script>

{#if items.length}
  <ul data-el="strukturblick/social-notification-list" class="m-0 flex list-none flex-col p-0" aria-label="Mitteilungen">
    {#each items as n (n.id)}
      {@const p = personById(n.who)}
      <li>
        <a
          href={href('profil', n.who)}
          onclick={() => markRead(n.id)}
          class={[
            'flex min-h-[3.625rem] items-center gap-3 px-3 py-2 text-sb-text-1 no-underline sb-linie-unten sb-fokus-innen hover:bg-sb-akzent-weich',
            n.unread && 'bg-sb-gewaehlt',
          ]}
        >
          <span class="relative shrink-0">
            <Avatar label={p.name} />
            <span class="absolute -right-1.5 -bottom-1.5 flex size-5 items-center justify-center bg-sb-akzent-flaeche text-[0.7rem] text-sb-auf-akzent sb-lichtkante">
              <Icon name={kinds[n.kind].icon} label={kinds[n.kind].label} />
            </span>
          </span>
          <span class="flex min-w-0 flex-1 flex-col [overflow-wrap:break-word]">
            <span><strong class="font-semibold">{p.name}</strong> {n.text}</span>
            <span class="text-sb-marke text-sb-text-3">{n.ago}</span>
          </span>
          {#if n.unread}<StatusDot tone="good" label="ungelesen" />{/if}
        </a>
      </li>
    {/each}
  </ul>
{:else}
  <EmptyState icon="bell-slash">Keine Mitteilungen dieser Art.</EmptyState>
{/if}
