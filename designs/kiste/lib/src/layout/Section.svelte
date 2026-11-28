<script>
  // kiste/section - Abschnitt (.h-abschnitt, .r-abschnitt): Kopf mit Titel links in der Titelschrift (titel-2, 500)
  // und rechts Zählung (Mono winzig, Großbuchstaben, gesperrt) oder Handlungen; darunter 1 px --ki-papier-linie.
  // Am Rechner ist der Kopf mindestens so hoch wie ein Knopf (34). Inhalt im Raster mit 12 px Lücke, ohne Fläche.
  import { EYEBROW } from '../foundations/classes.js';

  /**
   * @type {{ title: string, count?: string, level?: 2 | 3, id?: string, as?: string, class?: string,
   *   actions?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, count, level = 2, id, as = 'section', class: className = '', actions, children } = $props();

  const uid = $props.id();
  const headingId = $derived(id ?? `abschnitt-${uid}`);
</script>

<svelte:element this={as} data-el="kiste/section" aria-labelledby={headingId} class={['grid min-w-0 grid-cols-1 content-start gap-3', className]}>
  <div class="flex min-h-ki-abschnitt-kopf flex-wrap items-center justify-between gap-3 border-b border-ki-papier-linie pb-2">
    <svelte:element this={`h${level}`} id={headingId} class="min-w-0 text-ki-titel-2 font-medium">{title}</svelte:element>
    {#if count || actions}
      <div class="flex flex-wrap items-center gap-2">
        {#if count}<span class={[EYEBROW, 'whitespace-nowrap']}>{count}</span>{/if}
        {@render actions?.()}
      </div>
    {/if}
  </div>
  {@render children()}
</svelte:element>
