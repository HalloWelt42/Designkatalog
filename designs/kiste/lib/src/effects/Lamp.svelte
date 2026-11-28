<script>
  // kiste/lamp - Leuchtfläche (Abschnitt 4, Ersatz des Leuchtens ohne Ring und Schein): ein Block, der "an" ist, zeigt
  // es mit der Leuchte (display/status-light) vorn und der getönten Messingfläche als Grund, Titel in Messingschrift
  // 600; aus steht die Leuchte leise auf Papier weich. tone moos für "gut, läuft" (Moosfläche, Leuchte verbunden).
  // Der Rand bleibt 1 px Papierlinie, der Schatten neutral. state ist der Vorlesertext der Leuchte.
  import StatusLight from '../display/StatusLight.svelte';

  /**
   * @type {{ on?: boolean, tone?: 'messing' | 'moos', title?: string, state?: string, as?: string, class?: string,
   *   children?: import('svelte').Snippet }}
   */
  let { on = true, tone = 'messing', title, state, as = 'div', class: className = '', children } = $props();

  const GROUND = { messing: 'bg-ki-messing-flaeche', moos: 'bg-ki-moos-flaeche' };
  const TITLE = { messing: 'text-ki-messing-schrift', moos: 'text-ki-moos' };
  const LIGHT = { messing: 'last', moos: 'verbunden' };
  const spoken = $derived(state ?? (on ? 'an' : 'aus'));
</script>

<svelte:element
  this={as}
  data-el="kiste/lamp"
  class={['grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 rounded-ki-2 border border-ki-papier-linie p-4 shadow-ki-hub', on ? GROUND[tone] : 'bg-ki-papier-weich', className]}
>
  <StatusLight state={on ? LIGHT[tone] : 'getrennt'} label={spoken} class="translate-y-[-0.1em]" />
  <div class="grid min-w-0 gap-1">
    {#if title}<p class={['m-0 font-semibold', on ? TITLE[tone] : 'text-ki-tinte-weich']}>{title}</p>{/if}
    {#if children}<div class="min-w-0 text-ki-klein text-ki-tinte-weich">{@render children()}</div>{/if}
  </div>
</svelte:element>
