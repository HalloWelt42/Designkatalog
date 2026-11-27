<script>
  // Kopf der Ressortansicht: Brotkrumen, Symbolkachel im Ressortton, Name, kurzer Satz und Zahl der Meldungen,
  // darunter die umbrechende Ressortleiste zum Wechseln.
  import { Breadcrumb, Icon } from '@designkatalog/mirage';
  import SectionNav from './SectionNav.svelte';
  import { href } from '../lib/router.svelte.js';
  import { TONE_TILE } from '../lib/tones.js';

  /** @type {{ section: { name: string, text: string, tone: string, icon: string }, count: number }} */
  let { section, count } = $props();
</script>

<header data-el="mirage/news-section-header">
  <Breadcrumb items={[{ label: 'Titelseite', href: href() }, { label: section.name }]} />
  <div class="mt-6 flex items-start gap-4">
    <span class={['grid size-14 shrink-0 place-items-center rounded-2xl', TONE_TILE[section.tone]]} aria-hidden="true"><Icon name={section.icon} class="text-2xl" /></span>
    <div>
      <h1 class="text-4xl font-bold text-gray-900 md:text-5xl dark:text-white">{section.name}</h1>
      <p class="mt-2 text-lg text-gray-600 dark:text-zinc-400">{section.text}</p>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{count} Meldungen</p>
    </div>
  </div>
  <SectionNav active={section.name} class="mt-6" />
</header>
