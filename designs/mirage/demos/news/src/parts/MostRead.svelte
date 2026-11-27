<script>
  // Meistgelesen: nummerierte Liste mit großen Ziffern, Titel als Link, Ressort und Zeit darunter.
  import SectionLabel from './SectionLabel.svelte';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ stories: any[] }} */
  let { stories } = $props();
</script>

<section data-el="mirage/news-most-read" class="rounded-2xl bg-gray-100 p-5 dark:bg-mirage" aria-labelledby="meistgelesen-titel">
  <h2 id="meistgelesen-titel" class="text-lg font-semibold text-gray-900 dark:text-white">Meistgelesen</h2>
  <ol class="mt-4 flex flex-col gap-1">
    {#each stories as story, i (story.id)}
      <li>
        <a
          href={href({ seite: 'artikel', id: story.id })}
          class="group -mx-2 flex items-start gap-4 rounded-xl p-2 transition duration-200 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:hover:bg-haiti"
        >
          <span class="w-7 shrink-0 bg-gradient-to-b from-violet-400 to-cyan-400 bg-clip-text text-3xl leading-none font-bold text-transparent tabular-nums" aria-hidden="true">{i + 1}</span>
          <span class="min-w-0">
            <span class="block text-sm leading-snug font-medium text-pretty text-gray-900 dark:text-white">{story.title}</span>
            <SectionLabel {story} class="mt-1.5" />
          </span>
        </a>
      </li>
    {/each}
  </ol>
</section>
