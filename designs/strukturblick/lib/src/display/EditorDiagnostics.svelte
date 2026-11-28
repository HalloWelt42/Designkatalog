<script>
  // strukturblick/editor-diagnostics - Diagnose unter dem Editor (Vorgabe C2, .ed-diagnose): Kopf als Etikett mit
  // Abzeichen je Art ("1 Fehler", "1 Warnung") und rechts dem Ort der Schreibmarke, darunter die Befunde (höchstens fünf
  // Zeilen hoch, rollt): Symbol, Meldung als Sprungverweis, optional ein stiller Knopf zur Behebung, Ort in Mono.
  // Ohne Befunde steht "Keine Fehler" mit Haken im Gutton.
  import Badge from './Badge.svelte';
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ line: number, col: number, length?: number, level: 'error' | 'warn', message: string, fix?: string }} Diagnostic
   * @type {{ diagnostics: Diagnostic[], cursor?: { line: number, col: number }, onjump?: (d: Diagnostic) => void,
   *   onfix?: (d: Diagnostic) => void, class?: string }}
   */
  let { diagnostics, cursor, onjump, onfix, class: className = '' } = $props();

  const errors = $derived(diagnostics.filter((d) => d.level === 'error').length);
  const warnings = $derived(diagnostics.filter((d) => d.level === 'warn').length);
  const where = (d) => `Zeile ${d.line}, Spalte ${d.col}`;
</script>

<section data-el="strukturblick/editor-diagnostics" aria-label="Diagnose" class={['flex max-h-[calc(var(--sb-zeile)*5)] shrink-0 flex-col bg-sb-panel-2 shadow-[inset_0_1px_0_var(--sb-rand-2)]', className]}>
  <div class="flex min-h-(--sb-zeile) shrink-0 flex-wrap items-center gap-x-2 gap-y-1 px-3 py-1 sb-etikett">
    Diagnose
    {#if errors}<Badge tone="error">{errors} {errors === 1 ? 'Fehler' : 'Fehler'}</Badge>{/if}
    {#if warnings}<Badge tone="warn">{warnings} {warnings === 1 ? 'Warnung' : 'Warnungen'}</Badge>{/if}
    {#if !diagnostics.length}<span class="flex items-center gap-1 font-normal tracking-normal text-sb-gut normal-case"><Icon name="circle-check" />Keine Fehler</span>{/if}
    {#if cursor}<span class="ml-auto font-sb-mono font-normal tracking-normal whitespace-nowrap normal-case">{where(cursor)}</span>{/if}
  </div>
  <ul class="m-0 min-h-0 list-none overflow-y-auto p-0">
    {#each diagnostics as d, i (i)}
      <li class="group grid min-h-(--sb-zeile) grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 px-3 py-0.5 text-sb-klein text-sb-text-1 sb-linie-oben hover:bg-sb-akzent-weich">
        <Icon name={d.level === 'error' ? 'circle-xmark' : 'triangle-exclamation'} class={d.level === 'error' ? 'text-sb-fehler' : 'text-sb-warn'} label={d.level === 'error' ? 'Fehler' : 'Warnung'} />
        <button type="button" class={['min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left text-inherit group-hover:underline', FOCUS_RING_INSET]} onclick={() => onjump?.(d)}>
          {d.message}
        </button>
        {#if d.fix}<Button variant="quiet" size="sm" onclick={() => onfix?.(d)}>{d.fix}</Button>{:else}<span></span>{/if}
        <button type="button" class={['cursor-pointer border-0 bg-transparent p-0 font-sb-mono whitespace-nowrap text-sb-text-3', FOCUS_RING_INSET]} onclick={() => onjump?.(d)}>
          {where(d)}
        </button>
      </li>
    {/each}
  </ul>
</section>
