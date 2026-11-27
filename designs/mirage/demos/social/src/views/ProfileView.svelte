<script>
  // Profil (?seite=profil&id=p3): Kopf, Reiter Beiträge, Medien, Gefällt mir mit Leerzuständen; beim eigenen Profil
  // ein Dialog zum Bearbeiten der Beschreibung.
  import { Button, Dialog, EmptyState, Field, Tabs, Textarea } from '@designkatalog/mirage';
  import ProfileHeader from '../parts/ProfileHeader.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import MediaGrid from '../parts/MediaGrid.svelte';
  import { social } from '../lib/social.svelte.js';
  import { route, href } from '../lib/router.svelte.js';
  import { limits } from '../data.js';

  const id = $derived(route.id ?? social.meId);
  const profile = $derived(social.profile(id));
  const isMe = $derived(id === social.meId);
  const first = $derived(profile?.person.name.split(' ')[0] ?? '');

  const posts = $derived(social.postsBy(id));
  const mediaPosts = $derived(posts.filter((p) => p.media));
  const liked = $derived(social.likedBy(id));

  const tabs = [
    { value: 'posts', label: 'Beiträge', icon: 'feather' },
    { value: 'media', label: 'Medien', icon: 'image' },
    { value: 'likes', label: 'Gefällt mir', icon: 'heart' },
  ];
  let tab = $state('posts');

  let editOpen = $state(false);
  let bioDraft = $state('');

  function edit() {
    bioDraft = social.bio;
    editOpen = true;
  }

  function save() {
    social.saveBio(bioDraft);
    editOpen = false;
  }
</script>

{#if profile}
  <div class="space-y-6">
    <ProfileHeader {profile} onedit={edit} />

    <Tabs {tabs} bind:value={tab} label="Inhalte von {profile.person.name}">
      {#snippet panel(current)}
        {#if current.value === 'posts'}
          {#if posts.length}
            <ul class="space-y-4">
              {#each posts as post (post.id)}
                <li><PostCard {post} /></li>
              {/each}
            </ul>
          {:else}
            <EmptyState icon="feather" title={isMe ? 'Noch keine Beiträge' : `${first} hat noch nichts geschrieben`}>
              {isMe ? 'Dein erster Beitrag erscheint hier und oben im Verlauf.' : 'Sobald ein Beitrag erscheint, steht er hier.'}
            </EmptyState>
          {/if}
        {:else if current.value === 'media'}
          {#if mediaPosts.length}
            <MediaGrid posts={mediaPosts} />
          {:else}
            <EmptyState icon="image" title="Keine Medien">
              {isMe ? 'Bilder und Tonstücke aus deinen Beiträgen sammeln sich hier.' : `${first} hat noch keine Bilder oder Tonstücke geteilt.`}
            </EmptyState>
          {/if}
        {:else if liked.length}
          <ul class="space-y-4">
            {#each liked as post (post.id)}
              <li><PostCard {post} /></li>
            {/each}
          </ul>
        {:else}
          <EmptyState icon="heart" title="Noch nichts mit Gefällt mir">
            {isMe ? 'Beiträge, die dir gefallen, findest du hier wieder.' : `${first} hat noch keinen Beitrag markiert.`}
            {#snippet actions()}
              {#if isMe}<Button variant="primary" shape="pill" href={href('start')}>Zum Verlauf</Button>{/if}
            {/snippet}
          </EmptyState>
        {/if}
      {/snippet}
    </Tabs>
  </div>

  {#if isMe}
    <Dialog bind:open={editOpen} title="Profil bearbeiten" description="Die Beschreibung steht unter deinem Namen." glow="violet" align="start">
      <Field label="Beschreibung">
        {#snippet children(field)}
          <Textarea id={field.id} bind:value={bioDraft} rows={3} maxlength={limits.bio} counter resize={false} />
        {/snippet}
      </Field>
      {#snippet actions()}
        <Button variant="secondary" onclick={() => (editOpen = false)}>Abbrechen</Button>
        <Button variant="primary" icon="check" onclick={save}>Speichern</Button>
      {/snippet}
    </Dialog>
  {/if}
{:else}
  <EmptyState icon="user-slash" title="Profil nicht gefunden">
    Dieses Konto gibt es nicht oder nicht mehr.
    {#snippet actions()}
      <Button variant="primary" shape="pill" href={href('start')}>Zum Start</Button>
    {/snippet}
  </EmptyState>
{/if}
