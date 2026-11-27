<script>
  // mirage/toggle-button - Umschaltknopf mit gedrücktem Zustand (aria-pressed).
  // Ruhe wie der leise Knopf der Vorlage (E5), gedrückt im Hauptakzent: hell violet-300/70 wie die offene
  // Menütaste, dunkel cloud mit violettem Ring.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   pressed?: boolean, icon?: string, iconPressed?: string, size?: 'sm' | 'md', shape?: 'rounded' | 'pill',
   *   disabled?: boolean, controlled?: boolean, role?: string,
   *   onchange?: (pressed: boolean) => void, class?: string, children: import('svelte').Snippet
   * }}
   */
  let {
    pressed = $bindable(false),
    icon,
    iconPressed,
    size = 'md',
    shape = 'rounded',
    disabled = false,
    // controlled: der Knopf ändert seinen Zustand nicht selbst, sondern meldet nur den Wunsch über onchange;
    // der Zustand kommt allein über pressed von außen (für Auswahlgruppen und abgeleitete Werte).
    controlled = false,
    role,
    onchange,
    class: className = '',
    children,
  } = $props();

  const sizes = {
    sm: { box: 'gap-1.5 px-3 py-1.5 text-sm', radius: 'rounded-lg' },
    md: { box: 'gap-2 px-4 py-2 text-sm', radius: 'rounded-xl' },
  };

  function toggle() {
    const next = !pressed;
    if (!controlled) pressed = next;
    onchange?.(next);
  }
</script>

<button
  type="button"
  data-el="mirage/toggle-button"
  {role}
  aria-pressed={role === 'radio' ? undefined : pressed}
  aria-checked={role === 'radio' ? pressed : undefined}
  {disabled}
  onclick={toggle}
  class={[
    'inline-flex items-center font-medium ring-1 transition duration-200 ease-in-out select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night',
    'disabled:cursor-not-allowed disabled:opacity-50',
    pressed
      ? 'bg-violet-300/70 text-gray-900 ring-violet-400/70 hover:bg-violet-300 dark:bg-cloud dark:text-white dark:ring-violet-400/40 dark:hover:bg-cloud/80'
      : 'bg-zinc-800/5 text-zinc-700 ring-transparent hover:bg-zinc-800/10 dark:bg-white/10 dark:text-zinc-300 dark:hover:bg-white/20',
    sizes[size].box,
    shape === 'pill' ? 'rounded-full' : sizes[size].radius,
    className,
  ]}
>
  {#if icon}<Icon name={pressed && iconPressed ? iconPressed : icon} class="text-xs" />{/if}
  {@render children()}
</button>
