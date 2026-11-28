<script>
  // dateiregie/social-account - Eigenes Konto in der Seitenleiste als Tafel: Titelbild, Avatar, Name und Kennung,
  // darunter die Zahl der Folgenden und ein Knopf zum Profil. Im Band der Seitenleiste ohne Titelbild.
  import { AspectRatio, Avatar, Button, Counter, PANEL } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { initials, titelbild } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { ME, me, profileOf } from '../lib/social.svelte.js';

  /** @type {{ withCover?: boolean }} */
  let { withCover = true } = $props();

  const profile = $derived(profileOf(ME));
</script>

<div data-el="dateiregie/social-account" class={[PANEL.normal, 'grid gap-2 p-3']}>
  {#if withCover}
    <AspectRatio ratio="wide" label="Titelbild">
      {#snippet cover()}<Bild bild={titelbild('dateiregie', 'social')} eager />{/snippet}
    </AspectRatio>
  {/if}
  <div class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
    <Avatar initials={initials(me.name)} label={me.name} status="gut" />
    <div class="grid min-w-0">
      <b class="font-semibold text-dr-text dr-umbruch">{me.name}</b>
      <span class="dr-code text-dr-text-3 dr-umbruch">@{me.handle}</span>
    </div>
  </div>
  <p class="text-dr-marke text-dr-text-2"><Counter value={profile.followers} tone="stark" /> Folgende · <Counter value={profile.following} tone="stark" /> folgt</p>
  <Button block href={href('profil', ME)} icon="user">Mein Profil</Button>
</div>
