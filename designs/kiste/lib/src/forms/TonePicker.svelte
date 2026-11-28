<script>
  // kiste/tone-picker - Farbton des Erscheinungsbilds wählen (B28, C28 .h-toene): kein Ton (Verbotszeichen, immer
  // sichtbar) und die vier Töne Messing, Moos, Ochsenblut, Tinte als volle Flächen ohne farbigen Rand. Telefon fünf
  // gleich breite Felder in Griffhöhe, Rechner Quadrate 34. Gewählt zeigt den Haken im Feld und den Namen des Tons
  // darunter in 600 (statt Schein, 1.15); der Tastaturfokus zeigt einen Punkt im Feld und den Namen des Felds.
  // radiogroup: Pfeile wählen sofort, nur die Wahl liegt in der Tab-Folge.
  import Icon from '../foundations/Icon.svelte';
  import { rovingIndex } from '../helpers/roving.js';

  /**
   * @type {{ value?: string, label?: string, tones?: { value: string, label: string }[], onchange?: (value: string) => void, class?: string }}
   */
  let {
    value = $bindable('keiner'),
    label = 'Farbton',
    tones = [
      { value: 'keiner', label: 'Kein Farbton' },
      { value: 'messing', label: 'Messing' },
      { value: 'moos', label: 'Moos' },
      { value: 'ochsenblut', label: 'Ochsenblut' },
      { value: 'tinte', label: 'Tinte' },
    ],
    onchange,
    class: className = '',
  } = $props();

  const FILL = {
    keiner: 'border-ki-papier-linie bg-ki-papier text-ki-tinte-leise hover:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing',
    messing: 'border-transparent bg-ki-messing text-ki-auf-messing hover:brightness-106',
    moos: 'border-transparent bg-ki-moos text-ki-auf-moos hover:brightness-106',
    ochsenblut: 'border-transparent bg-ki-ochsenblut text-ki-auf-ochsenblut hover:brightness-106',
    tinte: 'border-transparent bg-ki-tinte text-ki-auf-tinte hover:brightness-106',
  };
  /** @type {HTMLButtonElement[]} */
  const parts = [];
  let focused = $state(-1);
  const index = $derived(Math.max(0, tones.findIndex((t) => t.value === value)));
  const named = $derived(tones[focused >= 0 ? focused : index]);

  /** @param {number} i */
  function choose(i) {
    value = tones[i].value;
    onchange?.(value);
  }

  /** @param {KeyboardEvent} event @param {number} i */
  function onkeydown(event, i) {
    const next = rovingIndex(event, i, tones.length);
    if (next === -1) return;
    choose(next);
    parts[next]?.focus();
  }
</script>

<div data-el="kiste/tone-picker" class={['grid min-w-0 gap-2', className]}>
  <div role="radiogroup" aria-label={label} class="grid grid-cols-(--ki-ton-spalten) gap-2">
    {#each tones as tone, i (tone.value)}
      {@const on = tone.value === value}
      <button
        bind:this={parts[i]}
        type="button"
        role="radio"
        aria-checked={on}
        aria-label={tone.label}
        title={tone.label}
        tabindex={i === index ? 0 : -1}
        class={['group/ton ki-taste grid min-h-ki-griff place-items-center rounded-ki-2 border text-ki-icon cursor-pointer', FILL[tone.value] ?? FILL.keiner]}
        onclick={() => choose(i)}
        onkeydown={(e) => onkeydown(e, i)}
        onfocus={(e) => (focused = e.currentTarget.matches(':focus-visible') ? i : -1)}
        onblur={() => (focused = -1)}
      >
        {#if tone.value === 'keiner'}
          <Icon name={on ? 'check' : 'ban'} />
        {:else}
          <Icon name={on ? 'check' : 'circle'} class={on ? '' : 'invisible text-ki-icon-klein group-focus-visible/ton:visible'} />
        {/if}
      </button>
    {/each}
  </div>
  <p class="text-ki-klein">
    <span class="text-ki-tinte-leise">{focused >= 0 ? 'Fokus:' : 'Gewählt:'}</span>
    <span class="font-semibold">{named?.label}</span>
  </p>
</div>
