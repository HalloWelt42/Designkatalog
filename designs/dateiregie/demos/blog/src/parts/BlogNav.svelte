<script>
  // dateiregie/blog-nav - Inhalt der Seitenleiste: Bereiche des Notizbuchs und Schlagworte als Einträge mit Anzahl;
  // im Artikel die Lesefolge als Schrittfolge und das Inhaltsverzeichnis. band: Telefon-Tafel und Band oben (Tablet)
  // nehmen dieselben Abschnitte; size lg für Tippflächen 44 px.
  import { SidebarSection, NavItem, Stepper, Toc } from '@designkatalog/dateiregie';
  import { posts, tags, postsWithTag, styleOf, authors, postsBy, anchorOf } from '../posts.js';
  import { saved, commentsOf } from '../lib/state.svelte.js';
  import { route, href, scrollToId } from '../lib/router.svelte.js';

  /**
   * @type {{ post?: import('../posts.js').Post | null, size?: 'md' | 'lg', onnavigate?: () => void, sections?: ('bereiche' | 'schlagworte' | 'verfasser')[] }}
   */
  let { post = null, size = 'md', onnavigate, sections = ['bereiche', 'schlagworte', 'verfasser'] } = $props();

  const page = $derived(route.page);
  const tag = $derived(route.query.tag ?? '');

  const steps = $derived(
    post
      ? [
          { id: 'artikel-text', label: 'Lesen', state: `${post.minutes} min Lesezeit`, light: /** @type {const} */ ('gut') },
          {
            id: 'kommentare',
            label: 'Kommentieren',
            state: commentsOf(post.id).some((c) => c.own) ? 'Dein Kommentar steht' : `${commentsOf(post.id).length} Kommentare`,
            light: /** @type {const} */ (commentsOf(post.id).some((c) => c.own) ? 'gut' : 'aus'),
          },
          { id: 'weiterlesen', label: 'Weiterlesen', state: '3 passende Beiträge', light: /** @type {const} */ ('aus') },
        ]
      : [],
  );
  let step = $state('artikel-text');

  const toc = $derived(
    post ? post.body.filter((b) => b.type === 'h2').map((b) => ({ id: anchorOf(b.text ?? ''), label: b.text ?? '', href: `#${anchorOf(b.text ?? '')}` })) : [],
  );
  let tocCurrent = $state('');

  // Symbol des Eintrags in der Kategoriefarbe des Schlagworts (lokale Marke --dr-f über data-art)
  const TAG_ICON = '[&>i:first-child]:text-(--dr-f)';
</script>

<div data-el="dateiregie/blog-nav" class="contents">
  {#if post}
    <SidebarSection label="Lesefolge">
      <Stepper
        {steps}
        bind:current={step}
        label="Lesefolge"
        onselect={(id) => {
          scrollToId(id);
          onnavigate?.();
        }}
      />
    </SidebarSection>
    {#if toc.length}
      <Toc items={toc} bind:current={tocCurrent} title="Inhalt" label="Inhalt des Beitrags" onselect={() => onnavigate?.()} />
    {/if}
  {:else}
    {#if sections.includes('bereiche')}
      <SidebarSection label="Notizbuch">
        <nav aria-label="Bereiche" class="grid gap-0.5">
          <NavItem {size} label="Alle Beiträge" icon="book-open" count={posts.length} href={href()} current={page === 'start' && !tag} onclick={onnavigate} />
          <NavItem {size} label="Gemerkt" icon="bookmark" iconVariant="regular" count={saved.ids.length} href={href({ seite: 'gemerkt' })} current={page === 'gemerkt'} onclick={onnavigate} />
          <NavItem {size} label="Schlagworte" icon="hashtag" count={tags.length} href={href({ seite: 'schlagworte' })} current={page === 'schlagworte'} onclick={onnavigate} />
          <NavItem {size} label="Verfasser" icon="users" count={authors.length} href={href({ seite: 'verfasser' })} current={page === 'verfasser'} onclick={onnavigate} />
        </nav>
      </SidebarSection>
    {/if}
    {#if sections.includes('schlagworte')}
      <SidebarSection label="Schlagworte">
        <nav aria-label="Schlagworte" class="grid gap-0.5">
          {#each tags as t (t)}
            {@const style = styleOf(t)}
            <NavItem
              {size}
              label={t}
              icon={style.icon}
              data-art={style.art}
              class={TAG_ICON}
              count={postsWithTag(t).length}
              href={href({ tag: t })}
              current={page === 'start' && tag === t}
              onclick={onnavigate}
            />
          {/each}
        </nav>
      </SidebarSection>
    {/if}
    {#if sections.includes('verfasser')}
      <SidebarSection label="Verfasser">
        <nav aria-label="Verfasser" class="grid gap-0.5">
          {#each authors as a (a.id)}
            <NavItem {size} label={a.name} icon="user-pen" count={postsBy(a.id).length} href={href({ seite: 'verfasser', id: a.id })} current={page === 'verfasser' && route.id === a.id} onclick={onnavigate} />
          {/each}
        </nav>
      </SidebarSection>
    {/if}
  {/if}
</div>
