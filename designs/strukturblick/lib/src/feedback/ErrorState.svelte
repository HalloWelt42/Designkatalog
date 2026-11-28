<script>
  // strukturblick/error-state - Fehlerzustand einer Ansicht (Vorgabe H5): Satz in Klartext mit Folge ("Das Dokument lässt
  // sich so nicht lesen; der Graph braucht ein lesbares Dokument."), Symbol im Fehlerton, Einzelheiten als Ort in Mono
  // (detail), nächster Schritt als Knopf (Snippet actions). inline steht in der Ansicht, panel als getöntes Feld.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ title?: string, detail?: string, variant?: 'inline' | 'panel', class?: string,
   *   children: import('svelte').Snippet, actions?: import('svelte').Snippet }}
   */
  let { title, detail, variant = 'inline', class: className = '', children, actions } = $props();
</script>

<div
  data-el="strukturblick/error-state"
  role="alert"
  class={['flex flex-col gap-2 text-sb-klein', variant === 'panel' ? 'bg-sb-fehler-weich p-3 text-sb-fehler' : 'p-4 text-sb-text-2', className]}
>
  <p class="m-0 flex items-baseline gap-2">
    <Icon name="circle-xmark" class="shrink-0 text-sb-fehler" />
    <span>{#if title}<strong class="font-semibold text-sb-text-1">{title}</strong>{' '}{/if}{@render children()}</span>
  </p>
  {#if detail}<p class="m-0 pl-6 font-sb-mono text-sb-text-3">{detail}</p>{/if}
  {#if actions}<div class="flex flex-wrap gap-2 pl-6">{@render actions()}</div>{/if}
</div>
