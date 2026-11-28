<script>
  // strukturblick/stepper - Schrittfolge (Vorgabe Abschnitt 4, stepper, Form wie Fortschritt in Blöcken A15):
  // waagrecht eine eingelassene Schiene mit je einem Block pro Schritt (erledigt Akzentfläche, aktuell erhaben in
  // der Panelfarbe, offen eingelassen auf der Zweitfläche), darunter Nummer und Name, der aktuelle im Akzent mit
  // Schein. Senkrecht nummerierte Zeilen wie die Schritte beim Rezept anwenden (F8): Nummernfeld, Name, Hinweis.
  // Mit onselect sind erledigte Schritte und der aktuelle anwählbar (zurückgehen), offene nicht.
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @typedef {{ label: string, description?: string }} Step
   * @type {{
   *   steps: Step[], current?: number, orientation?: 'horizontal' | 'vertical', label?: string,
   *   onselect?: (index: number) => void, class?: string
   * }}
   */
  let { steps, current = 0, orientation = 'horizontal', label = 'Schritte', onselect, class: className = '' } = $props();

  /** @param {number} i */
  const stateOf = (i) => (i < current ? 'done' : i === current ? 'current' : 'open');
  const stateLabel = { done: 'erledigt', current: 'aktuell', open: 'offen' };

  const BLOCK = {
    done: 'bg-sb-akzent-flaeche',
    current: 'bg-sb-panel sb-erhaben-flach',
    open: 'bg-sb-panel-2',
  };
  const TEXT = {
    done: 'text-sb-text-2',
    current: 'text-sb-akzent font-semibold sb-schein-text',
    open: 'text-sb-text-3',
  };
  const TEXT_VERTICAL = {
    done: 'text-sb-text-1',
    current: 'text-sb-akzent font-semibold sb-schein-text',
    open: 'text-sb-text-3',
  };
  const NUMBER = {
    done: 'bg-sb-akzent-flaeche text-sb-auf-akzent sb-lichtkante',
    current: 'bg-sb-panel text-sb-akzent sb-erhaben-flach sb-schein-text',
    open: 'bg-sb-mulde text-sb-text-3 sb-mulde',
  };
  const columns = $derived(`grid-template-columns: repeat(${steps.length}, minmax(0, 1fr))`);
</script>

{#snippet name(/** @type {Step} */ step, /** @type {number} */ i)}
  {@const state = stateOf(i)}
  {#if onselect && state !== 'open'}
    <button
      type="button"
      onclick={() => onselect(i)}
      class={['border-0 bg-transparent p-0 text-left text-inherit underline-offset-2 cursor-pointer hover:underline', FOCUS_RING]}
    >
      {step.label}
    </button>
  {:else}
    <span>{step.label}</span>
  {/if}
  <span class="sb-nur-vorleser">, {stateLabel[state]}</span>
{/snippet}

{#if orientation === 'vertical'}
  <ol data-el="strukturblick/stepper" aria-label={label} class={['m-0 flex list-none flex-col gap-2 p-0', className]}>
    {#each steps as step, i (i)}
      {@const state = stateOf(i)}
      <li aria-current={state === 'current' ? 'step' : undefined} class="grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-3">
        <span class={['flex size-9 items-center justify-center font-sb-mono text-sb-gross', NUMBER[state]]} aria-hidden="true">
          {#if state === 'done'}<Icon name="check" />{:else}{i + 1}{/if}
        </span>
        <span class="flex min-w-0 flex-col pt-1.5">
          <span class={['text-sb-gross', TEXT_VERTICAL[state]]}>{@render name(step, i)}</span>
          {#if step.description}<span class="text-sb-klein text-sb-text-3">{step.description}</span>{/if}
        </span>
      </li>
    {/each}
  </ol>
{:else}
  <div data-el="strukturblick/stepper" class={['min-w-0', className]}>
    <div class="grid gap-[3px] bg-sb-mulde p-[3px] sb-mulde" style={columns} aria-hidden="true">
      {#each steps as _, i (i)}
        <span class={['h-3.5', BLOCK[stateOf(i)]]}></span>
      {/each}
    </div>
    <ol aria-label={label} class="m-0 mt-1 grid list-none gap-[3px] px-[3px] py-0 text-center text-sb-marke" style={columns}>
      {#each steps as step, i (i)}
        {@const state = stateOf(i)}
        <li aria-current={state === 'current' ? 'step' : undefined} class={['flex min-w-0 flex-col items-center', TEXT[state]]}>
          <span class="font-sb-mono" aria-hidden="true">{i + 1}</span>
          <span class="max-w-full">{@render name(step, i)}</span>
        </li>
      {/each}
    </ol>
  </div>
{/if}
