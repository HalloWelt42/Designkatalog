<script>
  // mirage/nav-cta - Pille mit umlaufendem Farbring (button-glow-conic A7): Ein Kegelverlauf in
  // Knopfbreite dreht sich hinter einer weißen (dunkel Slate-950) Innenpille, sichtbar bleibt nur der 2 px Rand
  // mit einer Lücke von 140 Grad. Unten glimmt Indigo. Hover: breiter, Ring dreht schneller, Schein wächst.
  // Größen: md (Kopfleiste), lg (Menü-Glasblatt).
  import { FOCUS_RING } from '../overlays/classes.js';

  // Mit href ein Verweis, mit onclick (ohne href) ein Knopf; Aussehen gleich.
  /** @type {{ href?: string, onclick?: (event: MouseEvent) => void, size?: 'md' | 'lg', class?: string, children: import('svelte').Snippet }} */
  let { href, onclick, size = 'md', class: className = '', children } = $props();

  const tag = $derived(href === undefined && onclick ? 'button' : 'a');

  const sizes = { md: 'px-4 py-2 text-sm', lg: 'px-6 py-3' };
</script>

<svelte:element
  this={tag}
  data-el="mirage/nav-cta"
  href={tag === 'a' ? (href ?? '#') : undefined}
  type={tag === 'button' ? 'button' : undefined}
  {onclick}
  class={[
    'group relative z-0 inline-flex items-center overflow-hidden rounded-full bg-gray-200 transition duration-200 will-change-transform hover:scale-x-105 dark:bg-slate-800',
    sizes[size],
    FOCUS_RING,
    className,
  ]}
>
  <div class="@container absolute inset-0 flex items-center" aria-hidden="true">
    <div
      class="absolute h-[100cqw] w-[100cqw] scale-110 animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0_at_50%_50%,--alpha(var(--color-blue-400)/70%)_0deg,--alpha(var(--color-indigo-400)/70%)_40deg,--alpha(var(--color-orange-300)/70%)_80deg,transparent_110deg,transparent_250deg,--alpha(var(--color-rose-400)/50%)_280deg,--alpha(var(--color-fuchsia-400)/50%)_320deg,--alpha(var(--color-blue-400)/70%)_360deg)] transition duration-300 will-change-transform group-hover:animate-[spin_1s_linear_infinite] motion-reduce:animate-none motion-reduce:group-hover:animate-none dark:bg-[conic-gradient(from_0_at_50%_50%,--alpha(var(--color-blue-400)/70%)_0deg,--alpha(var(--color-indigo-400)/70%)_40deg,--alpha(var(--color-teal-400)/70%)_80deg,transparent_110deg,transparent_250deg,--alpha(var(--color-rose-400)/50%)_280deg,--alpha(var(--color-fuchsia-400)/50%)_320deg,--alpha(var(--color-blue-400)/70%)_360deg)]"
    ></div>
  </div>
  <div class="absolute inset-0.5 rounded-full bg-white dark:bg-slate-950" aria-hidden="true"></div>
  <div
    class="absolute bottom-0 left-1/2 h-1/3 w-4/5 -translate-x-1/2 rounded-full bg-indigo-400/15 opacity-50 blur-md transition-all duration-500 group-hover:h-2/3 group-hover:opacity-100"
    aria-hidden="true"
  ></div>
  <span class="relative font-medium">{@render children()}</span>
</svelte:element>
