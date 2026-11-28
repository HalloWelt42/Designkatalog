<script>
  // atelier/reference-point - Bezugspunkt (A10 .be-bezug): 3 x 3 Punkte 6 x 6 mit Rand --at-text-3 in einem Kasten auf
  // --at-feld; der gewählte Punkt ist gefüllt in --at-text. Klick wählt; als Optionsgruppe mit Pfeiltasten in beiden
  // Richtungen (nur der gewählte Punkt in der Tab-Folge). Fokus: Kasten auf --at-hover. Werte auf Deutsch
  // ("oben links" bis "unten rechts").
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';

  /** @type {{ value?: string, label?: string, disabled?: boolean, reason?: string, onchange?: (value: string) => void, class?: string }} */
  let { value = $bindable('mitte'), label = 'Bezugspunkt', disabled = false, reason, onchange, class: className = '' } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  /** Werte und deutsche Namen der neun Punkte, zeilenweise */
  const PUNKTE = [
    ['oben-links', 'oben links'], ['oben', 'oben Mitte'], ['oben-rechts', 'oben rechts'],
    ['links', 'Mitte links'], ['mitte', 'Mitte'], ['rechts', 'Mitte rechts'],
    ['unten-links', 'unten links'], ['unten', 'unten Mitte'], ['unten-rechts', 'unten rechts'],
  ];
  /** @type {HTMLButtonElement[]} */
  const refs = $state([]);
  const index = $derived(Math.max(0, PUNKTE.findIndex(([v]) => v === value)));

  /** @param {number} i */
  function choose(i) {
    if (lock.on) return;
    const next = PUNKTE[i][0];
    if (next === value) return;
    value = next;
    onchange?.(next);
  }
  /** @param {KeyboardEvent} event @param {number} i */
  function keydown(event, i) {
    const moves = { ArrowLeft: i % 3 ? -1 : 0, ArrowRight: i % 3 < 2 ? 1 : 0, ArrowUp: i >= 3 ? -3 : 0, ArrowDown: i < 6 ? 3 : 0 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = i + moves[/** @type {keyof typeof moves} */ (event.key)];
    choose(next);
    refs[next]?.focus();
  }
</script>

<span class={[TIP_ANCHOR, 'inline-flex']}>
  <span
    data-el="atelier/reference-point"
    role="radiogroup"
    aria-label={label}
    {...lock.attrs}
    class={['inline-grid grid-cols-[repeat(3,calc(0.375rem*var(--at-faktor)))] gap-at-l2 border border-at-rand bg-at-feld p-at-l2 has-[:focus-visible]:bg-at-hover', lock.on && 'opacity-45', className]}
  >
    {#each PUNKTE as [punkt, name], i (punkt)}
      <button
        bind:this={refs[i]}
        type="button"
        role="radio"
        aria-checked={punkt === value}
        aria-label={name}
        title={name}
        tabindex={i === index ? 0 : -1}
        onclick={() => choose(i)}
        onkeydown={(e) => keydown(e, i)}
        class={['block size-[calc(0.375rem*var(--at-faktor))] cursor-default border p-0 outline-none', punkt === value ? 'border-at-text bg-at-text' : 'border-at-text-3 bg-transparent hover:bg-at-text-3']}
      ></button>
    {/each}
  </span>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
