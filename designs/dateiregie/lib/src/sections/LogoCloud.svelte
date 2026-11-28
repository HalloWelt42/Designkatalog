<script>
  // dateiregie/logo-cloud - Logoband (Abschnitt 4, ergänzt): Reihe gleich großer Kacheln wie die Endungskacheln
  // (44 px hoch, Tafelfläche, 1 px Rand, Ecke 4 px) im Raster in ganzen Teilen (vier, zwei, eins; nie 3 + 1), je Kachel mindestens 8,5rem.
  // Je Kachel ein eigenes neutrales Zeichen (Symbol) und ein Name, einfarbig in --dr-text-3, beim Überfahren
  // --dr-text, ohne Übergang. Keine fremden Marken: Zeichen und Namen erfindet der Aufrufer neutral.
  // Mit href ist die Kachel ein Verweis (Fokus als Fläche), sonst eine reine Anzeige.
  import Icon from '../foundations/Icon.svelte';
  import SectionHead from './SectionHead.svelte';
  import { RASTER } from '../layout/classes.js';
  import { FOCUS } from '../helpers/classes.js';

  /**
   * @typedef {{ id: string, name: string, icon: string, iconVariant?: 'solid' | 'regular', href?: string }} Sign
   * @type {{ items: Sign[], title?: string, eyebrow?: string, lead?: string, parts?: 2 | 4, label?: string, class?: string }}
   */
  let { items, title, eyebrow, lead, parts = 4, label = 'Im Einsatz bei', class: className = '' } = $props();

  const TILE =
    'flex h-dr-h3 min-w-0 items-center justify-center gap-2 rounded-dr-r2 border border-dr-rand bg-dr-flaeche px-3 text-dr-klein font-semibold text-dr-text-3 no-underline hover:text-dr-text';
</script>

<section data-el="dateiregie/logo-cloud" aria-label={title ?? label} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {title} {lead} />
  <ul class={['m-0 list-none p-0', RASTER[parts]]} style:--dr-spalte-min="8.5rem">
    {#each items as s (s.id)}
      <li class="min-w-0">
        {#if s.href}
          <a href={s.href} class={[TILE, FOCUS]}><Icon name={s.icon} variant={s.iconVariant} class="text-dr-gross" /><span class="truncate">{s.name}</span></a>
        {:else}
          <span class={TILE}><Icon name={s.icon} variant={s.iconVariant} class="text-dr-gross" /><span class="truncate">{s.name}</span></span>
        {/if}
      </li>
    {/each}
  </ul>
</section>
