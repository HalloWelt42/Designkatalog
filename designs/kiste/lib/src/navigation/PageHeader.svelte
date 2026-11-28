<script>
  // kiste/page-header - Seitenkopf der Rechner- und Tablet-Hülle (.r-seitenkopf, 3.2): oben die Brotkrumen (crumbs
  // als Snippet, meist Breadcrumb), dann die Titelzeile mit dem Titel (Titelschrift, Rechner 38, Tablet 36, einzeilig
  // gekürzt), rechts den Handlungen (actions) und ganz rechts hinter einer Linie immer Info und Bearbeiten (fixed),
  // darunter die Unterzeile (sub: Code, Pillen, Zahlen mit fetten Werten in --ki-tinte-weich). Beim Bearbeiten
  // ersetzt das Snippet titleField den Titel durch das große Namensfeld (r07). Fassungen über die Containerbreite:
  // ab 44rem eine Zeile, schmaler (Tablet 5.3, große Schrift) rücken die Handlungen in eine zweite Zeile, Info und
  // Bearbeiten bleiben oben rechts. Ohne eigene Fläche: Papier, Linie und Innenrand trägt die Hülle.
  // Kürzen und Umbrechen: breit (ab 36rem Kopfbreite) wird der Titel einzeilig mit Auslassung gekürzt (Vorgabe); schmal
  // (Tablet bei großer Schrift, 5.5) bricht er um, damit nichts verloren geht. wrap lässt lange Titel immer umbrechen
  // (Artikel, Meldungen); der volle Titel steht dann ohne title-Hinweis da.
  /**
   * @type {{ title: string, level?: 1 | 2, wrap?: boolean, class?: string, crumbs?: import('svelte').Snippet, actions?: import('svelte').Snippet,
   *   fixed?: import('svelte').Snippet, sub?: import('svelte').Snippet, titleField?: import('svelte').Snippet }}
   */
  let { title, level = 1, wrap = false, class: className = '', crumbs, actions, fixed, sub, titleField } = $props();

  const TITLE_CUT = 'truncate @max-[36rem]:overflow-visible @max-[36rem]:whitespace-normal @max-[36rem]:[overflow-wrap:break-word] @max-[36rem]:hyphens-auto';
  const TITLE_WRAP = '[overflow-wrap:break-word] hyphens-auto text-balance';
</script>

<header data-el="kiste/page-header" class={['@container grid min-w-0 gap-3', className]}>
  {#if crumbs}<div class="min-w-0">{@render crumbs()}</div>{/if}
  <div class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 @[44rem]:grid-cols-[minmax(0,1fr)_auto_auto]">
    {#if titleField}
      <div class="col-start-1 row-start-1 min-w-0 max-w-[32.5rem]">{@render titleField()}</div>
    {:else}
      <svelte:element this={level === 1 ? 'h1' : 'h2'} class={['col-start-1 row-start-1 min-w-0 text-ki-titel', wrap ? TITLE_WRAP : TITLE_CUT]} title={wrap ? undefined : title}>{title}</svelte:element>
    {/if}
    {#if actions}
      <div class="col-span-2 row-start-2 flex min-w-0 flex-wrap items-center gap-2 @[44rem]:col-span-1 @[44rem]:col-start-2 @[44rem]:row-start-1 @[44rem]:justify-end">
        {@render actions()}
      </div>
    {/if}
    {#if fixed}
      <div class="col-start-2 row-start-1 flex flex-none items-center gap-1 border-l border-ki-papier-linie pl-3 @[44rem]:col-start-3">
        {@render fixed()}
      </div>
    {/if}
  </div>
  {#if sub}
    <div class="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-ki-tinte-leise [&_b]:font-semibold [&_b]:text-ki-tinte-weich">{@render sub()}</div>
  {/if}
</header>
