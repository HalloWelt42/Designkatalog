<script>
  // dateiregie/social-notifications - Mitteilungen als Liste: je Mitteilung Avatar (ungelesen mit Leuchte), Name und
  // Satz, Zeit und die Art als Schildchen. Ungelesene stehen in kräftiger Schrift. Öffnen liest die Mitteilung und
  // führt zum Ziel: Folgen zum Profil, sonst in den Verlauf. Unter 18rem Breite rückt das Schildchen unter den Satz.
  import { Avatar, Badge, EmptyState } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { markNotification } from '../lib/social.svelte.js';
  import { notificationKinds } from '../data.js';

  /** @type {{ items: { id: string, kind: string, who: string, text: string, ago: string, unread: boolean }[] }} */
  let { items } = $props();
</script>

<div data-el="dateiregie/social-notifications" class="min-w-0">
  {#if items.length}
    <ul class="m-0 grid list-none p-0 @container">
      {#each items as n (n.id)}
        {@const who = personById(n.who)}
        {@const kind = notificationKinds[n.kind]}
        <li class="[&+&]:border-t [&+&]:border-dr-rand">
          <a
            href={n.kind === 'follow' ? href('profil', n.who) : href('start')}
            onclick={() => markNotification(n.id)}
            class="grid min-h-dr-h3 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-3 @min-[18rem]:grid-cols-[auto_minmax(0,1fr)_auto] @min-[18rem]:gap-y-3 py-2.5 text-dr-text no-underline hover:bg-dr-bereich dr-fokus"
          >
            <Avatar initials={initials(who.name)} label={who.name} tone={n.unread ? 'akzent' : 'neutral'} status={n.unread ? 'info' : undefined} />
            <span class="grid min-w-0 gap-0.5">
              <span class={['text-dr-klein dr-umbruch', n.unread ? 'font-semibold' : 'font-normal text-dr-text-2']}><b class="font-semibold text-dr-text">{who.name}</b> {n.text}</span>
              <span class="dr-zahl text-dr-marke text-dr-text-3">{n.ago}{n.unread ? ' · neu' : ''}</span>
            </span>
            <Badge tone={kind.tone} icon={kind.icon} class="col-start-2 justify-self-start @min-[18rem]:col-start-auto">{kind.label}</Badge>
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="bell" tone="leise" title="Keine Mitteilungen dieser Art" headingLevel={3}>Wähle oben eine andere Art.</EmptyState>
  {/if}
</div>
