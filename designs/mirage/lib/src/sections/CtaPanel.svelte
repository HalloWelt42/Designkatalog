<script>
  // Aufrufbox am Seitenende (Vorgabe C17).
  // mirage/cta-panel - Fläche gray-100 (dunkel mirage), 40 px Innenabstand, zentriert: Titel 30 px, Text,
  //   zwei Knöpfe (ab sm nebeneinander, je höchstens 224 px). Gleitet beim Hereinrollen 10 px von rechts ein
  //   (0.7 s, easeOut).
  // mirage/cta-panel-tinted - Verlauf Blau zu Cyan (dunkel gray-800 zu gray-900) mit blauer Pille.
  import { reveal } from '../effects/reveal.js';

  /**
   * @typedef {{ label: string, href: string }} Action
   * @type {{
   *   tone?: 'muted' | 'tinted',
   *   title: string,
   *   text?: string,
   *   primary?: Action,
   *   secondary?: Action,
   *   class?: string
   * }}
   */
  let { tone = 'muted', title, text = '', primary, secondary, class: className = '' } = $props();
</script>

{#if tone === 'tinted'}
  <div
    data-el="mirage/cta-panel-tinted"
    class={['rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-8 text-center sm:p-12 dark:from-gray-800 dark:to-gray-900', className]}
    use:reveal={{ x: 10, duration: 0.7, ease: 'easeOut' }}
  >
    <h2 class="text-3xl font-semibold">{title}</h2>
    {#if text}<p class="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">{text}</p>{/if}
    {#if primary}
      <a
        href={primary.href}
        class="mt-6 inline-flex items-center rounded-full border border-transparent bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-gray-900"
      >
        {primary.label}
      </a>
    {/if}
  </div>
{:else}
  <div
    data-el="mirage/cta-panel"
    class={['rounded-2xl bg-gray-100 p-10 text-center dark:bg-mirage', className]}
    use:reveal={{ x: 10, duration: 0.7, ease: 'easeOut' }}
  >
    <h2 class="text-3xl font-semibold">{title}</h2>
    {#if text}<p class="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">{text}</p>{/if}
    {#if primary || secondary}
      <div class="mt-6 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
        {#if primary}
          <div class="w-full max-w-56">
            <a
              href={primary.href}
              class="flex items-center justify-center gap-2.5 rounded-xl bg-zinc-800 px-6 py-4 text-white transition duration-200 hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-indigo-700/80 dark:hover:bg-indigo-900 dark:focus-visible:ring-offset-mirage"
            >
              {primary.label}
            </a>
          </div>
        {/if}
        {#if secondary}
          <div class="w-full max-w-56">
            <a
              href={secondary.href}
              class="flex items-center justify-center gap-2.5 rounded-xl bg-gray-200 px-6 py-4 text-gray-800 transition duration-200 hover:bg-gray-300/80 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-slate-700/30 dark:text-white dark:hover:bg-slate-700/40 dark:focus-visible:ring-offset-mirage"
            >
              {secondary.label}
            </a>
          </div>
        {/if}
      </div>
    {/if}
  </div>
{/if}
