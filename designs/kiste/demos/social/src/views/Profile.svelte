<script>
  // Profil (?seite=profil&id=p1): Profilkopf, darunter die Beiträge der Person und ihre Bilder. Eigenes Profil mit
  // "Profil bearbeiten" (Fenster, am Telefon Blatt); fremdes mit Folgen und Nachricht.
  import { Section, Stack, ImageGrid, EmptyState, Dialog, Field, Textarea, Button, ButtonGroup } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild, bildFuer } from '@designkatalog/demo-content';
  import { href, navigate } from '../lib/router.svelte.js';
  import { ME, net, postsBy, threadWith, updateBio } from '../lib/social.svelte.js';
  import { mediaByPost } from '../data.js';
  import ProfileHeader from '../parts/ProfileHeader.svelte';
  import PostCard from '../parts/PostCard.svelte';

  /** @type {{ id: string, onopenmedia: (items: { id: string, caption: string }[], index: number) => void }} */
  let { id, onopenmedia } = $props();

  const posts = $derived(postsBy(id));
  const media = $derived(posts.flatMap((p) => mediaByPost[p.id] ?? []));
  const picture = $derived(id === ME ? titelbild('kiste', 'social') : media[0] ? bildFuer(media[0].id) : null);

  let editing = $state(false);
  let bio = $state('');
  function edit() {
    bio = net.bio;
    editing = true;
  }
  function save() {
    updateBio(bio);
    editing = false;
  }
</script>

<ProfileHeader {id} {picture} onedit={edit} onmessage={() => navigate(href('nachrichten', threadWith(id)))} />

<Section title="Beiträge" count="{posts.length} {posts.length === 1 ? 'Beitrag' : 'Beiträge'}">
  <Stack gap={4}>
    {#each posts as post (post.id)}
      <PostCard {post} {onopenmedia} />
    {:else}
      <EmptyState icon="pen-to-square" title="Noch keine Beiträge" text="Hier erscheint, was diese Person teilt." level={3} />
    {/each}
  </Stack>
</Section>

{#if media.length}
  <Section title="Bilder" count="{media.length} {media.length === 1 ? 'Bild' : 'Bilder'}">
    <ImageGrid items={media.map((m) => ({ id: m.id, alt: m.caption }))} ratio="square" label="Bilder aus Beiträgen" onopen={(item) => onopenmedia(media, media.findIndex((m) => m.id === item.id))}>
      {#snippet image(item)}<Bild bild={bildFuer(item.id)} alt={item.alt} eager />{/snippet}
    </ImageGrid>
  </Section>
{/if}

<Dialog bind:open={editing} title="Profil bearbeiten" size="mittel" initial="textarea">
  <Field label="Beschreibung" hint="{bio.trim().length} von 160 Zeichen" error={bio.trim().length > 160 ? 'Höchstens 160 Zeichen' : undefined}>
    <Textarea bind:value={bio} rows={4} />
  </Field>
  {#snippet footer({ form })}
    <ButtonGroup layout={form === 'blatt' ? 'split' : 'row'} align="end" class="w-full">
      <Button variant="quiet" onclick={() => (editing = false)}>Abbrechen</Button>
      <Button variant="primary" icon="check" disabled={bio.trim().length > 160} reason="Höchstens 160 Zeichen" onclick={save}>Speichern</Button>
    </ButtonGroup>
  {/snippet}
</Dialog>
