<script>
  // kiste/label-tag - Etikett (B21, C24): gedruckt wirkt nur Dunkel auf Weiß, in beiden Themen gleich. Weiße Fläche
  // mit 1 px --ki-papier-linie, darauf das QR-Bild (Telefon höchstens 240, Rechner 168 breit), der Code-Stempel groß
  // und gedruckt, der Strichcode EAN-13 (300 beziehungsweise 220 breit) mit Ziffern in Mono darunter. QR und
  // Strichcode sind Zeichnungen in SVG (display/codes.js); das echte QR-Bild der App kommt über das Snippet qr.
  // Die Breite folgt der Größenleiter (--ki-z-mass: groß am Telefon, schmal am Rechner). footer nimmt "Etikett
  // herunterladen" auf.
  import CodeStamp from './CodeStamp.svelte';
  import { ean13Bars, qrModules } from './codes.js';
  import { LABEL_TAG } from './classes.js';

  /**
   * @type {{ code: string, ean?: string, qrContent?: string, name?: string, class?: string,
   *   qr?: import('svelte').Snippet, footer?: import('svelte').Snippet }}
   */
  let { code, ean, qrContent, name, class: className = '', qr, footer } = $props();

  const matrix = $derived(qrModules(qrContent ?? `kiste:${code}`));
  const barcode = $derived(ean ? ean13Bars(ean) : null);
  // Breiten aus der Größenleiter: 44 px Erscheinungsbild am Telefon ergibt 240, 34 am Rechner 168 (Faktor rund 5,45 und 4,94)
  const qrWidth = 'w-[min(100%,calc(var(--ki-z-mass)*5.45))] max-w-[15rem] min-w-[10.5rem]';
  const barWidth = 'w-[min(100%,calc(var(--ki-z-mass)*6.5))] max-w-[18.75rem] min-w-[13.75rem]';
</script>

<div data-el="kiste/label-tag" class="grid justify-items-start gap-3">
  <figure class={[LABEL_TAG, 'm-0', className]} aria-label={name ? `Etikett ${name}, Code ${code}` : `Etikett, Code ${code}`}>
    {#if name}<figcaption class="font-ki-code text-[0.6875rem] tracking-[0.12em] uppercase">{name}</figcaption>{/if}
    <span class={[qrWidth, 'block']}>
      {#if qr}{@render qr()}{:else}
        <svg viewBox="-2 -2 {matrix.size + 4} {matrix.size + 4}" class="block h-auto w-full" role="img" aria-label="QR-Code des Eintrags {code}" shape-rendering="crispEdges">
          <rect x="-2" y="-2" width={matrix.size + 4} height={matrix.size + 4} fill="var(--ki-etikett)" />
          {#each matrix.cells as cell (cell.r * 100 + cell.c)}<rect x={cell.c} y={cell.r} width="1.02" height="1.02" fill="var(--ki-etikett-tinte)" />{/each}
        </svg>
      {/if}
    </span>
    <CodeStamp {code} large printed />
    {#if barcode}
      <span class={[barWidth, 'grid gap-0.5']}>
        <svg viewBox="-9 0 113 52" class="block h-auto w-full" role="img" aria-label="Strichcode {barcode.full}" shape-rendering="crispEdges">
          {#each barcode.bars as bar (bar.x)}<rect x={bar.x} y="0" width={bar.width} height={bar.long ? 52 : 46} fill="var(--ki-etikett-tinte)" />{/each}
        </svg>
        <span class="flex justify-between font-ki-code text-[0.75rem] tracking-[0.2em] ki-zahl" aria-hidden="true">
          <span>{barcode.full[0]}</span><span>{barcode.full.slice(1, 7)}</span><span>{barcode.full.slice(7)}</span>
        </span>
      </span>
    {/if}
  </figure>
  {@render footer?.()}
</div>
