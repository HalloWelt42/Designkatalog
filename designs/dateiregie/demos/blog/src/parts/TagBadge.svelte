<script>
  // dateiregie/blog-tag - Schlagwort als neutrales Schildchen; die Kategoriefarbe (Farbe einer Dateiart) trägt nur
  // das Symbol. Mit href ein Verweis auf die gefilterte Liste.
  import { Badge, Icon, ART_TEXT, FOCUS } from '@designkatalog/dateiregie';
  import { styleOf } from '../posts.js';
  import { href as hrefOf } from '../lib/router.svelte.js';

  /** @type {{ tag: string, link?: boolean }} */
  let { tag, link = false } = $props();
  const style = $derived(styleOf(tag));
</script>

{#snippet badge()}
  <Badge tone="neutral">
    <span data-art={style.art} class={ART_TEXT}><Icon name={style.icon} /></span>{tag}
  </Badge>
{/snippet}

{#if link}
  <a data-el="dateiregie/blog-tag" href={hrefOf({ tag })} class={['relative z-1 inline-flex rounded-dr-r1 no-underline', FOCUS]}>{@render badge()}</a>
{:else}
  <span data-el="dateiregie/blog-tag" class="inline-flex">{@render badge()}</span>
{/if}
