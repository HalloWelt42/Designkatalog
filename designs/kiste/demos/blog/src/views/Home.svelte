<script>
  // Startansicht: Aufmacher, Kennzahlen, Schlagwortwahl und alle Beiträge als Karten (Rechner, Tablet) beziehungsweise
  // als Zeilen (Telefon). Filter (Schlagwort, Reihenfolge) stehen in der Adresse.
  import { Grid, Section, Stat, Segmented, Heading, Lead } from '@designkatalog/kiste';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { comments } from '../lib/state.svelte.js';
  import { posts, tags, postsWithTag, filterPosts, ORDERS, totalMinutes, blogTitle, tagline } from '../posts.js';
  import Featured from '../parts/Featured.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import PostList from '../parts/PostList.svelte';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();

  const tag = $derived(tags.includes(route.query.tag) ? route.query.tag : '');
  const sort = $derived(ORDERS.some((o) => o.value === route.query.sort) ? route.query.sort : 'neu');
  const list = $derived(filterPosts({ tag, sort }));
  const lead = $derived(tag ? list[0] : posts[0]);
  const rest = $derived(list.filter((p) => p.id !== lead?.id));

  const tagOptions = $derived([
    { value: '', label: 'Alle', count: posts.length },
    ...tags.map((t) => ({ value: t, label: t, count: postsWithTag(t).length })),
  ]);

  /** @param {Record<string, string>} change */
  function setFilter(change) {
    navigate(href({ tag, sort: sort === 'neu' ? '' : sort, ...change }), { replace: true, keepScroll: true });
  }
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>{tag || blogTitle}</Heading>
    <Lead>{tag ? `${list.length} Beiträge zu diesem Schlagwort` : tagline}</Lead>
  </div>
{/if}

{#if lead}<Featured post={lead} {phone} />{/if}

<Grid pattern={phone ? 'handy-kacheln' : undefined} cols={{ base: 2, '@2xl': 4 }}>
  <Stat value={posts.length} label="Beiträge" icon="book-open" href={href()} />
  <Stat value={totalMinutes} label="Minuten" icon="clock" />
  {#if !phone}<Stat value={comments.list.length} label="Kommentare" icon="comments" />{/if}
  <Stat value={saved.ids.length} label="Gemerkt" icon="bookmark" tone={saved.ids.length ? 'warn' : 'normal'} href={href({ seite: 'gemerkt' })} />
</Grid>

<Section title={tag ? `Zu ${tag}` : 'Alle Beiträge'} count="{list.length} {list.length === 1 ? 'Beitrag' : 'Beiträge'}">
  {#snippet actions()}
    {#if !phone}<Segmented options={ORDERS} value={sort} label="Reihenfolge" onchange={(v) => setFilter({ sort: v === 'neu' ? '' : v })} />{/if}
  {/snippet}
  <Segmented look="pills" options={tagOptions} value={tag} label="Schlagwort" onchange={(v) => setFilter({ tag: v })} />
  {#if phone}
    <PostList items={rest} variant="zeilen" label="Weitere Beiträge" />
  {:else}
    <Grid pattern="karten">
      {#each rest as post (post.id)}<PostCard {post} />{/each}
    </Grid>
  {/if}
</Section>
