<script>
  // dateiregie/music-collection-head - Kopf der Album- und Listenansicht: Tafel mit quadratischem Titelbild, Etikett
  // (Album oder Liste), Titel 20 px 700, Nebenzeile und Schildchen (Richtung, Dateiart, gespeichert). Ab 30rem Feldbreite
  // stehen Bild (12rem) und Text nebeneinander, darunter übereinander (Containerabfrage).
  import { AspectRatio, Eyebrow, Panel } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';

  /**
   * @type {{ eyebrow: string, eyebrowIcon: string, title: string, text?: string, image?: { url: string } | null,
   *   badges?: import('svelte').Snippet, class?: string }}
   */
  let { eyebrow, eyebrowIcon, title, text, image = null, badges, class: className = '' } = $props();
</script>

{#snippet coverImage()}<Bild bild={image} alt="Titelbild {title}" eager />{/snippet}

<div data-el="dateiregie/music-collection-head" class={['min-w-0', className]}>
  <Panel label="{eyebrow} {title}">
    <div class="grid gap-4 @min-[30rem]/tafel:grid-cols-[12rem_minmax(0,1fr)] @min-[30rem]/tafel:items-end">
      <AspectRatio ratio="square" label="Ohne Bild" class="w-full max-w-[16rem]" cover={image ? coverImage : undefined} />
      <div class="grid min-w-0 gap-1.5">
        <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>
        <h1 class="text-dr-titel font-bold text-dr-text dr-umbruch">{title}</h1>
        {#if text}<p class="dr-klein">{text}</p>{/if}
        {#if badges}<div class="mt-1 flex flex-wrap items-center gap-2">{@render badges()}</div>{/if}
      </div>
    </div>
  </Panel>
</div>
