<script>
  // mirage/placeholder - Platzhalter beim Laden und anstelle von Fotos (Vorgabe 6.2).
  // block: Skelettfläche wie in der Fotowand (bg-gray-300, dunkel slate-900, animate-pulse).
  // text: mehrere Skelettzeilen, die letzte kürzer. circle: runder Platz für Avatare.
  // image: Ersatz für ein Foto als ruhige Verlaufsfläche passend zur Karte (Ton wählbar), ohne Pulsieren.
  /**
   * @type {{
   *   shape?: 'block' | 'text' | 'circle' | 'image',
   *   lines?: number,
   *   tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose',
   *   animate?: boolean,
   *   label?: string,
   *   class?: string
   * }}
   */
  let { shape = 'block', lines = 3, tone = 'gray', animate = true, label = '', class: className = '' } = $props();

  const ids = {
    block: 'mirage/placeholder',
    text: 'mirage/placeholder-text',
    circle: 'mirage/placeholder-avatar',
    image: 'mirage/placeholder-image',
  };

  // Verlauf je Ton (hell zart, dunkel gedämpft), Richtung wie die Kacheln der Vorlage
  const tones = {
    gray: 'from-gray-300 to-gray-100 dark:from-slate-900 dark:to-slate-800',
    violet: 'from-violet-300 to-fuchsia-100 dark:from-violet-950 dark:to-slate-900',
    cyan: 'from-cyan-300 to-cyan-50 dark:from-cyan-950 dark:to-slate-900',
    emerald: 'from-emerald-300 to-emerald-50 dark:from-emerald-950 dark:to-slate-900',
    amber: 'from-amber-300 to-orange-100 dark:from-amber-950 dark:to-slate-900',
    sky: 'from-sky-300 to-indigo-100 dark:from-sky-950 dark:to-slate-900',
    rose: 'from-rose-300 to-pink-100 dark:from-rose-950 dark:to-slate-900',
  };

  const pulse = $derived(animate ? 'motion-safe:animate-pulse' : '');
  const widths = ['w-full', 'w-11/12', 'w-10/12', 'w-full', 'w-9/12'];
</script>

{#if shape === 'text'}
  <div data-el={ids.text} class={['flex flex-col gap-2.5', className]} role="status" aria-label={label || 'Lädt'}>
    {#each Array(lines) as _, i (i)}
      <div class={['h-3 rounded-full bg-gray-300 dark:bg-slate-900', pulse, i === lines - 1 ? 'w-7/12' : widths[i % widths.length]]}></div>
    {/each}
  </div>
{:else if shape === 'circle'}
  <div data-el={ids.circle} class={['size-10 shrink-0 rounded-full bg-gray-300 dark:bg-slate-900', pulse, className]} role="status" aria-label={label || 'Lädt'}></div>
{:else if shape === 'image'}
  <div
    data-el={ids.image}
    class={['relative overflow-hidden bg-gradient-to-br', tones[tone], className]}
    role={label ? 'img' : undefined}
    aria-label={label || undefined}
    aria-hidden={label ? undefined : 'true'}
  >
    <div class="pointer-events-none absolute -top-10 -left-10 size-40 rounded-full bg-white/40 blur-3xl dark:bg-white/5"></div>
  </div>
{:else}
  <div data-el={ids.block} class={['rounded-2xl bg-gray-300 dark:bg-slate-900', pulse, className]} role="status" aria-label={label || 'Lädt'}></div>
{/if}
