<script>
  // mirage/article-header - Kopf eines Artikels (Vorgabe I2): Leuchtfleck (nur dunkel sichtbar), Zurück-Link,
  // H1 30 / 36 px, Metazeile mit Kalender und Datum (60 %), Rauten-Trennlinie, Titelbild bis 500 px als Platzhalter.
  import Icon from '../icons/Icon.svelte';
  import Placeholder from '../feedback/Placeholder.svelte';
  import RuleDiamond from './RuleDiamond.svelte';
  import BackLink from './BackLink.svelte';

  /**
   * @type {{
   *   title: string,
   *   date: string,
   *   datetime?: string,
   *   backHref?: string,
   *   backLabel?: string,
   *   image?: boolean,
   *   cover?: import('svelte').Snippet,
   *   imageLabel?: string,
   *   tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose',
   *   class?: string
   * }}
   */
  let {
    title,
    date,
    datetime,
    backHref = '#',
    backLabel = 'Zurück',
    image = true,
    cover,
    imageLabel = 'Titelbild',
    tone = 'violet',
    class: className = '',
  } = $props();
</script>

<div data-el="mirage/article-header" class={['relative isolate', className]}>
  <header class="relative grid grid-cols-1 place-items-center text-center">
    <div class="pointer-events-none absolute top-0 right-1/2 -z-30 h-60 w-60 translate-x-1/2 rounded-full blur-[150px] dark:bg-slate-500/50"></div>
    <BackLink href={backHref} label={backLabel} />
    <h1 class="mt-8 text-3xl font-bold text-pretty sm:text-4xl">{title}</h1>
    <div class="inline-flex items-center gap-1.5 pt-4 opacity-60">
      <Icon name="calendar" variant="regular" class="w-5 text-center text-base" />
      <time class="text-sm" datetime={datetime}>{date}</time>
    </div>
  </header>
  <RuleDiamond class="mt-6" />
  {#if cover}
    <div class="mt-2 h-56 max-h-[500px] w-full overflow-hidden rounded-2xl sm:h-80 lg:h-[420px]">{@render cover()}</div>
  {:else if image}
    <Placeholder shape="image" {tone} label={imageLabel} class="mt-2 h-56 max-h-[500px] w-full rounded-2xl sm:h-80 lg:h-[420px]" />
  {/if}
</div>
