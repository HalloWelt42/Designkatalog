<script>
  // mirage/glow-ring - Leuchtring: hinter einer Innenfläche dreht sich ein Kegelverlauf, sichtbar bleibt ein
  // 2 px Rand mit umlaufendem Farbbogen (Blau, Indigo, Orange, Lücke 140 Grad, Rose, Fuchsia), unten glimmt
  // ein Indigo-Schein (Vorgabe A7). 3 s je Umdrehung, beim Überfahren 1 s, der Schein wächst.
  // shape="pill" wie der Knopf der Kopfleiste, shape="card" für rechteckige Flächen.
  /**
   * @type {{
   *   as?: string,
   *   shape?: 'pill' | 'card',
   *   class?: string,
   *   children: import('svelte').Snippet,
   *   [key: string]: unknown
   * }}
   */
  let { as = 'div', shape = 'pill', class: className = '', children, ...rest } = $props();

  const pill = $derived(shape === 'pill');
</script>

<svelte:element
  this={as}
  data-el="mirage/glow-ring"
  class={[
    'group relative z-0 inline-flex items-center overflow-hidden transition duration-200 will-change-transform focus-visible:ring-2 focus-visible:ring-indigo-400/60 focus-visible:outline-none',
    pill ? 'rounded-full bg-gray-200 hover:scale-x-105 dark:bg-slate-800' : 'rounded-2xl bg-gray-200 dark:bg-slate-800',
    className,
  ]}
  {...rest}
>
  <div class={['absolute inset-0 flex items-center justify-center', pill ? '@container' : '[container-type:size]']}>
    <div
      class={[
        'glow-ring-conic absolute scale-110 transition duration-300 will-change-transform motion-safe:animate-[spin_3s_linear_infinite] motion-safe:group-hover:animate-[spin_1s_linear_infinite]',
        pill ? 'h-[100cqw] w-[100cqw]' : 'h-[150cqmax] w-[150cqmax]',
      ]}
    ></div>
  </div>
  <div class={['absolute inset-0.5 bg-white dark:bg-slate-950', pill ? 'rounded-full' : 'rounded-[calc(var(--radius-2xl)-2px)]']}></div>
  <div
    class="absolute bottom-0 left-1/2 h-1/3 w-4/5 -translate-x-1/2 rounded-full bg-indigo-400/15 opacity-50 blur-md transition-all duration-500 group-hover:h-2/3 group-hover:opacity-100"
  ></div>
  <span class="relative">{@render children()}</span>
</svelte:element>

<style>
  /* Kegelverlauf der Vorlage (aufgelöste Werte aus Vorgabe A7) */
  .glow-ring-conic {
    background-image: conic-gradient(
      from 0deg at 50% 50%,
      #54a2ffb3 0deg,
      #7d87ffb3 40deg,
      #ffb96db3 80deg,
      transparent 110deg,
      transparent 250deg,
      #ff667f80 280deg,
      #ec6cff80 320deg,
      #54a2ffb3 360deg
    );
  }
  :global(.dark) .glow-ring-conic {
    background-image: conic-gradient(
      from 0deg at 50% 50%,
      #54a2ffb3 0deg,
      #7d87ffb3 40deg,
      #00d5beb3 80deg,
      transparent 110deg,
      transparent 250deg,
      #ff667f80 280deg,
      #ec6cff80 320deg,
      #54a2ffb3 360deg
    );
  }
</style>
