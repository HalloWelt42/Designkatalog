<script>
  // strukturblick/phone-header - Kopf am Telefon (Vorgabe I2): auf der Leistenfläche erhaben, mindestens 52 px.
  // Links Zurück (stiller Symbolknopf, 44 px), dann der Titel in --sb-titel (gekürzt), rechts eine Aktion
  // (Snippet action, etwa Tabelle, Einstellungen oder Plus). Ohne Zurück rückt der Titel 6 px ein.
  // Oben steht der sichere Rand des Geräts.
  import IconButton from '../actions/IconButton.svelte';

  /**
   * @type {{ title: string, backLabel?: string, onback?: () => void, backHref?: string,
   *   action?: import('svelte').Snippet, class?: string }}
   */
  let { title, backLabel = 'Zurück', onback, backHref, action, class: className = '' } = $props();

  const back = $derived(!!(onback || backHref));
</script>

<header data-el="strukturblick/phone-header" class={['relative z-2 bg-sb-leiste pt-[env(safe-area-inset-top)] sb-erhaben-flach', className]}>
  <div class="flex min-h-13 items-center gap-2 px-2">
    {#if back}
      <IconButton icon="chevron-left" label={backLabel} variant="quiet" size="lg" href={backHref} onclick={onback} />
    {/if}
    <!-- lange Titel brechen um (höchstens zwei Zeilen), statt abgeschnitten zu werden -->
    <h1 class={['m-0 min-w-0 flex-1 line-clamp-2 text-sb-titel leading-tight font-semibold hyphens-auto [overflow-wrap:anywhere]', !back && 'pl-1.5']}>{title}</h1>
    {#if action}<div class="flex shrink-0 items-center gap-1">{@render action()}</div>{/if}
  </div>
</header>
