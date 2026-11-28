<script>
  // kiste/logo-cloud - Logoband (Abschnitt 4, ergänzt): eine Reihe eigener neutraler Zeichen statt fremder Marken:
  // das Erscheinungsbild groß (display/appearance, 64) ohne Farbton, Symbol in leiser Tinte, darunter der Name als
  // Mono-Beschriftung. Über der Reihe wahlweise eine Überzeile (title). Die Reihe bricht um und steht mittig oder
  // links; size kompakt nimmt das Erscheinungsbild der Größenleiter statt 64.
  import Appearance from '../display/Appearance.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';

  /**
   * @type {{ items: { id: string, icon: string, label: string }[], title?: string, align?: 'start' | 'center',
   *   size?: 'gross' | 'auto', class?: string }}
   */
  let { items, title, align = 'center', size = 'gross', class: className = '' } = $props();

  const uid = $props.id();
</script>

<section data-el="kiste/logo-cloud" aria-labelledby={title ? `zeichen-${uid}` : undefined} aria-label={title ? undefined : 'Zeichen'} class={['grid min-w-0 gap-4', align === 'center' && 'justify-items-center text-center', className]}>
  {#if title}<Eyebrow as="h2" class="font-normal"><span id="zeichen-{uid}">{title}</span></Eyebrow>{/if}
  <ul class={['m-0 flex min-w-0 list-none flex-wrap gap-x-8 gap-y-5 p-0', align === 'center' && 'justify-center']}>
    {#each items as mark (mark.id)}
      <li class="grid justify-items-center gap-2">
        <Appearance icon={mark.icon} {size} />
        <span class="ki-etikett whitespace-nowrap">{mark.label}</span>
      </li>
    {/each}
  </ul>
</section>
