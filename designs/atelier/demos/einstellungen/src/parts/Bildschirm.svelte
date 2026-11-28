<script>
  // Vorschau des Bildschirms: Rahmen im Seitenverhältnis der Auflösung mit einem Bild aus der Sammlung als
  // Hintergrund; Helligkeit dunkelt das Bild ab, der Nachtmodus legt die Farbwärme als warmen Schleier darüber.
  // Darunter Auflösung, Wiederholrate und Skalierung in Chakra Petch.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';

  /** @type {{ aufloesung: string, rate: string, skalierung: string, helligkeit: number, nacht: boolean, waerme: number }} */
  let { aufloesung, rate, skalierung, helligkeit, nacht, waerme } = $props();

  const [b, h] = $derived(aufloesung.split('x').map(Number));
  const bild = bildFuer('n7');
</script>

<figure data-el="atelier/einstellungen-bildschirm" class="m-0 grid w-full max-w-[calc(15rem*var(--at-faktor))] justify-items-center gap-at-l6">
  <div class="w-full rounded-at-r2 border border-at-rand bg-at-feld p-at-l4 shadow-at-tafel">
    <div class="relative w-full overflow-hidden bg-at-grund" style:aspect-ratio="{b} / {h}">
      <Bild {bild} class="absolute inset-0 size-full object-cover" alt="" />
      <span class="absolute inset-0 bg-black" style:opacity={(1 - (0.35 + (0.65 * helligkeit) / 100)).toFixed(2)}></span>
      {#if nacht}<span class="absolute inset-0 bg-[#ff9a3c] mix-blend-multiply" style:opacity={((waerme / 100) * 0.55).toFixed(2)}></span>{/if}
    </div>
  </div>
  <span class="mx-auto h-at-l8 w-[18%] bg-at-rand-stark" aria-hidden="true"></span>
  <figcaption class="flex flex-wrap justify-center gap-x-at-l8 font-at-zahl text-at-zahl whitespace-nowrap text-at-text-2">
    <span>{b} x {h}</span><span>{rate} Hz</span><span>{skalierung} %</span>
  </figcaption>
</figure>
