<script>
  // strukturblick/password-strength - Kennwortstärke (Abschnitt 4 password-strength): vier Blöcke wie der Fortschritt
  // in Blöcken (A15) in einer Mulde, gefüllt bis zur Stufe in --sb-fehler (schwach), --sb-warn (mäßig) oder --sb-gut
  // (gut, stark); darunter die Stufe und ein Satz, was fehlt. Die Stufe kommt als level oder aus password.
  import { BLOCKS_TRACK, BLOCK_CELL, BLOCK_OPEN } from './classes.js';
  import { ratePassword } from './password.js';

  /** @type {{ password?: string, level?: 0 | 1 | 2 | 3 | 4, hint?: string, id?: string, class?: string }} */
  let { password = '', level, hint, id, class: className = '' } = $props();

  const rated = $derived(ratePassword(password));
  const current = $derived(level ?? rated.level);
  const labels = ['Leer', 'Schwach', 'Mäßig', 'Gut', 'Stark'];
  const fills = ['', 'bg-sb-fehler', 'bg-sb-warn', 'bg-sb-gut', 'bg-sb-gut'];
  const tones = ['text-sb-text-3', 'text-sb-fehler', 'text-sb-warn', 'text-sb-gut', 'text-sb-gut'];
</script>

<div data-el="strukturblick/password-strength" {id} class={['flex min-w-0 flex-col gap-1', className]}>
  <div
    class={[BLOCKS_TRACK, 'grid-cols-4']}
    role="meter"
    aria-label="Kennwortstärke"
    aria-valuemin={0}
    aria-valuemax={4}
    aria-valuenow={current}
    aria-valuetext={labels[current]}
  >
    {#each [1, 2, 3, 4] as block (block)}
      <span class={[BLOCK_CELL, block <= current ? fills[current] : BLOCK_OPEN]}></span>
    {/each}
  </div>
  <p class="m-0 flex flex-wrap items-baseline gap-x-2 text-sb-klein" aria-live="polite">
    <strong class={['font-semibold whitespace-nowrap', tones[current]]}>{labels[current]}</strong>
    <span class="text-sb-text-3">{hint ?? rated.hint}</span>
  </p>
</div>
