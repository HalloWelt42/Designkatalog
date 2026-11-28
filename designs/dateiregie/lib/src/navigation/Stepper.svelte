<script>
  // dateiregie/stepper - Ablaufschritte (Vorgabe B6): je Schritt Nummer in Chakra Petch (32 x 32), Name 600 und
  // darunter der Stand mit Leuchte. Aktueller Schritt (aria-current="step"): weicher Akzentgrund, Name in Akzent,
  // Nummer als Akzentquadrat. Nur erreichte Schritte sind wählbar, nicht erreichte gesperrt (Deckkraft 0,5); der aktuelle bleibt voll deckend.
  // 44 px hoch, im Band der Seitenleiste 36 px. orientation="horizontal": dieselben Schritte nebeneinander in einem
  // Raster drei (je mindestens 11rem), das bei zu wenig Platz in ganzen Teilen auf eine Spalte umstellt (nie 2 + 1).
  import StatusLight from '../display/StatusLight.svelte';
  import { RASTER } from '../layout/classes.js';
  import {
    STEP,
    STEP_SIZES,
    STEP_DISABLED,
    STEP_IDLE,
    STEP_CURRENT,
    STEP_NUMBER,
    STEP_NUMBER_IDLE,
    STEP_NUMBER_CURRENT,
    STEP_TEXT,
    STEP_NAME,
    STEP_STATE,
  } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, state?: string, light?: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', disabled?: boolean }} Step
   * @type {{
   *   steps: Step[], current?: string, onselect?: (id: string) => void, orientation?: 'vertical' | 'horizontal',
   *   size?: 'md' | 'sm', disabled?: boolean, label?: string, class?: string
   * }}
   */
  let {
    steps,
    current = $bindable(steps[0]?.id),
    onselect,
    orientation = 'vertical',
    size = 'md',
    disabled = false,
    label = 'Ablauf',
    class: className = '',
  } = $props();

  /** @param {Step} step */
  function choose(step) {
    if (step.id === current) return;
    current = step.id;
    onselect?.(step.id);
  }
</script>

<ol
  data-el="dateiregie/stepper"
  aria-label={label}
  style:--dr-spalte-min={orientation === 'horizontal' ? '11rem' : undefined}
  class={['m-0 list-none p-0', orientation === 'horizontal' ? RASTER[3] : 'grid gap-1', className]}
>
  {#each steps as step, i (step.id)}
    {@const active = step.id === current}
    <li class="min-w-0">
      <button
        type="button"
        aria-current={active ? 'step' : undefined}
        disabled={disabled || step.disabled}
        onclick={() => choose(step)}
        class={[STEP, STEP_SIZES[size], active ? STEP_CURRENT : STEP_IDLE, (disabled || step.disabled) && !active && STEP_DISABLED]}
      >
        <span class={[STEP_NUMBER, active ? STEP_NUMBER_CURRENT : STEP_NUMBER_IDLE]}>{i + 1}</span>
        <span class={STEP_TEXT}>
          <b class={[STEP_NAME, active && 'text-dr-akzent']}>{step.label}</b>
          {#if step.state}
            <StatusLight tone={step.light ?? 'gut'} class={STEP_STATE}>{step.state}</StatusLight>
          {/if}
        </span>
      </button>
    </li>
  {/each}
</ol>
