<script>
  // mirage/gradient-text - Verlaufsschrift: Farbverlauf als Textfüllung (bg-clip-text text-transparent).
  // Töne der Vorlage: ink (Verlaufstitel, dunkel weiß), blue und purple (zweite Titelzeile), spotlight
  // (Werbeblock), sky (Vergleich), emerald (Kurs), cyan und violet (Plattform-Tasten).
  /**
   * @type {{
   *   tone?: 'ink' | 'blue' | 'purple' | 'spotlight' | 'sky' | 'emerald' | 'cyan' | 'violet',
   *   as?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { tone = 'ink', as = 'span', class: className = '', children } = $props();

  const tones = {
    ink: 'bg-gradient-to-br from-zinc-900 to-zinc-500 dark:from-white',
    blue: 'bg-gradient-to-br from-blue-600 to-cyan-400 dark:bg-gradient-to-t',
    purple: 'bg-gradient-to-br from-purple-600 to-purple-300 dark:bg-gradient-to-t',
    spotlight: 'bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-400',
    sky: 'bg-gradient-to-r from-sky-400 to-blue-500',
    emerald: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    cyan: 'bg-gradient-to-br from-white to-cyan-300',
    violet: 'bg-gradient-to-br from-white to-violet-300',
  };
</script>

<svelte:element this={as} data-el="mirage/gradient-text" class={['bg-clip-text text-transparent', tones[tone], className]}>
  {@render children()}
</svelte:element>
