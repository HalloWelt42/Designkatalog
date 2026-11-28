<script>
  // dateiregie/input-group - Feldzeile (Vorgabe F1, H1; Abschnitt 4 input-group): Feld mit Teilen davor oder dahinter,
  // je 8 px Abstand statt angeklebt (der Stil kennt keine verbundenen Ränder). Davor oder dahinter stehen
  // Knöpfe (etwa "Übernehmen"), eine Einheit als Nebentext ("Sekunden") oder eine Auswahl. Das Feld wächst und
  // ist mindestens 10rem breit; wird es enger, rücken die Teile in die nächste Zeile, statt abgeschnitten zu werden.
  import { SMALL } from '../foundations/classes.js';

  /**
   * @type {{
   *   start?: import('svelte').Snippet, end?: import('svelte').Snippet, unit?: string, label?: string,
   *   class?: string, children: import('svelte').Snippet
   * }}
   */
  let { start, end, unit, label, class: className = '', children } = $props();
</script>

<div data-el="dateiregie/input-group" role={label ? 'group' : undefined} aria-label={label} class={['flex min-w-0 flex-wrap items-center gap-2', className]}>
  {#if start}<div class="flex flex-none items-center gap-2">{@render start()}</div>{/if}
  <div class="min-w-0 flex-[1_1_10rem]">{@render children()}</div>
  {#if unit}<span class={[SMALL, 'flex-none whitespace-nowrap']}>{unit}</span>{/if}
  {#if end}<div class="flex flex-none items-center gap-2">{@render end()}</div>{/if}
</div>
