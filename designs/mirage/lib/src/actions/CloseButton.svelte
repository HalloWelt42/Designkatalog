<script>
  // mirage/close-button - Schließen-Taste aus dem Modal der Vorlage (A13): graues Kreuz, beim Überfahren
  // leichte Fläche und dunklere Farbe. Als Teil von Dialogen, Meldungen und Dateilisten.

  /** @type {{ label?: string, size?: 'sm' | 'md', disabled?: boolean, class?: string, [key: string]: any }} */
  let { label = 'Schließen', size = 'md', disabled = false, class: className = '', ...rest } = $props();

  const sizes = {
    sm: { box: 'p-1.5 rounded-md', icon: 'size-2.5' },
    md: { box: 'p-2 rounded-lg', icon: 'size-3' },
  };
</script>

<button
  type="button"
  data-el="mirage/close-button"
  aria-label={label}
  title={label}
  {disabled}
  class={[
    'inline-grid shrink-0 place-items-center text-gray-400 transition duration-200 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-white/5 dark:hover:text-gray-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
    'disabled:cursor-not-allowed disabled:opacity-50',
    sizes[size].box,
    className,
  ]}
  {...rest}
>
  <svg class={sizes[size].icon} viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
  </svg>
</button>
