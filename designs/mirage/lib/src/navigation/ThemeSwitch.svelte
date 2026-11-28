<script>
  // mirage/theme-switch - dreiteiliger Umschalter Hell, System, Dunkel (A10): graue Pille mit feinem Ring,
  // die gewählte Taste bekommt einen Grund, der in 300 ms einblendet. Reines Bauteil: Wert kommt von
  // außen (value), Auswahl meldet onchange. Pfeiltasten wählen die Nachbartaste.
  // Bei großer Schrift (Variante schrift-gross) brechen die Tasten in eine weitere Zeile um.
  import { FOCUS_RING } from '../overlays/classes.js';
  import { rovingIndex } from './roving.js';

  /**
   * @typedef {'light' | 'system' | 'dark'} ThemeValue
   * @type {{
   *   value?: ThemeValue,
   *   onchange?: (value: ThemeValue) => void,
   *   labels?: { light?: string, system?: string, dark?: string },
   *   label?: string,
   *   class?: string
   * }}
   */
  let { value = 'system', onchange, labels = {}, label = 'Darstellung', class: className = '' } = $props();

  /** @type {Array<{ value: ThemeValue, text: string, title: string, active: string }>} */
  const options = $derived([
    { value: 'light', text: labels.light ?? 'Hell', title: 'Helle Darstellung', active: 'bg-zinc-300/70' },
    { value: 'system', text: labels.system ?? 'System', title: 'Darstellung wie im System', active: 'bg-zinc-300/50 dark:bg-gray-200/10' },
    { value: 'dark', text: labels.dark ?? 'Dunkel', title: 'Dunkle Darstellung', active: 'bg-gray-200/10' },
  ]);

  /** @type {HTMLButtonElement[]} */ const buttons = [];

  function keydown(event, index) {
    const next = rovingIndex(event, index, options.length);
    if (next === -1) return;
    onchange?.(options[next].value);
    buttons[next]?.focus();
  }
</script>

<div
  data-el="mirage/theme-switch"
  role="radiogroup"
  aria-label={label}
  class={['flex h-10 max-w-full items-center rounded-full bg-gray-100/90 p-1 schrift-gross:h-auto schrift-gross:min-h-10 schrift-gross:flex-wrap schrift-gross:rounded-[1.25rem] text-sm ring-1 ring-black/5 dark:bg-black/20 dark:ring-white/10', className]}
>
  {#each options as option, i (option.value)}
    <button
      bind:this={buttons[i]}
      type="button"
      role="radio"
      aria-checked={value === option.value}
      tabindex={value === option.value ? 0 : -1}
      title={option.title}
      class={['rounded-full px-2.5 py-1.5 transition duration-300 ease-in-out', value === option.value && option.active, FOCUS_RING]}
      onclick={() => onchange?.(option.value)}
      onkeydown={(event) => keydown(event, i)}
    >
      {option.text}
    </button>
  {/each}
</div>
