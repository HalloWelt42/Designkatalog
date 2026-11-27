<script>
  // Seitenteil mirage/social-notification-list - Mitteilungen als Liste: Avatar mit Art-Symbol (Gefällt mir, Folgen,
  // Kommentar, Erwähnung), Text, Zeit; ungelesene getönt mit violettem Punkt. Ein Klick markiert als gelesen und öffnet
  // das Profil der Person.
  import { Avatar, Icon } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { avatarTone } from '../data.js';
  import { CARD, FOCUS } from '../lib/classes.js';

  /** @type {{ items: import('../lib/social.svelte.js').Notice[] }} */
  let { items } = $props();

  const kinds = {
    like: { icon: 'heart', tile: 'bg-rose-500 text-white', label: 'Gefällt mir' },
    follow: { icon: 'user-plus', tile: 'bg-violet-500 text-white', label: 'Neuer Follower' },
    comment: { icon: 'comment', tile: 'bg-cyan-500 text-white', label: 'Kommentar' },
    mention: { icon: 'at', tile: 'bg-emerald-500 text-white', label: 'Erwähnung' },
  };
</script>

<ul data-el="mirage/social-notification-list" class={[CARD, 'divide-y divide-black/5 overflow-hidden dark:divide-white/5']}>
  {#each items as notice (notice.id)}
    {@const person = personById(notice.who)}
    {@const kind = kinds[notice.kind]}
    <li>
      <a
        href={href('profil', person.id)}
        onclick={() => social.markRead(notice.id)}
        class={[
          'flex items-center gap-4 px-4 py-4 transition duration-200 sm:px-5',
          notice.read ? 'hover:bg-gray-200/60 dark:hover:bg-haiti' : 'bg-violet-50 hover:bg-violet-100/80 dark:bg-violet-950/25 dark:hover:bg-violet-950/40',
          FOCUS,
          'focus-visible:ring-inset',
        ]}
      >
        <span class="relative shrink-0">
          <Avatar name={person.name} tone={avatarTone[person.id]} />
          <span class={['absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full ring-2 ring-gray-100 dark:ring-mirage', kind.tile]}>
            <Icon name={kind.icon} class="text-[0.6rem]" label={kind.label} />
          </span>
        </span>
        <span class="min-w-0 flex-1">
          <span class="block text-sm leading-snug text-gray-700 dark:text-zinc-300">
            <span class="font-semibold text-gray-900 dark:text-white">{person.name}</span>
            {notice.text}
          </span>
          <span class="mt-1 block text-xs text-gray-500 dark:text-zinc-500">{notice.ago}</span>
        </span>
        {#if !notice.read}
          <span class="size-2.5 shrink-0 rounded-full bg-violet-500 dark:bg-violet-400" role="img" aria-label="ungelesen"></span>
        {/if}
      </a>
    </li>
  {/each}
</ul>
