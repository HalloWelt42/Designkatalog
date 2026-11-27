<script>
  // mirage/nav-pill - einfacher Link in der Kopfleiste (A5): graue Pille, beim Überfahren kräftiger,
  // dunkel mit feinem Innenring. Aktive Seite in der Offen-Farbe der Dropdown-Taste (violett, dunkel Cloud).
  // desktopOnly blendet die Pille wie in der Vorlage erst ab lg ein (darunter steht der Link im Menü).
  import { FOCUS_RING, PILL_IDLE, PILL_OPEN, PILL_RING } from '../overlays/classes.js';

  /**
   * @type {{ href?: string, active?: boolean, disabled?: boolean, desktopOnly?: boolean, class?: string, children: import('svelte').Snippet }}
   */
  let { href = '#', active = false, disabled = false, desktopOnly = false, class: className = '', children } = $props();
</script>

<a
  data-el="mirage/nav-pill"
  href={disabled ? undefined : href}
  aria-current={active ? 'page' : undefined}
  aria-disabled={disabled || undefined}
  class={[
    'items-center rounded-full px-3 py-2 text-sm transition duration-200',
    desktopOnly ? 'hidden lg:inline-flex' : 'inline-flex',
    disabled ? 'pointer-events-none bg-zinc-200/60 opacity-50 dark:bg-slate-950/30' : active ? PILL_OPEN : PILL_IDLE,
    PILL_RING,
    FOCUS_RING,
    className,
  ]}
>
  {@render children()}
</a>
