<script>
  // Meldung: Pfad, Ressort und Zeit, Titel, Anriss, Verfasser, Bild (wo vorgesehen), Text, Merken und Teilen,
  // danach weitere Meldungen aus dem Ressort.
  import { Breadcrumb, Heading, Lead, Figure, ToggleButton, Button, Avatar, Divider } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { saved, toggleSaved, notify } from '../lib/state.svelte.js';
  import { paperTitle, imageOf, bodyOf, authorOf, relatedTo } from '../stories.js';
  import StoryMeta from '../parts/StoryMeta.svelte';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import StoryList from '../parts/StoryList.svelte';

  /** @type {{ story: import('../stories.js').Story }} */
  let { story } = $props();
  const phone = $derived(mode() === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const image = $derived(imageOf(story));
  const person = $derived(authorOf(story));
  const isSaved = $derived(saved.ids.includes(story.id));

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(href({ seite: 'artikel', id: story.id }), location.href).href);
      notify('Verweis kopiert.');
    } catch {
      notify('Kopieren war nicht möglich. Der Verweis steht in der Adresszeile.', 'error');
    }
  }
</script>

<article class="flex min-w-0 flex-col gap-5">
  {#if !phone}
    <Breadcrumb items={[{ label: paperTitle, href: href() }, { label: story.section, href: href({ seite: 'ressort', id: story.section }) }, { label: story.title }]} />
  {/if}
  <header data-el="strukturblick/news-article-head" class="flex min-w-0 flex-col gap-3">
    <StoryMeta {story} />
    <Heading level={1} variant="page">{story.title}</Heading>
    <Lead size="article">{story.teaser}</Lead>
    <span class="flex items-center gap-2 text-sb-klein text-sb-text-2">
      <Avatar label={person.name} size="sm" />
      <span class="font-semibold text-sb-text-1">{person.name}</span>
      <span>{person.role}</span>
    </span>
  </header>
  {#if image}
    <Figure ratio="wide" caption="Bild zur Meldung: {story.title}">
      {#snippet cover()}<Bild bild={image} eager />{/snippet}
    </Figure>
  {/if}
  <ArticleBody blocks={bodyOf(story)} />
  <div class="flex flex-wrap items-center gap-2">
    <ToggleButton pressed={isSaved} icon="bookmark" {size} onchange={() => notify(toggleSaved(story.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.', 'info')}>
      {isSaved ? 'Gemerkt' : 'Merken'}
    </ToggleButton>
    <Button icon="link" {size} onclick={copyLink}>Verweis kopieren</Button>
  </div>
  <Divider />
  <section aria-labelledby="weiter-titel" class="flex min-w-0 flex-col gap-3">
    <h2 id="weiter-titel" class="m-0 text-sb-titel font-semibold">Mehr aus {story.section}</h2>
    <StoryList stories={relatedTo(story)} label="Mehr aus {story.section}" columns />
  </section>
</article>
