<script>
  // dateiregie/hero - Kopfbereich (Abschnitt 4, ergänzt): Fläche --dr-leiste mit Linie unten. Links das App-Zeichen
  // 64 x 64 (Akzentquadrat mit Ordnersymbol, Snippet mark für ein eigenes), Überzeile, Schauüberschrift 36 px,
  // Einleitung in Nebentext und die Knöpfe (Snippet actions: primär und Standard), darunter wahlweise Angaben (meta).
  // Rechts ein Bildschirmfoto oder Bild in einer Tafel (Snippet cover im Seitenverhältnis-Rahmen; ohne cover bleibt
  // der Platzhalter). Ab 48rem eigener Breite stehen Text und Bild nebeneinander, sonst untereinander (Containerabfrage).
  import Icon from '../foundations/Icon.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import DisplayHeading from '../content/DisplayHeading.svelte';
  import Lead from '../content/Lead.svelte';
  import Panel from '../display/Panel.svelte';
  import AspectRatio from '../layout/AspectRatio.svelte';
  import { BUTTON_ROW } from '../actions/classes.js';

  /**
   * @type {{ title: string, eyebrow?: string, lead?: string, imageLabel?: string, ratio?: 'video' | 'photo' | 'wide',
   *   level?: 1 | 2, class?: string, mark?: import('svelte').Snippet, actions?: import('svelte').Snippet,
   *   meta?: import('svelte').Snippet, cover?: import('svelte').Snippet }}
   */
  let { title, eyebrow, lead, imageLabel = 'Bildschirmfoto', ratio = 'photo', level = 1, class: className = '', mark, actions, meta, cover } = $props();
</script>

<section data-el="dateiregie/hero" aria-label={title} class={['@container min-w-0 border-b border-dr-rand bg-dr-leiste', className]}>
  <div class="grid items-center gap-6 px-6 py-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @3xl:gap-8 @3xl:px-8">
    <div class="grid min-w-0 content-center justify-items-start gap-3">
      {#if mark}{@render mark()}{:else}
        <span class="grid size-16 flex-none place-items-center rounded-dr-r3 bg-dr-akzent text-[2rem] text-dr-auf-akzent" aria-hidden="true"><Icon name="folder-open" /></span>
      {/if}
      {#if eyebrow}<Eyebrow tone="akzent">{eyebrow}</Eyebrow>{/if}
      <DisplayHeading as={`h${level}`}>{title}</DisplayHeading>
      {#if lead}<Lead>{lead}</Lead>{/if}
      {#if actions}<div class={[BUTTON_ROW, 'pt-1']}>{@render actions()}</div>{/if}
      {#if meta}<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-dr-marke text-dr-text-2">{@render meta()}</div>{/if}
    </div>
    <Panel pad="sm" label={imageLabel} as="figure" class="m-0">
      <AspectRatio {ratio} label={imageLabel} {cover} />
    </Panel>
  </div>
</section>
