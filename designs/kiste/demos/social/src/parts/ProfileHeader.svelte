<script>
  // kiste/social-profile-header - Profilkopf: Titelbild eingepasst (wenn das Konto eins hat), Avatar groß, Name in der
  // Titelschrift, Kennung in Mono, Beschreibung, Rolle, Ort und "dabei seit", darunter drei Kennzahl-Kacheln. Eigenes
  // Profil: Bearbeiten öffnet das Fenster; fremdes Profil: Folgen schaltet, Nachricht öffnet das Gespräch. Breit steht
  // das Bild links neben den Angaben, schmal darüber (Container-Abfrage).
  import { Panel, AspectRatio, Avatar, Button, ToggleButton, Stat, Grid, Icon, Chip } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { personById } from '@designkatalog/demo-content';
  import { ME, net, profileOf, isFollowing, toggleFollow } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ id: string, picture?: any, onedit?: () => void, onmessage?: () => void }} */
  let { id, picture = null, onedit, onmessage } = $props();

  const who = $derived(personById(id));
  const profile = $derived(profileOf(id));
  const own = $derived(id === ME);
  const following = $derived(isFollowing(id));
</script>

<!-- eigene Wurzel: die Fläche trägt h-full und füllte sonst das ganze Rollfeld der Hülle -->
<div data-el="kiste/social-profile-header" class="min-w-0">
<Panel as="section">
  <div class="@container grid min-w-0 gap-4">
    <div class={['grid min-w-0 gap-4', picture && '@[36rem]:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] @[36rem]:items-start']}>
      {#if picture}
        <AspectRatio ratio="square" class="max-w-[20rem]">
          {#snippet cover()}<Bild bild={picture} alt="Titelbild von {who.name}" eager />{/snippet}
        </AspectRatio>
      {/if}
      <div class="grid min-w-0 content-start gap-3">
        <div class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
          <Avatar name={who.name} size="lg" tone={own ? 'tinte' : 'messing'} status="verbunden" />
          <div class="grid min-w-0">
            <h2 class="ki-titelschrift ki-umbruch text-ki-titel-2">{who.name}</h2>
            <span class="font-ki-code text-ki-klein text-ki-tinte-leise">@{who.handle}</span>
          </div>
        </div>
        {#if profile.bio}<p class="ki-umbruch text-ki-gross text-ki-tinte-weich">{profile.bio}</p>{/if}
        <p class="flex flex-wrap gap-2">
          <Chip label={who.role} icon="briefcase" tone="messing" />
          <Chip label={who.city} icon="location-dot" />
          {#if profile.since}<Chip label="Dabei seit {profile.since}" icon="calendar-days" />{/if}
        </p>
        <div class="flex flex-wrap items-center gap-2">
          {#if own}
            <Button icon="pen" onclick={onedit}>Profil bearbeiten</Button>
            <Button icon="bookmark" href={href('gemerkt')} count={net.saved.length}>Gemerkt</Button>
          {:else}
            <ToggleButton pressed={following} icon={following ? 'user-check' : 'user-plus'} onchange={() => toggleFollow(id)}>{following ? 'Folge ich' : 'Folgen'}</ToggleButton>
            <Button icon="envelope" onclick={onmessage}>Nachricht</Button>
          {/if}
        </div>
      </div>
    </div>
    <Grid cols={{ base: 1, '@xs': 3 }} gap={2}>
      <Stat value={profile.posts} label="Beiträge" icon="pen-to-square" />
      <Stat value={profile.followers} label="Folgende" icon="users" />
      <Stat value={profile.following} label="Folgt" icon="user-plus" />
    </Grid>
    {#if !own}
      <p class="flex items-center gap-2 text-ki-klein text-ki-tinte-leise"><Icon name="circle-info" />Folgen zeigt die Beiträge im Verlauf unter "Folge ich".</p>
    {/if}
  </div>
</Panel>
</div>
