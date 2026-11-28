<script>
  // kiste/skeleton - Platzhalter beim Laden (B24, C29): zeigt die Form der Ansicht, auch ohne Bewegung lesbar. Papier
  // tief, Ecke 4, Puls 1,4 s auf 55 % Deckkraft, bei verringerter Bewegung still. shape text (Zeile 16 / 14 hoch, lines
  // Zeilen, die letzte kurz), titel (34 / 38 hoch, 60 / 40 % breit), kurz (40 / 30 %), zeile (wie eine Eintragszeile,
  // 68), karte (84), kachel (wie die Kennzahl-Kachel), kreis (Nutzerbild). Für Vorleser ein Satz "lädt".
  import { SKELETON } from './classes.js';

  /**
   * @type {{ shape?: 'text' | 'titel' | 'kurz' | 'zeile' | 'karte' | 'kachel' | 'kreis', lines?: number, label?: string, class?: string }}
   */
  let { shape = 'text', lines = 1, label = 'Inhalt lädt', class: className = '' } = $props();

  const SK = SKELETON;
  const shapes = {
    titel: 'h-[2.125rem] w-3/5 @min-[36rem]:h-[2.375rem] @min-[36rem]:w-2/5',
    kurz: 'h-4 w-2/5 @min-[36rem]:h-3.5 @min-[36rem]:w-[30%]',
    zeile: 'h-[4.25rem] w-full',
    karte: 'h-[5.25rem] w-full',
    kachel: 'min-h-ki-kachel w-full',
    kreis: 'size-[1.875rem] rounded-full',
  };
</script>

<div data-el="kiste/skeleton" role="status" aria-label={label} class={['@container grid min-w-0 gap-2', className]}>
  {#if shape === 'text'}
    {#each Array.from({ length: lines }) as _, i (i)}
      <span class={[SK, 'h-4 @min-[36rem]:h-3.5', i === lines - 1 && lines > 1 ? 'w-2/5' : 'w-full']} aria-hidden="true"></span>
    {/each}
  {:else}
    <span class={[SK, shapes[shape]]} aria-hidden="true"></span>
  {/if}
</div>
