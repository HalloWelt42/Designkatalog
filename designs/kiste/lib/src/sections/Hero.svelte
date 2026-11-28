<script>
  // kiste/hero - Kopfbereich (Abschnitt 4, ergänzt): der Titelblock vergrößert auf dem Karopapier (foundations/paper)
  // mit 1 px Papierlinie und Ecke 8. Links Überzeile, Schauüberschrift mit Markenzeichen (content/display-heading,
  // ein Wort in Messing), Einleitung (content/lead) und die Knöpfe (Snippet actions: Hauptknopf und Standard). Rechts
  // ein Bild oder Bildschirmfoto über das Snippet cover, ganz eingepasst im Rahmen (layout/aspect-ratio); ohne cover
  // die Karte mit dem gedruckten Etikett (display/label-tag) als Bild. Zwei Spalten ab 52rem Feldbreite, sonst steht
  // das Bild unter dem Text (Containerabfrage). Darunter wahlweise eine Zeile mit Kennzahlen oder Hinweisen (Snippet meta).
  import Paper from '../foundations/Paper.svelte';
  import Surface from '../foundations/Surface.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import DisplayHeading from '../content/DisplayHeading.svelte';
  import Lead from '../content/Lead.svelte';
  import AspectRatio from '../layout/AspectRatio.svelte';
  import LabelTag from '../display/LabelTag.svelte';

  /**
   * @type {{ title: string, eyebrow?: string, accent?: string, lead?: string, brand?: boolean, size?: 1 | 2 | 3 | 4,
   *   ratio?: 'square' | 'photo' | 'video' | 'wide', coverLabel?: string, code?: string, ean?: string, codeName?: string,
   *   class?: string, actions?: import('svelte').Snippet, cover?: import('svelte').Snippet, meta?: import('svelte').Snippet }}
   */
  let {
    title,
    eyebrow,
    accent,
    lead,
    brand = true,
    size = 2,
    ratio = 'photo',
    coverLabel = 'Bildschirmfoto',
    code = 'T9B5',
    ean,
    codeName,
    class: className = '',
    actions,
    cover: coverImage,
    meta,
  } = $props();
</script>

<Paper as="section" data-el="kiste/hero" aria-label={title} class={['@container min-w-0 overflow-hidden rounded-ki-3 border border-ki-papier-linie', className]}>
  <div class="grid min-w-0 items-center gap-8 p-6 @min-[40rem]:p-10 @min-[52rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] @min-[52rem]:gap-12">
    <div class="grid min-w-0 content-center justify-items-start gap-4">
      {#if eyebrow}<Eyebrow tone="messing">{eyebrow}</Eyebrow>{/if}
      <DisplayHeading {size} {brand} {accent}>{title}</DisplayHeading>
      {#if lead}<Lead>{lead}</Lead>{/if}
      {#if actions}<div class="mt-2 flex flex-wrap items-center gap-2">{@render actions()}</div>{/if}
      {#if meta}<div class="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-ki-klein text-ki-tinte-leise">{@render meta()}</div>{/if}
    </div>
    {#if coverImage}
      <AspectRatio {ratio} label={coverLabel} class="shadow-ki-karte">
        {#snippet cover()}{@render coverImage()}{/snippet}
      </AspectRatio>
    {:else}
      <Surface recipe="gehoben" class="grid min-w-0 justify-items-center p-6">
        <LabelTag {code} {ean} name={codeName} />
      </Surface>
    {/if}
  </div>
</Paper>
