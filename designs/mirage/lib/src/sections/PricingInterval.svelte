<script>
  // mirage/pricing-interval - Umschalter Monat/Jahr (Vorgabe E6): Pille gray-100 (dunkel mirage) mit zwei
  // Tasten, die gewählte weiß mit Schatten (dunkel zinc-700), die andere gedämpft. An der Jahrestaste hängt
  // eine kleine grüne Spar-Marke. Bedienung als Optionsgruppe: Pfeiltasten wechseln, Tab springt hinein.
  // Bei großer Schrift (Variante schrift-gross) brechen die Tasten in eine weitere Zeile um.
  /**
   * @type {{
   *   value?: 'month' | 'year',
   *   labels?: { month: string, year: string },
   *   saving?: string,
   *   label?: string,
   *   onchange?: (value: 'month' | 'year') => void
   * }}
   */
  let {
    value = $bindable('month'),
    labels = { month: 'Monatlich', year: 'Jährlich' },
    saving = '',
    label = 'Abrechnungszeitraum',
    onchange,
  } = $props();

  /** @type {Array<'month' | 'year'>} */
  const options = ['month', 'year'];
  /** @type {Record<string, HTMLButtonElement>} */
  const buttons = {};

  function select(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  function onkeydown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 'month' : event.key === 'End' ? 'year' : value === 'month' ? 'year' : 'month';
    select(next);
    buttons[next]?.focus();
  }
</script>

<div
  data-el="mirage/pricing-interval"
  class="inline-flex max-w-full items-center gap-1 rounded-full bg-gray-100 p-1 schrift-gross:flex-wrap schrift-gross:rounded-[1.75rem] dark:bg-mirage"
  role="radiogroup"
  aria-label={label}
  tabindex="-1"
  {onkeydown}
>
  {#each options as option (option)}
    <button
      type="button"
      bind:this={buttons[option]}
      role="radio"
      aria-checked={value === option}
      tabindex={value === option ? 0 : -1}
      onclick={() => select(option)}
      class={[
        'relative rounded-full px-5 py-2 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:outline-none',
        value === option
          ? 'bg-white text-black shadow-sm dark:bg-zinc-700 dark:text-white'
          : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300',
      ]}
    >
      {labels[option]}
      {#if option === 'year' && saving}
        <span
          class="absolute -top-2.5 -right-2 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
        >
          {saving}
        </span>
      {/if}
    </button>
  {/each}
</div>
