<script>
  // strukturblick/graph-node - Wertkarte im Graph (Vorgabe C7, .an-wk): erhabene Karte mit Schlüssel oder Index in Mono 600,
  // eingelassener Typmarke rechts, darunter der Wert in Typfarbe oder eine Info ("3 Schlüssel"). more zeigt mit einem Plus
  // im Akzent, dass darunter mehr liegt, als die Tiefe zeigt. Zustände: Ruhe, Hover (Zweitfläche), focus (Akzentrahmen
  // mit Lichthof), selected (Creme, Dunkel weicher Akzent), context (Elternknoten eingelassen, Pfeil nach links).
  import Icon from '../foundations/Icon.svelte';
  import { TYPE_TEXT, TYPE_LABEL } from '../foundations/classes.js';
  import { WELL_TAG } from './classes.js';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{ label: string, type: keyof typeof TYPE_LABEL, value?: string, valueType?: keyof typeof TYPE_TEXT, info?: string,
   *   more?: boolean, state?: 'idle' | 'focus' | 'selected' | 'context', title?: string, onclick?: () => void, class?: string }}
   */
  let { label, type, value, valueType, info, more = false, state = 'idle', title, onclick, class: className = '' } = $props();

  const states = {
    idle: 'bg-sb-panel sb-erhaben hover:bg-sb-panel-2',
    focus: 'bg-sb-panel sb-verlauf shadow-[var(--sb-kante),0_0_0_2px_var(--sb-akzent-flaeche),0_0_calc(18px*var(--sb-leuchten))_var(--sb-akzent-flaeche),var(--sb-schatten-ruhig)]',
    selected: 'bg-sb-gewaehlt sb-erhaben',
    context: 'bg-sb-mulde text-sb-text-2 sb-mulde',
  };
</script>

<button
  type="button"
  data-el="strukturblick/graph-node"
  {title}
  {onclick}
  aria-current={state === 'focus' ? 'true' : undefined}
  aria-pressed={state === 'selected'}
  class={[
    'flex min-w-48 max-w-80 cursor-pointer flex-col gap-0.5 border-0 px-3 py-2 text-left text-inherit',
    states[state],
    FOCUS_RING,
    className,
  ]}
>
  <span class="flex w-full items-center gap-2 text-sb-klein">
    <span class="min-w-0 truncate font-sb-mono font-semibold text-sb-typ-schluessel">{label}</span>
    <span class={['ml-auto', WELL_TAG]}>{TYPE_LABEL[type]}</span>
    {#if more}<Icon name="plus" class="text-sb-akzent" label="mehr darunter" />{/if}
  </span>
  {#if value !== undefined}
    <span class={['block w-full truncate font-sb-mono text-sb-gross', TYPE_TEXT[valueType ?? type]]}>{value}</span>
  {/if}
  {#if info}
    <span class="flex w-full items-center gap-2 truncate text-sb-klein text-sb-text-3">
      {#if state === 'context'}<Icon name="chevron-left" />{/if}{info}
    </span>
  {/if}
</button>
