<script>
  // Kopf einer Meldung: Brotkrumen, Ressort und Zeit, Titel, Anriss als Lead, Autorin mit Lesedauer,
  // Merken (Umschalter) und Link kopieren (Meldung), darunter das Titelbild mit Bildunterschrift.
  import { Breadcrumb, Avatar, ToggleButton, Button } from '@designkatalog/mirage';
  import SectionLabel from './SectionLabel.svelte';
  import StoryCover from './StoryCover.svelte';
  import { href } from '../lib/router.svelte.js';
  import { toasts } from '../lib/notify.js';
  import { saved } from '../lib/saved.svelte.js';
  import { person } from '../stories.js';

  /** @type {{ story: any }} */
  let { story } = $props();

  const author = $derived(person(story.author));
  const isSaved = $derived(!!saved.ids[story.id]);

  function toggleSaved(on) {
    saved.ids[story.id] = on;
    toasts.push({ tone: on ? 'success' : 'info', title: on ? 'Gemerkt' : 'Nicht mehr gemerkt', text: on ? 'Die Meldung steht für diese Sitzung auf deiner Merkliste.' : 'Die Meldung wurde von der Merkliste genommen.', duration: 3500 });
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      toasts.push({ tone: 'success', title: 'Link kopiert', text: 'Die Adresse dieser Meldung liegt in der Zwischenablage.' });
    } catch {
      toasts.push({ tone: 'warning', title: 'Nicht kopiert', text: 'Der Browser hat den Zugriff auf die Zwischenablage abgelehnt.' });
    }
  }
</script>

<header data-el="mirage/news-article-header">
  <Breadcrumb
    items={[{ label: 'Titelseite', href: href() }, { label: story.section, href: href({ seite: 'ressort', id: story.section }) }, { label: story.title }]}
    class="[&_li:last-child]:hidden sm:[&_li:last-child]:flex"
  />
  <SectionLabel {story} class="mt-6" />
  <h1 id="artikel-titel" class="mt-3 text-3xl leading-tight font-extrabold text-pretty text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">{story.title}</h1>
  <p class="mt-4 text-lg leading-relaxed text-pretty text-gray-600 sm:text-xl dark:text-zinc-400">{story.teaser}</p>
  <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200/80 py-4 dark:border-white/10">
    {#if author}
      <div class="flex items-center gap-3 text-sm">
        <Avatar name={author.name} tone={author.tone} />
        <div>
          <div class="font-medium text-gray-900 dark:text-white">{author.name}</div>
          <div class="text-xs text-gray-500 dark:text-gray-400">{author.role} · {story.minutes} Min. Lesezeit</div>
        </div>
      </div>
    {/if}
    <div class="flex flex-wrap items-center gap-2">
      <ToggleButton icon="bookmark" bind:pressed={() => isSaved, toggleSaved} class="min-h-11 lg:min-h-0">{isSaved ? 'Gemerkt' : 'Merken'}</ToggleButton>
      <Button variant="soft" size="sm" icon="link" onclick={share} class="min-h-11 lg:min-h-0">Link kopieren</Button>
    </div>
  </div>
  <figure class="mt-6">
    <StoryCover {story} eager class="h-56 rounded-2xl sm:h-80 lg:h-[26rem]" />
    <figcaption class="mt-2 text-xs text-gray-500 dark:text-gray-400">Symbolbild · {story.section}</figcaption>
  </figure>
</header>
