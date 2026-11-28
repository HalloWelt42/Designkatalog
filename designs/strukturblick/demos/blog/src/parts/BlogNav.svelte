<script>
  // Navigation des Notizbuchs: Beiträge, Schlagworte und Verfasser als Einträge der Leiste. Steht am Rechner in der
  // Seitenleiste und am Tablet in der Schublade; ein Tippen wechselt die Ansicht und meldet das über onnavigate.
  import { SidebarSection, SidebarItem, IconButton } from '@designkatalog/strukturblick';
  import { route, href } from '../lib/router.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { posts, tags, authors, tagIcon, postsWithTag, postsBy } from '../posts.js';

  /** @type {{ onnavigate?: () => void }} */
  let { onnavigate } = $props();

  const tag = $derived(route.query.tag ?? '');
  const isList = $derived(route.page === 'start' && !tag);
</script>

<div data-el="strukturblick/blog-nav" class="contents">
  <SidebarSection title="Beiträge">
    <SidebarItem label="Alle Beiträge" icon="book-open" href={href()} active={isList} count={posts.length} onclick={onnavigate} />
    <SidebarItem label="Gemerkt" icon="bookmark" href={href({ seite: 'gemerkt' })} active={route.page === 'gemerkt'} count={saved.ids.length} onclick={onnavigate} />
  </SidebarSection>
  <SidebarSection title="Schlagworte">
    {#snippet action()}
      <IconButton icon="list" label="Alle Schlagworte" variant="quiet" size="xs" href={href({ seite: 'schlagworte' })} onclick={onnavigate} />
    {/snippet}
    {#each tags as name (name)}
      <SidebarItem label={name} icon={tagIcon(name)} href={href({ tag: name })} active={route.page === 'start' && tag === name} count={postsWithTag(name).length} onclick={onnavigate} />
    {/each}
  </SidebarSection>
  <SidebarSection title="Verfasser">
    {#snippet action()}
      <IconButton icon="users" label="Alle Verfasser" variant="quiet" size="xs" href={href({ seite: 'verfasser' })} onclick={onnavigate} />
    {/snippet}
    {#each authors as person (person.id)}
      <SidebarItem
        label={person.name}
        icon="user-pen"
        href={href({ seite: 'verfasser', id: person.id })}
        active={route.page === 'verfasser' && route.id === person.id}
        count={postsBy(person.id).length}
        onclick={onnavigate}
      />
    {/each}
  </SidebarSection>
</div>
