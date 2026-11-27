<script>
  // mirage/range - Regler: Spur 6 px voll gerundet, gefüllter Teil im Hauptakzent Violett, weißer Knopf 16 px
  // mit feinem Ring, der beim Überfahren leicht wächst. Wert rechts neben der Beschriftung.
  /**
   * @type {{
   *   value?: number, min?: number, max?: number, step?: number, id?: string, label?: string, unit?: string,
   *   showValue?: boolean, disabled?: boolean, describedby?: string, format?: (value: number) => string,
   *   class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(50),
    min = 0,
    max = 100,
    step = 1,
    id,
    label,
    unit = '',
    showValue = true,
    disabled = false,
    describedby,
    format = (v) => `${v}${unit ? ` ${unit}` : ''}`,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const inputId = $derived(id ?? `${uid}-range`);
  const pct = $derived(max > min ? ((value - min) / (max - min)) * 100 : 0);
</script>

<div data-el="mirage/range" class={['block w-full', disabled && 'opacity-50', className]}>
  {#if label || showValue}
    <div class="mb-3 flex items-baseline justify-between gap-3">
      {#if label}<label for={inputId} class="text-sm font-medium text-zinc-800 dark:text-white">{label}</label>{/if}
      {#if showValue}<output for={inputId} class="ms-auto text-sm text-zinc-500 tabular-nums dark:text-white/60">{format(value)}</output>{/if}
    </div>
  {/if}
  <input
    type="range"
    id={inputId}
    bind:value
    {min}
    {max}
    {step}
    {disabled}
    aria-describedby={describedby}
    aria-valuetext={format(value)}
    style="--pct: {pct}%"
    class="mirage-range block h-5 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-not-allowed [--range-fill:var(--color-violet-400)] [--range-track:color-mix(in_oklab,var(--color-zinc-800)_10%,transparent)] dark:[--range-track:color-mix(in_oklab,var(--color-white)_10%,transparent)]"
    {...rest}
  />
</div>

<style>
  .mirage-range:focus {
    outline: none;
  }
  .mirage-range::-webkit-slider-runnable-track {
    height: 0.375rem;
    border-radius: 9999px;
    background: linear-gradient(to right, var(--range-fill) var(--pct), var(--range-track) var(--pct));
  }
  .mirage-range::-moz-range-track {
    height: 0.375rem;
    border-radius: 9999px;
    background: var(--range-track);
  }
  .mirage-range::-moz-range-progress {
    height: 0.375rem;
    border-radius: 9999px;
    background: var(--range-fill);
  }
  .mirage-range::-webkit-slider-thumb {
    appearance: none;
    margin-top: -0.3125rem;
    width: 1rem;
    height: 1rem;
    border-radius: 9999px;
    background: #fff;
    box-shadow: 0 1px 3px 0 #0000001a, 0 0 0 1px #0000001a;
    transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  .mirage-range::-moz-range-thumb {
    width: 1rem;
    height: 1rem;
    border: 0;
    border-radius: 9999px;
    background: #fff;
    box-shadow: 0 1px 3px 0 #0000001a, 0 0 0 1px #0000001a;
    transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  .mirage-range:not(:disabled):hover::-webkit-slider-thumb {
    transform: scale(1.1);
  }
  .mirage-range:not(:disabled):hover::-moz-range-thumb {
    transform: scale(1.1);
  }
  .mirage-range:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 2px #fff, 0 0 0 4px color-mix(in oklab, var(--color-violet-400) 70%, transparent);
  }
  .mirage-range:focus-visible::-moz-range-thumb {
    box-shadow: 0 0 0 2px #fff, 0 0 0 4px color-mix(in oklab, var(--color-violet-400) 70%, transparent);
  }
  @media (prefers-reduced-motion: reduce) {
    .mirage-range::-webkit-slider-thumb {
      transition: none;
    }
    .mirage-range::-moz-range-thumb {
      transition: none;
    }
  }
</style>
