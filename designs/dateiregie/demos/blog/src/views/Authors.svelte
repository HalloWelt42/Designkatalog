<script>
  // Verfasser: ohne Kennung alle Verfasser als gleich hohe Tafeln, mit Kennung das Profil mit Kennzahlen und
  // den Beiträgen als Karten.
  import { TitleRow, Grid, Panel, MediaObject, Avatar, Button, ActionBar, Section, IconLink } from '@designkatalog/dateiregie';
  import { authors, authorById, postsBy } from '../posts.js';
  import { commentsOf } from '../lib/state.svelte.js';
  import { route, href } from '../lib/router.svelte.js';
  import PostCards from '../parts/PostCards.svelte';
  import { barLayout } from '../lib/screen.svelte.js';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();
  const phone = $derived(layout === 'phone');
  const author = $derived(route.id ? authorById(route.id) : null);
  const list = $derived(author ? postsBy(author.id) : []);
</script>

{#if author}
  <div class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <IconLink href={href({ seite: 'verfasser' })} iconStart="arrow-left">Alle Verfasser</IconLink>
    <div data-el="dateiregie/blog-author-head">
      <Panel title="Verfasser" icon="user-pen">
        <MediaObject title={author.name} text="{author.role} · {author.city} · @{author.handle}" align="start">
          {#snippet media()}<Avatar initials={author.initials} label={author.name} size="lg" />{/snippet}
          <p class="dr-klein mt-1">{author.bio}</p>
        </MediaObject>
      </Panel>
    </div>
    <ActionBar
      layout={barLayout()}
      stats={[
        { label: 'Beiträge', value: list.length, tone: 'akzent' },
        { label: 'Lesezeit', value: `${list.reduce((s, p) => s + p.minutes, 0)} min` },
        { label: 'Kommentare', value: list.reduce((s, p) => s + commentsOf(p.id).length, 0) },
        { label: 'Neuester', value: list[0]?.date.split('-').reverse().join('.') },
      ]}
    >
      {#snippet actions()}
        <Button variant="primary" size={phone ? 'lg' : 'md'} iconRight="arrow-right" href={href({ seite: 'artikel', id: list[0]?.id })}>Neuesten lesen</Button>
      {/snippet}
    </ActionBar>
    <Section title="Beiträge von {author.name}" icon="book-open">
      <PostCards items={list} {phone} />
    </Section>
  </div>
{:else}
  <div class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <TitleRow title="Verfasser" text="{authors.length} Menschen schreiben im Notizbuch." />
    <div data-el="dateiregie/blog-author-list">
      <Grid min={16} gap={3}>
        {#each authors as a (a.id)}
          <Panel>
            <MediaObject title={a.name} text="{a.role}, {a.city}" align="start">
              {#snippet media()}<Avatar initials={a.initials} label={a.name} size="lg" />{/snippet}
            </MediaObject>
            <p class="dr-klein">{a.bio}</p>
            {#snippet footer()}
              <Button size={phone ? 'lg' : 'md'} iconRight="arrow-right" href={href({ seite: 'verfasser', id: a.id })}>
                {postsBy(a.id).length} Beiträge
              </Button>
            {/snippet}
          </Panel>
        {/each}
      </Grid>
    </div>
  </div>
{/if}
