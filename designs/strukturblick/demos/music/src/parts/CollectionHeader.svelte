<script>
  // Kopf der Album- und Listenansicht: großes Titelbild in der Mulde, Überzeile mit Art, Titel, Angaben in Mono
  // und die Aktionen (Snippet actions). Ab 30rem Feldbreite steht das Bild links neben dem Text.
  import { Eyebrow } from '@designkatalog/strukturblick';
  import Cover from './Cover.svelte';

  /**
   * @type {{ id: string, kind: string, title: string, subtitle?: string, facts: string[], text?: string,
   *   actions?: import('svelte').Snippet, class?: string }}
   */
  let { id, kind, title, subtitle, facts, text, actions, class: className = '' } = $props();
</script>

<header data-el="strukturblick/music-collection-header" class={['@container min-w-0 bg-sb-leiste p-3 sb-erhaben-flach', className]}>
  <div class="grid gap-4 @[30rem]:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] @[30rem]:items-end @[44rem]:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
    <Cover {id} eager label="Eigene Liste" class="w-full max-w-60 @[30rem]:max-w-none" />
    <div class="flex min-w-0 flex-col items-start gap-2">
      <Eyebrow>{kind}</Eyebrow>
      <h1 class="m-0 text-sb-seitentitel leading-tight font-semibold [overflow-wrap:anywhere]">{title}</h1>
      {#if subtitle}<p class="m-0 text-sb-gross text-sb-text-2">{subtitle}</p>{/if}
      {#if text}<p class="m-0 max-w-[60ch] text-sb-klein text-sb-text-2">{text}</p>{/if}
      <p class="m-0 flex flex-wrap gap-x-2 font-sb-mono text-sb-marke text-sb-text-3">
        {#each facts as fact, i (fact)}
          {#if i}<span aria-hidden="true">·</span>{/if}<span class="whitespace-nowrap">{fact}</span>
        {/each}
      </p>
      {#if actions}<div class="flex flex-wrap items-center gap-2 pt-1">{@render actions()}</div>{/if}
    </div>
  </div>
</header>
