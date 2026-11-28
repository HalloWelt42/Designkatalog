<script>
  // dateiregie/switch - Schalter (Abschnitt 4 switch): Schiene 2rem x 1.125rem mit Ecke 4 px (keine Pille),
  // aus: --dr-flaeche-2 mit 1,5 px Rand --dr-rand-stark, Knopf 0.75rem in --dr-rand-stark links;
  // an: Schiene --dr-akzent, Knopf --dr-auf-akzent rechts. Ohne Bewegung. Beschriftung wie A5, ganze Fläche klickbar,
  // Fokus färbt die Beschriftung und hellt die Schiene; gesperrt leise. Rolle switch am Haken (Leertaste schaltet).
  import { CHOICE_LABEL, HELP } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, disabled?: boolean, label?: string, help?: string, onchange?: (checked: boolean) => void,
   *   class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { checked = $bindable(false), disabled = false, label, help, onchange, class: className = '', children, ...rest } = $props();
  const uid = $props.id();
</script>

<span data-el="dateiregie/switch" class={['inline-grid gap-0.5', className]}>
  <label class={[CHOICE_LABEL, 'whitespace-nowrap']}>
    <input
      type="checkbox"
      role="switch"
      bind:checked
      {disabled}
      aria-label={children ? undefined : label}
      aria-describedby={help ? `${uid}-hilfe` : undefined}
      onchange={() => onchange?.(checked)}
      class="peer dr-nur-vorleser"
      {...rest}
    />
    <span
      aria-hidden="true"
      class="relative inline-block h-[1.125rem] w-8 flex-none rounded-dr-r2 border-[1.5px] border-dr-rand-stark bg-dr-flaeche-2 peer-checked:border-transparent peer-checked:bg-dr-akzent peer-focus-visible:bg-dr-akzent-weich peer-checked:peer-focus-visible:bg-dr-akzent-fokus peer-disabled:opacity-50 after:absolute after:top-[1.5px] after:left-[1.5px] after:size-3 after:rounded-dr-r1 after:bg-dr-rand-stark after:content-[''] peer-checked:after:left-[calc(100%-0.75rem-1.5px)] peer-checked:after:bg-dr-auf-akzent"
    ></span>
    {#if children}<span>{@render children()}</span>{/if}
  </label>
  {#if help}<span id="{uid}-hilfe" class={[HELP, 'pl-[2.5rem]']}>{help}</span>{/if}
</span>
