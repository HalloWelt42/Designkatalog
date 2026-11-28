<script>
  // mirage/button-glow - Leuchtring-Knopf (Vorgabe A7, 3.5, 6.1): Pille mit 2 px Ring, an dem ein Farbbogen umläuft.
  // Ein Quadrat in Knopfbreite (100cqw) mit Kegelverlauf dreht hinter der Innenpille, 3 s je Umdrehung,
  // beim Überfahren 1 s; der Knopf streckt sich (scale-x-105), der Indigo-Schein unten wächst von 1/3 auf 2/3.
  // Bei reduzierter Bewegung steht der Bogen still.

  /**
   * @type {{
   *   href?: string, size?: 'sm' | 'lg', type?: 'button' | 'submit' | 'reset', disabled?: boolean,
   *   class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { href, size = 'sm', type = 'button', disabled = false, class: className = '', children, ...rest } = $props();

  // Kopfleiste px-4 py-2 text-sm, Menü px-6 py-3
  const sizes = { sm: 'px-4 py-2 text-sm', lg: 'px-6 py-3' };
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el="mirage/button-glow"
  href={href && !disabled ? href : undefined}
  type={href ? undefined : type}
  disabled={href ? undefined : disabled}
  aria-disabled={href && disabled ? 'true' : undefined}
  class={[
    // min-w-fit und max-w-full wie bei mirage/button: eine Zeile, solange Platz ist, sonst Umbruch im Knopf
    'group relative z-0 inline-flex max-w-full min-w-fit items-center overflow-hidden rounded-full text-center bg-gray-200 transition duration-200 will-change-transform hover:scale-x-105 dark:bg-slate-800',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-reduce:hover:scale-x-100',
    sizes[size],
    className,
  ]}
  {...rest}
>
  <span class="@container absolute inset-0 flex items-center" aria-hidden="true">
    <span
      class="absolute h-[100cqw] w-[100cqw] scale-110 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#54a2ffb3_0deg,#7d87ffb3_40deg,#ffb96db3_80deg,transparent_110deg,transparent_250deg,#ff667f80_280deg,#ec6cff80_320deg,#54a2ffb3_360deg)] transition duration-300 will-change-transform group-hover:animate-[spin_1s_linear_infinite] motion-reduce:animate-none motion-reduce:group-hover:animate-none dark:bg-[conic-gradient(from_0deg_at_50%_50%,#54a2ffb3_0deg,#7d87ffb3_40deg,#00d5beb3_80deg,transparent_110deg,transparent_250deg,#ff667f80_280deg,#ec6cff80_320deg,#54a2ffb3_360deg)]"
    ></span>
  </span>
  <span class="absolute inset-0.5 rounded-full bg-white dark:bg-slate-950" aria-hidden="true"></span>
  <span
    class="absolute bottom-0 left-1/2 h-1/3 w-4/5 -translate-x-1/2 rounded-full bg-indigo-400/15 opacity-50 blur-md transition-all duration-500 group-hover:h-2/3 group-hover:opacity-100"
    aria-hidden="true"
  ></span>
  <span class="relative font-medium wrap-anywhere">{@render children()}</span>
</svelte:element>
