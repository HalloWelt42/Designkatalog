<script>
  // atelier/histogram - Histogramm (C3): Fläche 64 px hoch auf --at-feld mit 1 px Rand, die Verteilung als ruhige
  // Fläche in --at-text zu 45 % (ohne Bewegung). values sind die Höhen je Klasse (beliebige Zahlen, auf das Größte
  // bezogen). Darunter wahlweise die Kennwerte M (Mittel), S (Abweichung), Z (Zentralwert) im Info-Raster der Werkbank
  // (stats). Ohne Werte steht ein leiser Satz, lädt zeigt einen ruhigen Platzhalter. label benennt das Bild für Vorleser.
  import DescriptionList from '../content/DescriptionList.svelte';
  import Placeholder from '../feedback/Placeholder.svelte';

  /**
   * @type {{ values?: number[], label?: string, stats?: { mittel?: number, abweichung?: number, zentral?: number },
   *   loading?: boolean, empty?: string, height?: 'tafel' | 'gross', class?: string }}
   */
  let { values = [], label = 'Histogramm', stats, loading = false, empty = 'Kein Bild geöffnet', height = 'tafel', class: className = '' } = $props();

  const heights = { tafel: 'h-[calc(4rem*var(--at-faktor))]', gross: 'h-[calc(5.625rem*var(--at-faktor))]' };

  const path = $derived.by(() => {
    if (!values.length) return '';
    const top = Math.max(...values) || 1;
    const step = 256 / Math.max(1, values.length - 1);
    const points = values.map((v, i) => `${(i * step).toFixed(2)},${(100 - (v / top) * 96).toFixed(2)}`);
    return `M0,100 L${points.join(' L')} L256,100 Z`;
  });

  const format = (n) => (n === undefined ? '-' : n.toLocaleString('de-DE', { maximumFractionDigits: 1 }));
  const kennwerte = $derived(
    stats
      ? [
          { term: 'M', value: format(stats.mittel), title: 'Mittelwert' },
          { term: 'S', value: format(stats.abweichung), title: 'Standardabweichung' },
          { term: 'Z', value: format(stats.zentral), title: 'Zentralwert' },
        ]
      : [],
  );
</script>

<div data-el="atelier/histogram" class={['flex min-w-0 flex-col gap-at-l4', className]}>
  {#if loading}
    <Placeholder variant="block" class={heights[height]} label="Histogramm wird berechnet" />
  {:else if path}
    <svg viewBox="0 0 256 100" preserveAspectRatio="none" role="img" aria-label={label} class={['block w-full border border-at-rand bg-at-feld', heights[height]]}>
      <path d={path} class="fill-[color-mix(in_srgb,var(--at-text)_45%,transparent)]" />
    </svg>
  {:else}
    <p class={['grid w-full place-items-center border border-at-rand bg-at-feld text-at-status text-at-text-3', heights[height]]}>{empty}</p>
  {/if}
  {#if kennwerte.length}
    <DescriptionList variant="raster" columns={3} items={kennwerte} />
  {/if}
</div>
