<script>
  // Profil (?seite=profil&id=p1): Profilkopf, Reiter Beiträge und Bilder als Segment, daneben (breit) oder darunter
  // (schmal) Angaben zum Konto und Vorschläge. Eigenes Profil: Beschreibung im Fenster bearbeiten.
  import { Segmented, Panel, DescriptionList, EmptyState, Dialog, Drawer, Textarea, Button, Field } from '@designkatalog/dateiregie';
  import { personById } from '@designkatalog/demo-content';
  import ProfileHeader from '../parts/ProfileHeader.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import MediaGrid from '../parts/MediaGrid.svelte';
  import Suggestions from '../parts/Suggestions.svelte';
  import { ME, net, postsBy, profileOf, updateBio } from '../lib/social.svelte.js';
  import { mediaByPost } from '../data.js';

  /** @type {{ id: string, phone?: boolean, onopenmedia?: (images: string[], index: number) => void }} */
  let { id, phone = false, onopenmedia } = $props();

  const person = $derived(personById(id));
  const posts = $derived(postsBy(id));
  const images = $derived(posts.flatMap((p) => mediaByPost[p.id] ?? []));
  const profile = $derived(profileOf(id));
  let tab = $state('beitraege');

  const tabs = $derived([
    { value: 'beitraege', label: 'Beiträge', icon: 'comments', count: posts.length },
    { value: 'bilder', label: 'Bilder', icon: 'image', count: images.length },
  ]);

  const facts = $derived([
    { term: 'Kennung', value: `@${person.handle}`, kind: /** @type {const} */ ('code') },
    { term: 'Rolle', value: person.role },
    { term: 'Ort', value: person.city },
    { term: 'Dabei seit', value: profile.since || 'unbekannt' },
  ]);

  // Beschreibung bearbeiten
  let editOpen = $state(false);
  let bio = $state('');
  function edit() {
    bio = net.bios[ME] ?? '';
    editOpen = true;
  }
  // Fenster über die Adresse (&fenster=bearbeiten), nur im eigenen Profil
  if (id === ME && new URLSearchParams(location.search).get('fenster') === 'bearbeiten') edit();
  function save() {
    updateBio(bio);
    editOpen = false;
  }
</script>

<div class="@container min-w-0">
  <div class="grid gap-3 @min-[46rem]:grid-cols-[minmax(0,1fr)_17rem] @min-[62rem]:grid-cols-[minmax(0,1fr)_20rem]">
    <div class="grid min-w-0 content-start gap-3">
      <ProfileHeader {id} {phone} onedit={edit} />
      <Segmented role="tablist" options={tabs} bind:value={tab} label="Inhalte des Profils" full={phone} class="justify-self-start" />
      <div role="tabpanel" aria-label={tabs.find((t) => t.value === tab)?.label} class="grid min-w-0 gap-3">
        {#if tab === 'beitraege'}
          {#each posts as post (post.id)}
            <PostCard {post} {phone} {onopenmedia} />
          {:else}
            <Panel><EmptyState icon="comments" tone="leise" title="Noch keine Beiträge" headingLevel={2}>{person.name} hat hier noch nichts geschrieben.</EmptyState></Panel>
          {/each}
        {:else}
          <Panel title="Bilder aus Beiträgen" icon="image"><MediaGrid {images} {phone} onopen={onopenmedia} /></Panel>
        {/if}
      </div>
    </div>
    <aside class="grid min-w-0 content-start gap-3" aria-label="Angaben und Vorschläge">
      <Panel title="Angaben" icon="circle-info"><DescriptionList items={facts} /></Panel>
      <Suggestions {phone} exclude={id} />
    </aside>
  </div>
</div>

{#snippet editForm()}
  <Panel title="Beschreibung" icon="pen">
    <Field label="Über dich" help="Ein, zwei Sätze. Erscheint oben im Profil.">
      {#snippet children(field)}<Textarea bind:value={bio} rows={3} maxlength={160} {...field} />{/snippet}
    </Field>
  </Panel>
{/snippet}
{#snippet editActions()}
  <Button size={phone ? 'lg' : 'md'} onclick={() => (editOpen = false)}>Abbrechen</Button>
  <Button variant="primary" size={phone ? 'lg' : 'md'} icon="check" onclick={save}>Speichern</Button>
{/snippet}

<!-- Telefon: Tafel von unten (Vorgabe 5.3), sonst Fenster -->
{#if phone}
  <Drawer bind:open={editOpen} title="Profil bearbeiten" side="bottom">
    {@render editForm()}
    <div class="flex flex-wrap justify-end gap-2">{@render editActions()}</div>
  </Drawer>
{:else}
  <Dialog bind:open={editOpen} title="Profil bearbeiten" size="narrow" actions={editActions}>{@render editForm()}</Dialog>
{/if}
