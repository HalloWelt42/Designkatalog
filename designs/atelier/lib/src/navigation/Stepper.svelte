<script>
  // atelier/stepper - Schrittfolge (E4 .schritt-titel .nr im Werkbankmaß): Nummer 18 px rund in Chakra Petch, Name
  // daneben, Verbindung 1 px --at-rand-stark. Zustände: aktiv (Akzentfläche, Schrift 600, aria-current), fertig
  // (getönter Akzent mit Haken), offen (leise mit Linie), fehler (getönte Gefahr mit Ausrufezeichen); der Zustand
  // steht auch als Wort für Vorleser. Waagrecht bricht die Folge um, senkrecht steht sie als Liste mit Zusatzzeile.
  // Mit onselect lassen sich erledigte Schritte wieder aufrufen (Knopf, Fokus als Fläche).
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS, VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { QUIET } from '../foundations/classes.js';
  import { STEP_NUMBER, STEP_TONES, STEP_LABEL, STEP_LINE } from './classes.js';

  /**
   * @typedef {'aktiv' | 'fertig' | 'offen' | 'fehler'} StepState
   * @type {{
   *   steps: { label: string, detail?: string, state?: StepState }[], current?: number, label?: string,
   *   orientation?: 'waagrecht' | 'senkrecht', onselect?: (index: number) => void, class?: string
   * }}
   */
  let { steps, current = 0, label = 'Schritte', orientation = 'waagrecht', onselect, class: className = '' } = $props();

  const STEP_BOX = 'flex items-start gap-at-l6 rounded-at-r1 text-left';
  const WORD = { aktiv: 'aktueller Schritt', fertig: 'erledigt', offen: 'offen', fehler: 'Fehler' };
  /** @param {number} i @returns {StepState} */
  const stateOf = (i) => steps[i].state ?? (i < current ? 'fertig' : i === current ? 'aktiv' : 'offen');
</script>

{#snippet schritt(/** @type {{ label: string, detail?: string }} */ step, /** @type {number} */ i, /** @type {StepState} */ state)}
  <span class={[STEP_NUMBER, STEP_TONES[state]]} aria-hidden="true">
    {#if state === 'fertig'}<Icon name="check" />{:else if state === 'fehler'}<Icon name="exclamation" />{:else}{i + 1}{/if}
  </span>
  <span class="grid min-w-0 gap-at-l1">
    <span class={['leading-[calc(1.125rem*var(--at-faktor))] whitespace-nowrap', STEP_LABEL[state]]}>{step.label}</span>
    {#if step.detail && orientation === 'senkrecht'}<span class={QUIET}>{step.detail}</span>{/if}
  </span>
  <span class={VISUALLY_HIDDEN}>Schritt {i + 1}, {WORD[state]}</span>
{/snippet}

<ol
  data-el="atelier/stepper"
  aria-label={label}
  class={[
    'm-0 list-none p-0',
    orientation === 'waagrecht' ? 'flex flex-wrap items-center gap-x-at-l8 gap-y-at-l6' : 'flex flex-col',
    className,
  ]}
>
  {#each steps as step, i (i)}
    {@const state = stateOf(i)}
    {@const clickable = !!onselect && state === 'fertig'}
    <li class={orientation === 'waagrecht' ? 'flex items-center gap-at-l8' : 'flex flex-col'} aria-current={state === 'aktiv' ? 'step' : undefined}>
      {#if clickable}
        <button type="button" onclick={() => onselect?.(i)} class={[STEP_BOX, '-mx-at-l4 cursor-pointer px-at-l4 hover:bg-at-hover', FOCUS]}>
          {@render schritt(step, i, state)}
        </button>
      {:else}
        <span class={STEP_BOX}>{@render schritt(step, i, state)}</span>
      {/if}
      {#if i < steps.length - 1}<span class={STEP_LINE[orientation]} aria-hidden="true"></span>{/if}
    </li>
  {/each}
</ol>
