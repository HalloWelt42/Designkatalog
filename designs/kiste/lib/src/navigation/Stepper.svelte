<script>
  // kiste/stepper - Schrittfolge (Abschnitt 4, Vorschlag): Kreise 24 mit Zahl in Mono 600, erledigt Moos mit fa-check,
  // aktuell Tintenfläche, offen --ki-papier-tief mit leiser Zahl, Fehler Ochsenblut mit fa-exclamation; Verbindung
  // 1 px --ki-papier-linie; das Wort darunter (waagrecht) oder daneben (senkrecht) in Schrift klein, der aktuelle
  // Schritt 600. Darüber in Worten "Schritt 2 von 3: Bild auswerten" wie .h-fortschritt-text. Mit onselect sind
  // erledigte Schritte Tasten zum Zurückgehen (Hover Papier tief, Fokus Messingfläche); offene sind nicht wählbar.
  // Waagrecht teilen sich die Schritte die Breite (Wort umbrechend), senkrecht steht je Schritt eine Unterzeile.
  // Waagrecht wechselt nach der eigenen Breite: unter 30rem (Telefon, schmale Spalte, große Schrift) steht die Folge
  // senkrecht, damit kein Wort zerbricht.
  import Icon from '../foundations/Icon.svelte';
  import { STEP_DOT, STEP_DOT_STATES, STEP_LINE } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, detail?: string, error?: boolean }} Step
   * @type {{ steps: Step[], current?: number, orientation?: 'horizontal' | 'vertical', summary?: boolean, label?: string,
   *   onselect?: (index: number) => void, class?: string }}
   */
  let { steps, current = 0, orientation = 'horizontal', summary = true, label = 'Schritte', onselect, class: className = '' } = $props();

  /** @param {number} i */
  const stateOf = (i) => (steps[i].error ? 'fehler' : i < current ? 'erledigt' : i === current ? 'aktuell' : 'offen');
  const WORD = { erledigt: 'erledigt', aktuell: 'aktuell', offen: 'offen', fehler: 'Fehler' };
  const vertical = $derived(orientation === 'vertical');
  const PICK = 'ki-taste rounded-ki-2 cursor-pointer hover:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
  // je Teil die senkrechte Fassung und die waagrechte, die unter 30rem Feldbreite zur senkrechten wird
  const LOOK = {
    vertical: {
      list: 'grid',
      item: 'relative pb-4 last:pb-0',
      line: 'top-7 bottom-1 left-3 w-px',
      step: 'grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-3 text-left',
      text: 'text-left',
    },
    horizontal: {
      list: 'grid auto-cols-[minmax(0,1fr)] grid-flow-col @max-[30rem]:auto-cols-auto @max-[30rem]:grid-flow-row',
      item: 'relative grid justify-items-center text-center @max-[30rem]:block @max-[30rem]:justify-items-stretch @max-[30rem]:pb-4 @max-[30rem]:text-left @max-[30rem]:last:pb-0',
      line: 'top-3 left-[calc(50%+1rem)] h-px w-[calc(100%-2rem)] @max-[30rem]:top-7 @max-[30rem]:bottom-1 @max-[30rem]:left-3 @max-[30rem]:h-auto @max-[30rem]:w-px',
      step: 'grid justify-items-center gap-2 px-1 @max-[30rem]:grid-cols-[1.5rem_minmax(0,1fr)] @max-[30rem]:items-start @max-[30rem]:justify-items-stretch @max-[30rem]:gap-x-3 @max-[30rem]:gap-y-0 @max-[30rem]:px-0 @max-[30rem]:text-left',
      text: '@max-[30rem]:text-left',
    },
  };
  const look = $derived(LOOK[vertical ? 'vertical' : 'horizontal']);
</script>

<div data-el="kiste/stepper" class={['@container grid gap-3', className]}>
  {#if summary && steps[current]}
    <p class="text-ki-klein text-ki-tinte-weich" aria-live="polite">
      <span class="ki-zahl font-semibold text-ki-tinte">Schritt {current + 1} von {steps.length}</span>: {steps[current].label}
    </p>
  {/if}
  <ol aria-label={label} class={look.list}>
    {#each steps as step, i (step.id)}
      {@const state = stateOf(i)}
      {@const pickable = !!onselect && state === 'erledigt'}
      <li
        aria-current={state === 'aktuell' ? 'step' : undefined}
        class={look.item}
      >
        {#if i < steps.length - 1}
          <span
            aria-hidden="true"
            class={[STEP_LINE, 'absolute', look.line]}
          ></span>
        {/if}
        <!-- immer ein Verweis oder eine Taste -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <svelte:element
          this={pickable ? 'button' : 'span'}
          type={pickable ? 'button' : undefined}
          onclick={pickable ? () => onselect?.(i) : undefined}
          class={[look.step, pickable && PICK]}
        >
          <span class={[STEP_DOT, STEP_DOT_STATES[state]]}>
            {#if state === 'erledigt'}<Icon name="check" />{:else if state === 'fehler'}<Icon name="exclamation" />{:else}{i + 1}{/if}
          </span>
          <span class={['grid min-w-0 gap-0.5 text-ki-klein', look.text]}>
            <span class={[state === 'aktuell' ? 'font-semibold text-ki-tinte' : state === 'fehler' ? 'font-semibold text-ki-gefahr' : 'text-ki-tinte-weich']}>{step.label}</span>
            <span class="ki-nur-vorleser">, {WORD[state]}</span>
            {#if step.detail}<small class="text-ki-klein text-ki-tinte-leise">{step.detail}</small>{/if}
          </span>
        </svelte:element>
      </li>
    {/each}
  </ol>
</div>
