<script>
  // strukturblick/form-card - Formular als Karte (H8 Zugangsseite): erhabene Karte höchstens 440 px breit, Innenrand
  // 24 px, Lücke 12 px; Kopf in Seitentitelgröße mit Akzentsymbol, darunter ein leiser Satz, dann die Felder mit
  // Beschriftung darüber (Snippet children), die Fehlerzeile (Snippet error) und die Aktionen (Snippet actions, meist
  // ein Primärknopf über die volle Breite). Ein echtes form: Enter in einem Feld sendet ab (onsubmit).
  import Icon from '../foundations/Icon.svelte';
  import { SURFACE } from '../foundations/classes.js';

  /**
   * @type {{
   *   title: string, icon?: string, lead?: string, onsubmit?: (event: SubmitEvent) => void, class?: string,
   *   children: import('svelte').Snippet, error?: import('svelte').Snippet, actions?: import('svelte').Snippet,
   *   [key: string]: any
   * }}
   */
  let { title, icon, lead, onsubmit, class: className = '', children, error, actions, ...rest } = $props();

  const uid = $props.id();
</script>

<form
  data-el="strukturblick/form-card"
  novalidate
  aria-labelledby="{uid}-titel"
  onsubmit={(event) => {
    event.preventDefault();
    onsubmit?.(event);
  }}
  class={['flex w-full max-w-[27.5rem] min-w-0 flex-col gap-3 p-6', SURFACE.raised, className]}
  {...rest}
>
  <div class="flex flex-col gap-1">
    <h2 id="{uid}-titel" class="m-0 flex items-center gap-2 text-sb-seitentitel leading-tight font-semibold">
      {#if icon}<Icon name={icon} class="text-sb-akzent" />{/if}{title}
    </h2>
    {#if lead}<p class="m-0 text-sb-klein text-sb-text-3">{lead}</p>{/if}
  </div>
  {@render children()}
  {@render error?.()}
  {#if actions}<div class="mt-1 flex flex-col gap-2">{@render actions()}</div>{/if}
</form>
