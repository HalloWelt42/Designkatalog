<script>
  // strukturblick/social-profile-header - Profilkopf: Titelbild in einer breiten Mulde, großer Avatar, Name, Kennung,
  // Rolle und Ort, Beschreibung, drei Kennzahlen und Folgen (bei anderen) bzw. Bearbeiten (eigenes Profil).
  import { AspectRatio, Avatar, StatTile, ToggleButton, Button, Icon } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild, personById } from '@designkatalog/demo-content';
  import { net, ME, profileOf, toggleFollow, showToast } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ id: string }} */
  let { id } = $props();
  const person = $derived(personById(id));
  const profile = $derived(profileOf(id));
  const following = $derived(net.following.includes(id));
  const size = $derived(viewport.wide ? 'md' : 'lg');
</script>

<section data-el="strukturblick/social-profile-header" class="@container/profil flex flex-col bg-sb-panel sb-erhaben">
  <AspectRatio ratio="wide" label="Titelbild">
    {#snippet cover()}<Bild bild={titelbild('strukturblick', 'social')} eager />{/snippet}
  </AspectRatio>
  <div class="flex flex-col gap-3 p-3 @lg/profil:p-4">
    <div class="flex flex-wrap items-end gap-3">
      <Avatar label={person.name} size="lg" />
      <div class="flex min-w-[min(100%,10rem)] flex-1 flex-col">
        <h1 class="m-0 text-sb-titel leading-tight font-semibold [overflow-wrap:anywhere]">{person.name}</h1>
        <span class="font-sb-mono text-sb-klein text-sb-text-3">@{person.handle}</span>
      </div>
      {#if id === ME}
        <Button {size} icon="pen" onclick={() => showToast('Profil bearbeiten ist in dieser Vorschau nicht verfügbar')}>Bearbeiten</Button>
      {:else}
        <ToggleButton {size} icon={following ? 'user-check' : 'user-plus'} pressed={following} onchange={() => toggleFollow(id)}>
          {following ? 'Folge ich' : 'Folgen'}
        </ToggleButton>
      {/if}
    </div>
    <p class="m-0 leading-[1.55]">{profile.bio}</p>
    <p class="m-0 flex flex-wrap gap-x-4 gap-y-1 text-sb-klein text-sb-text-2">
      <span><Icon name="briefcase" class="text-sb-text-3" /> {person.role}</span>
      <span><Icon name="location-dot" class="text-sb-text-3" /> {person.city}</span>
    </p>
    <div class="grid grid-cols-1 gap-2 @[22rem]/profil:grid-cols-3">
      <StatTile value={profile.posts} label="Beiträge" />
      <StatTile value={profile.followers} label="Folgende" />
      <StatTile value={profile.following} label="Folgt" />
    </div>
  </div>
</section>
