<script>
  // dateiregie/news-section - Ressort als neutrales Schildchen; die Kategoriefarbe trägt nur das Symbol.
  // Mit link ein Verweis auf das Ressort.
  import { Badge, Icon, ART_TEXT, FOCUS } from '@designkatalog/dateiregie';
  import { sectionInfoOf } from '../stories.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ section: string, link?: boolean }} */
  let { section, link = false } = $props();
  const info = $derived(sectionInfoOf(section));
</script>

{#snippet badge()}
  <Badge tone="neutral"><span data-art={info.art} class={ART_TEXT}><Icon name={info.icon} /></span>{section}</Badge>
{/snippet}

{#if link}
  <a data-el="dateiregie/news-section" href={href({ seite: 'ressort', id: section })} class={['relative z-1 inline-flex rounded-dr-r1 no-underline', FOCUS]}>{@render badge()}</a>
{:else}
  <span data-el="dateiregie/news-section" class="inline-flex">{@render badge()}</span>
{/if}
