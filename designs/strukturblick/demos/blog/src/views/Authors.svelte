<script>
  // Verfasser: ohne Kennung die Übersicht aller Personen als Karten mit Avatar, Aufgabe, Vorstellung und Zahl der
  // Beiträge; mit Kennung (?seite=verfasser&id=p1) das Profil mit der Liste der eigenen Beiträge.
  import { Heading, Lead, Card, Avatar, Counter, Button, Breadcrumb } from '@designkatalog/strukturblick';
  import { route, href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { authors, postsBy, blogTitle } from '../posts.js';
  import PostList from '../parts/PostList.svelte';

  const person = $derived(route.id ? authors.find((a) => a.id === route.id) : null);
  const minutes = $derived(person ? postsBy(person.id).reduce((s, p) => s + p.minutes, 0) : 0);
</script>

<div class="flex min-w-0 flex-col gap-4">
  {#if person}
    {#if mode() !== 'phone'}
      <Breadcrumb items={[{ label: blogTitle, href: href() }, { label: 'Verfasser', href: href({ seite: 'verfasser' }) }, { label: person.name }]} />
    {/if}
    <header data-el="strukturblick/blog-author-head" class="flex min-w-0 items-start gap-4 bg-sb-panel p-4 sb-erhaben">
      <Avatar label={person.name} size="lg" />
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <Heading level={1} variant="page">{person.name}</Heading>
        <span class="text-sb-klein text-sb-text-3">{person.role} · {person.city} · <span class="font-sb-mono">@{person.handle}</span></span>
        <p class="m-0 mt-1 text-sb-text-2">{person.bio}</p>
        <span class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sb-klein text-sb-text-2">
          <span class="flex items-center gap-1.5 whitespace-nowrap"><Counter value={postsBy(person.id).length} tone="strong" /> Beiträge</span>
          <span class="flex items-center gap-1.5 whitespace-nowrap"><Counter value="{minutes} min" tone="strong" /> Lesezeit</span>
        </span>
      </div>
    </header>
    <PostList posts={postsBy(person.id)} label="Beiträge von {person.name}" />
  {:else}
    <header class="flex flex-col gap-1">
      <Heading level={1} variant="page" icon="users">Verfasser</Heading>
      <Lead>Drei Menschen schreiben hier, jede und jeder mit eigenem Blick.</Lead>
    </header>
    <ul class="m-0 grid list-none gap-3 p-0 @2xl/inhalt:grid-cols-3">
      {#each authors as a (a.id)}
        <li class="min-w-0">
          <Card as="article">
            <div class="flex items-center gap-3">
              <Avatar label={a.name} size="lg" />
              <div class="flex min-w-0 flex-col">
                <span class="text-sb-titel font-semibold">{a.name}</span>
                <span class="text-sb-klein text-sb-text-3">{a.role} · {a.city}</span>
              </div>
            </div>
            <p class="m-0 mt-3 text-sb-text-2">{a.bio}</p>
            {#snippet footer()}
              <Button icon="user-pen" href={href({ seite: 'verfasser', id: a.id })} size={mode() === 'phone' ? 'lg' : 'md'}>
                Profil
                {#snippet after()}<Counter value={postsBy(a.id).length} />{/snippet}
              </Button>
            {/snippet}
          </Card>
        </li>
      {/each}
    </ul>
  {/if}
</div>
