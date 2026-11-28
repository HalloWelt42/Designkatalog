<script>
  // dateiregie/panel - Tafel mit Kopf (Vorgabe B8): fast weiße Fläche, 1 px Rand, Ecke 6 px, ruhiger Schatten,
  // Innenrand 12 px 16 px, Lücke 12 px. Titel als Etikett mit Symbol (13 px 600 Nebentext), kein Titel in
  // Großschrift; rechts im Kopf Steuerung über das Snippet head (Vorlagenwahl C5), bricht um.
  // Jede Tafel ist Container tafel: Formtabelle und Vorlagenwahl schalten nach ihrer Breite (Lehre 8).
  // tone gefahr: weicher Gefahrgrund, Titel und Symbol in Gefahrfarbe, Rand neutral (Löschbestätigung F3). Wurzel h-full für gleich hohe Reihen.
  import Icon from '../foundations/Icon.svelte';
  import { PANEL, PANEL_PAD, PANEL_HEAD } from './classes.js';

  /**
   * @type {{ title?: string, icon?: string, iconVariant?: 'solid' | 'regular', tone?: 'normal' | 'gefahr',
   *   pad?: 'md' | 'sm', as?: string, label?: string, class?: string,
   *   head?: import('svelte').Snippet, footer?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, icon, iconVariant = 'solid', tone = 'normal', pad = 'md', as = 'section', label, class: className = '', head, footer, children } = $props();
</script>

<svelte:element
  this={as}
  data-el="dateiregie/panel"
  aria-label={label ?? title}
  class={[PANEL[tone], PANEL_PAD[pad], '@container/tafel flex h-full min-w-0 flex-col gap-3', className]}
>
  {#if title || head}
    <div class={PANEL_HEAD}>
      {#if title}
        <span class={['dr-etikett flex items-center gap-2', tone === 'gefahr' && 'text-dr-gefahr']}>
          {#if icon}<Icon name={icon} variant={iconVariant} />{/if}{title}
        </span>
      {/if}
      {#if head}<div class="flex min-w-0 flex-wrap items-center gap-2">{@render head()}</div>{/if}
    </div>
  {/if}
  {@render children()}
  {#if footer}<div class="mt-auto flex flex-wrap items-center gap-2">{@render footer()}</div>{/if}
</svelte:element>
