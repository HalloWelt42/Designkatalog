<script>
  // atelier/placeholder - Platzhalter (G8 .at-platzhalter): ruhige Flächen im Verlauf --at-flaeche-2, --at-hover,
  // --at-flaeche-2, ohne Glanzlauf und ohne Bewegung, solange Inhalt lädt. Arten text (Zeilen 10 px in wechselnder
  // Länge, lines), zeilen (Listenzeilen mit Vorschau 34 x 22 wie Ebenen und Verlauf), bild (Fläche im Seitenverhältnis
  // 16/9) und block (Fläche in der Höhe des Aufrufers). Die Gruppe trägt aria-busy und label für Vorleser.
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { SKELETON } from './classes.js';

  /**
   * @type {{ variant?: 'text' | 'zeilen' | 'bild' | 'block', lines?: number, label?: string, class?: string }}
   */
  let { variant = 'text', lines = 3, label = 'Lädt', class: className = '' } = $props();

  const widths = ['w-full', 'w-11/12', 'w-3/4', 'w-5/6', 'w-2/3', 'w-1/2'];
  const bar = 'h-[calc(0.625rem*var(--at-faktor))]';
</script>

<div data-el="atelier/placeholder" aria-busy="true" class={['min-w-0', variant === 'block' ? SKELETON : 'grid gap-at-l6', className]}>
  <span class={VISUALLY_HIDDEN}>{label}</span>
  {#if variant === 'text'}
    {#each Array(lines) as _, i (i)}
      <span class={[SKELETON, bar, i === lines - 1 ? 'w-1/2' : widths[i % widths.length]]} aria-hidden="true"></span>
    {/each}
  {:else if variant === 'zeilen'}
    {#each Array(lines) as _, i (i)}
      <span class="grid grid-cols-[calc(2.125rem*var(--at-faktor))_minmax(0,1fr)] items-center gap-at-l6" aria-hidden="true">
        <span class={[SKELETON, 'h-[calc(1.375rem*var(--at-faktor))]']}></span>
        <span class={[SKELETON, bar, widths[(i + 2) % widths.length]]}></span>
      </span>
    {/each}
  {:else if variant === 'bild'}
    <span class={[SKELETON, 'aspect-video w-full']} aria-hidden="true"></span>
    <span class={[SKELETON, bar, 'w-2/3']} aria-hidden="true"></span>
  {/if}
</div>
