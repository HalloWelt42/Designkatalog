<script>
  // dateiregie/social-profile-header - Profilkopf als Tafel: Titelbild breit, darunter Avatar, Name, Kennung, Rolle
  // und Ort, Beschreibung und Kennzahlen (Beiträge, Folgende, Folgt). Eigenes Profil: Profil bearbeiten öffnet ein
  // Fenster; fremdes Profil: Folgen als Umschalter und Nachricht öffnet das Gespräch.
  import { Panel, AspectRatio, Avatar, Stat, STAT_ROW, Button, ToggleButton, Icon } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { personById, initials, bildFuer, titelbild } from '@designkatalog/demo-content';
  import { href, navigate } from '../lib/router.svelte.js';
  import { ME, profileOf, isFollowing, toggleFollow, threadWith } from '../lib/social.svelte.js';
  import { coverByProfile } from '../data.js';

  /** @type {{ id: string, phone?: boolean, onedit?: () => void }} */
  let { id, phone = false, onedit } = $props();

  const person = $derived(personById(id));
  const profile = $derived(profileOf(id));
  const coverImage = $derived(coverByProfile[id] ? bildFuer(coverByProfile[id]) : titelbild('dateiregie', 'social'));
  const size = $derived(phone ? 'lg' : 'md');
</script>

<section data-el="dateiregie/social-profile-header" aria-label="Profil von {person.name}" class="min-w-0">
  <Panel as="div" label="Profil von {person.name}">
    <AspectRatio ratio="wide" label="Titelbild">
      {#snippet cover()}<Bild bild={coverImage} eager />{/snippet}
    </AspectRatio>
    <div class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
      <Avatar initials={initials(person.name)} label={person.name} size="lg" />
      <div class="grid min-w-0">
        <h1 class="text-dr-titel font-bold text-dr-text dr-umbruch">{person.name}</h1>
        <span class="dr-klein dr-umbruch">@{person.handle}</span>
      </div>
    </div>
    <p class="text-dr-gross leading-normal text-dr-text dr-umbruch">{profile.bio || 'Noch keine Beschreibung.'}</p>
    <p class="dr-klein flex flex-wrap gap-x-4 gap-y-1">
      <span class="inline-flex items-center gap-2"><Icon name="briefcase" class="text-dr-text-3" />{person.role}</span>
      <span class="inline-flex items-center gap-2"><Icon name="location-dot" class="text-dr-text-3" />{person.city}</span>
      {#if profile.since}<span class="inline-flex items-center gap-2"><Icon name="calendar" class="text-dr-text-3" />dabei seit {profile.since}</span>{/if}
    </p>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dr-rand pt-3">
      <div class={STAT_ROW}>
        <Stat label="Beiträge" value={profile.posts} />
        <Stat label="Folgende" value={profile.followers} tone="akzent" />
        <Stat label="Folgt" value={profile.following} />
      </div>
      <div class="ml-auto flex flex-wrap justify-end gap-2">
        {#if id === ME}
          <Button {size} icon="pen" onclick={onedit}>Profil bearbeiten</Button>
        {:else}
          <Button {size} icon="envelope" onclick={() => navigate(href('nachrichten', threadWith(id)))}>Nachricht</Button>
          <ToggleButton pressed={isFollowing(id)} onchange={() => toggleFollow(id)} {size} icon={isFollowing(id) ? 'user-check' : 'user-plus'}>
            {isFollowing(id) ? 'Folge ich' : 'Folgen'}
          </ToggleButton>
        {/if}
      </div>
    </div>
  </Panel>
</section>
