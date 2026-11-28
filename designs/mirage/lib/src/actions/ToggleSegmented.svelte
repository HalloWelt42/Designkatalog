<script>
  // mirage/toggle-segmented - Umschalter mit zwei oder mehr Teilen (Vorlage E6, Monat/Jahr): graue Pille,
  // die gewählte Taste weiß mit Schatten, dunkel zinc-700. Optional eine kleine Spar-Marke an der Taste.
  // Tastatur: Pfeile wechseln die Wahl, nur die gewählte Taste liegt in der Tab-Folge.
  // Bei großer Schrift (Variante schrift-gross) brechen die Teile in eine weitere Zeile um.

  /**
   * @typedef {{ value: string, label: string, badge?: string, disabled?: boolean }} Option
   * @type {{ options: Option[], value?: string, label?: string, onchange?: (value: string) => void, class?: string }}
   */
  let { options, value = $bindable(options[0]?.value), label, onchange, class: className = '' } = $props();

  /** @type {HTMLButtonElement[]} */
  const buttons = [];

  /** @param {string} next */
  function select(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    const target = enabled[(pos + step + enabled.length) % enabled.length];
    select(options[target].value);
    buttons[target]?.focus();
  }
</script>

<div
  data-el="mirage/toggle-segmented"
  role="radiogroup"
  aria-label={label}
  class={['inline-flex max-w-full items-center gap-1 rounded-full bg-gray-100 p-1 schrift-gross:flex-wrap schrift-gross:rounded-[1.75rem] dark:bg-mirage', className]}
>
  {#each options as option, i (option.value)}
    {@const active = option.value === value}
    <button
      bind:this={buttons[i]}
      type="button"
      role="radio"
      aria-checked={active}
      tabindex={active ? 0 : -1}
      disabled={option.disabled}
      onclick={() => select(option.value)}
      onkeydown={(e) => onkeydown(e, i)}
      class={[
        'relative rounded-full px-5 py-2 text-sm font-medium transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
        'disabled:cursor-not-allowed disabled:opacity-50',
        active ? 'bg-white text-black shadow-sm dark:bg-zinc-700 dark:text-white' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300',
      ]}
    >
      {option.label}
      {#if option.badge}
        <span
          class="absolute -top-2.5 -right-2 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
        >
          {option.badge}
        </span>
      {/if}
    </button>
  {/each}
</div>
