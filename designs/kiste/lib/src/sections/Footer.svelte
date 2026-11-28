<script>
  // kiste/footer - Fußzeile einer Webseite (Abschnitt 4, wie .r-seitenfuss): Linie oben in Papierlinie, links das
  // Markenzeichen (navigation/brand) mit einem Satz, daneben Spalten mit Überschrift als Mono-Beschriftung und
  // Verweisen in leiser Tinte (actions/link). Unten eine Zeile mit Rechtehinweis, Leuchte und Fassung in Mono
  // (display/status-light). Spalten nach der eigenen Breite: ab 48rem nebeneinander, ab 28rem zwei je Reihe, sonst
  // untereinander. Rechts unten wahlweise eigene Teile (Snippet aside, etwa ein Themawechsel).
  import Brand from '../navigation/Brand.svelte';
  import Link from '../actions/Link.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import { EYEBROW } from '../foundations/classes.js';

  /**
   * @type {{ columns: { id: string, title: string, links: { label: string, href: string }[] }[], brand?: string,
   *   text?: string, rights?: string, version?: string, status?: 'verbunden' | 'last' | 'getrennt', statusLabel?: string,
   *   class?: string, aside?: import('svelte').Snippet }}
   */
  let { columns, brand = 'Kiste', text, rights, version, status = 'verbunden', statusLabel = 'Dienst erreichbar', class: className = '', aside } = $props();
</script>

<footer data-el="kiste/footer" class={['@container min-w-0 border-t border-ki-papier-linie pt-8 pb-6', className]}>
  <div class="grid min-w-0 gap-8 @min-[48rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)]">
    <div class="grid min-w-0 content-start justify-items-start gap-3">
      <Brand name={brand} />
      {#if text}<p class="m-0 max-w-[40ch] text-ki-klein text-ki-tinte-leise">{text}</p>{/if}
    </div>
    <div class="grid min-w-0 grid-cols-1 gap-6 @min-[28rem]:grid-cols-2 @min-[48rem]:grid-cols-3">
      {#each columns as column (column.id)}
        <nav aria-labelledby="fuss-{column.id}" class="grid min-w-0 content-start gap-1">
          <h2 id="fuss-{column.id}" class={[EYEBROW, 'm-0 pb-1 font-normal tracking-[0.14em]']}>{column.title}</h2>
          <ul class="m-0 grid list-none justify-items-start gap-0.5 p-0">
            {#each column.links as link (link.href + link.label)}
              <li><Link href={link.href} tone="leise">{link.label}</Link></li>
            {/each}
          </ul>
        </nav>
      {/each}
    </div>
  </div>
  <div class="mt-8 flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-ki-papier-linie pt-4 text-ki-klein text-ki-tinte-leise">
    {#if rights}<span>{rights}</span>{/if}
    {#if version}
      <StatusLight state={status} class="font-ki-code whitespace-nowrap"><span title={statusLabel}>{version}</span></StatusLight>
    {/if}
    {#if aside}<div class="ml-auto flex flex-wrap items-center gap-2">{@render aside()}</div>{/if}
  </div>
</footer>
