<script>
  // kiste/blog-featured - Aufmacher: der neueste Beitrag als Fläche mit großem Titelbild (eingepasst), Überzeile mit
  // Datum und Lesezeit, Titel in der Titelschrift, Anriss, Schlagworte, Lesen und Merken. Ab 40rem Breite der Fläche
  // steht das Bild neben dem Text, schmaler darüber.
  import { Panel, AspectRatio, Heading, Eyebrow, Button, ToggleButton, BLOCK } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { saved, toggleSaved } from '../lib/state.svelte.js';
  import { notify } from '../lib/toasts.svelte.js';
  import { imageOf, formatDate, authorById } from '../posts.js';
  import TagChips from './TagChips.svelte';

  /** @type {{ post: any, phone?: boolean }} */
  let { post, phone = false } = $props();

  const author = $derived(authorById(post.author));
  const on = $derived(saved.ids.includes(post.id));

  function save() {
    const now = toggleSaved(post.id);
    notify(now ? `"${post.title}" gemerkt` : `"${post.title}" nicht mehr gemerkt`, { icon: 'bookmark', undo: () => toggleSaved(post.id) });
  }
</script>

<div data-el="kiste/blog-featured" class="@container min-w-0">
  <Panel as="article" class="@min-[40rem]:grid @min-[40rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] @min-[40rem]:items-center @min-[40rem]:gap-6">
    <AspectRatio ratio="photo">
      {#snippet cover()}<Bild bild={imageOf(post.id)} eager alt="" />{/snippet}
    </AspectRatio>
    <div class="grid min-w-0 content-center gap-3">
      <Eyebrow tone="messing" number="Neu"><time datetime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min Lesezeit</Eyebrow>
      <Heading level={2} look={1}>{post.title}</Heading>
      <p class="m-0 text-ki-gross text-ki-tinte-weich">{post.teaser}</p>
      <p class="m-0 text-ki-klein text-ki-tinte-leise">von <b class="font-semibold text-ki-tinte-weich">{author?.name}</b></p>
      <TagChips tags={post.tags} />
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <Button variant="primary" icon="book-open" size={phone ? 'lg' : 'md'} block={phone} href={href({ seite: 'beitrag', id: post.id })}>Lesen</Button>
        <ToggleButton pressed={on} onchange={save} icon="bookmark" class={phone && BLOCK}>{on ? 'Gemerkt' : 'Merken'}</ToggleButton>
      </div>
    </div>
  </Panel>
</div>
