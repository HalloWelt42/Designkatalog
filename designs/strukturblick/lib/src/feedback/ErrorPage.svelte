<script>
  // strukturblick/error-page - Fehlerseite (Abschnitt 4, ergänzt, Aufbau der Startanzeige H6): Vollfläche im Seitengrund,
  // mittig eine erhabene Karte von höchstens 30rem, Titel in --titel mit Warndreieck im Fehlerton, Satz mit Folge, Band im
  // weichen Fehlerton mit Einzelheiten in Mono, darunter "Neu laden" (Primär) und "Zur Übersicht". code nennt die Kennung
  // des Fehlers groß in Mono. Knöpfe über das Snippet actions austauschbar.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';

  /**
   * @type {{ title: string, code?: string, details?: string, onreload?: () => void, home?: string, fill?: boolean,
   *   class?: string, children: import('svelte').Snippet, actions?: import('svelte').Snippet }}
   */
  let { title, code, details, onreload, home, fill = true, class: className = '', children, actions } = $props();

  const uid = $props.id();
</script>

<div data-el="strukturblick/error-page" class={['grid place-items-center bg-sb-seite px-4 py-10', fill && 'min-h-[30rem]', className]}>
  <section class="w-[min(30rem,100%)] bg-sb-panel p-6 sb-erhaben" aria-labelledby={`${uid}-titel`}>
    {#if code}<p class="m-0 mb-2 font-sb-mono text-sb-kennzahl leading-none font-semibold text-sb-text-3">{code}</p>{/if}
    <h1 id={`${uid}-titel`} class="m-0 flex items-center gap-3 text-sb-titel font-semibold">
      <Icon name="triangle-exclamation" class="text-sb-fehler" />{title}
    </h1>
    <p class="mt-3 mb-0 text-sb-klein text-sb-text-2">{@render children()}</p>
    {#if details}<p class="mt-3 mb-0 bg-sb-fehler-weich px-3 py-2 font-sb-mono text-sb-klein text-sb-fehler [overflow-wrap:anywhere]">{details}</p>{/if}
    <div class="mt-4 flex flex-wrap gap-2">
      {#if actions}
        {@render actions()}
      {:else}
        <Button variant="primary" icon="rotate" onclick={onreload ?? (() => location.reload())}>Neu laden</Button>
        <Button icon="house" href={home ?? './'}>Zur Übersicht</Button>
      {/if}
    </div>
  </section>
</div>
