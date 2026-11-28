<script>
  // dateiregie/gaming-friends - Freundesliste: je Freund eine Medienzeile mit Avatar und Leuchte (Kreis online, Dreieck
  // abwesend, Ring offline), Name und was gerade läuft; rechts Einladen. Wer offline ist, bekommt statt des Knopfs das
  // Wort "offline" als Schildchen, wer eingeladen ist, "Eingeladen". onlyOnline zeigt nur Erreichbare.
  import { Avatar, Badge, Button, MediaObject } from '@designkatalog/dateiregie';
  import { friends, initialsOf, STATUS } from '../data.js';
  import { invite, invited } from '../lib/store.svelte.js';

  /** @type {{ onlyOnline?: boolean, size?: 'sm' | 'md' | 'lg', class?: string }} */
  let { onlyOnline = false, size = 'sm', class: className = '' } = $props();

  const shown = $derived(onlyOnline ? friends.filter((f) => f.status !== 'offline') : friends);
</script>

<ul data-el="dateiregie/gaming-friends" class={['m-0 grid list-none p-0', className]}>
  {#each shown as f (f.id)}
    {@const name = f.person?.name ?? f.id}
    <li class="py-2 [&+&]:border-t [&+&]:border-dr-rand">
      <MediaObject title={name} text="{STATUS[f.status].label} · {f.activity}">
        {#snippet media()}<Avatar initials={initialsOf(name)} label={name} status={STATUS[f.status].tone} tone="neutral" />{/snippet}
        {#snippet aside()}
          {#if invited.ids.includes(f.id)}
            <Badge tone="gut" icon="check">Eingeladen</Badge>
          {:else if f.status === 'offline'}
            <Badge tone="ring">offline</Badge>
          {:else}
            <Button {size} icon="user-plus" aria-label="{name} einladen" onclick={() => invite(f.id, name)}>Einladen</Button>
          {/if}
        {/snippet}
      </MediaObject>
    </li>
  {/each}
</ul>
