<script>
  // Freunde: Liste mit Statuspunkt (online mit pulsierendem Ring, abwesend bernstein, offline grau),
  // Tätigkeit und Einladen-Taste für Freunde, die online sind. collapsible: am Telefon und Tablet
  // ausklappbar, im Kopf die Avatare der Freunde online.
  import { slide } from 'svelte/transition';
  import { Avatar, AvatarGroup, Button, Icon, LiveDot } from '@designkatalog/mirage';
  import { friends, toneFor } from '../data.js';
  import { invitations } from '../lib/store.svelte.js';
  import { reducedMotion } from '../lib/theme.svelte.js';

  /** @type {{ collapsible?: boolean, open?: boolean, id?: string, class?: string }} */
  let { collapsible = false, open = $bindable(false), id = 'freunde', class: className = '' } = $props();

  const online = friends.filter((f) => f.status === 'online');
  const statusText = { online: 'Online', abwesend: 'Abwesend', offline: 'Offline' };
  const uid = $props.id();
  const expanded = $derived(!collapsible || open);
</script>

{#snippet dot(status)}
  <span class="absolute -right-0.5 -bottom-0.5 grid size-3.5 place-items-center rounded-full bg-gray-100 dark:bg-mirage">
    {#if status === 'online'}
      <LiveDot label={statusText.online} />
    {:else if status === 'abwesend'}
      <span class="size-2 rounded-full bg-amber-400" role="img" aria-label={statusText.abwesend}></span>
    {:else}
      <span class="size-2 rounded-full bg-gray-400 dark:bg-gray-600" role="img" aria-label={statusText.offline}></span>
    {/if}
  </span>
{/snippet}

<section
  data-el="mirage/gaming-friends"
  {id}
  aria-labelledby="{uid}-title"
  class={['scroll-mt-24 rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
>
  {#if collapsible}
    <h2 id="{uid}-title">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="{uid}-list"
        onclick={() => (open = !open)}
        class="flex min-h-16 w-full items-center gap-3 rounded-2xl px-5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
      >
        <span class="grow">
          <span class="block font-semibold text-gray-900 dark:text-white">Freunde</span>
          <span class="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"><LiveDot /> {online.length} online</span>
        </span>
        <AvatarGroup people={online.map((f) => ({ name: f.person.name, tone: toneFor(f.id) }))} size="xs" max={3} class="*:ring-gray-100! dark:*:ring-mirage!" />
        <Icon name="chevron-down" class={['text-[0.85rem] text-gray-400 transition-transform duration-200', open && 'rotate-180']} />
      </button>
    </h2>
  {:else}
    <div class="flex items-center justify-between px-5 pt-5">
      <h2 id="{uid}-title" class="font-semibold text-gray-900 dark:text-white">Freunde</h2>
      <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
        {online.length} online
      </span>
    </div>
  {/if}

  {#if expanded}
    <ul id="{uid}-list" class="flex flex-col gap-1 px-2 pt-2 pb-3" transition:slide={{ duration: collapsible && !reducedMotion() ? 250 : 0 }}>
      {#each friends as friend (friend.id)}
        {@const invitedNow = invitations.has(friend.id)}
        <li class="flex items-center gap-3 rounded-xl px-3 py-2.5 transition duration-200 hover:bg-white/60 dark:hover:bg-slate-950/30">
          <span class="relative">
            <Avatar name={friend.person.name} size="sm" tone={toneFor(friend.id)} class={friend.status === 'offline' ? 'opacity-50' : ''} />
            {@render dot(friend.status)}
          </span>
          <span class="min-w-0 grow">
            <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{friend.person.name}</span>
            <span class={['block truncate text-xs', friend.status === 'online' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400']}>
              {friend.status === 'offline' || friend.status === 'abwesend' ? `${statusText[friend.status]}, ${friend.activity}` : friend.activity}
            </span>
          </span>
          {#if friend.status === 'online'}
            <Button
              variant={invitedNow ? 'ghost' : 'soft'}
              size="sm"
              shape="pill"
              icon={invitedNow ? 'check' : 'user-plus'}
              disabled={invitedNow}
              onclick={() => invitations.send(friend)}
              class="min-h-11 lg:min-h-9"
              aria-label={invitedNow ? `${friend.person.name} ist eingeladen` : `${friend.person.name} einladen`}
            >
              <span class="hidden 2xs:inline">{invitedNow ? 'Eingeladen' : 'Einladen'}</span>
            </Button>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
</section>
