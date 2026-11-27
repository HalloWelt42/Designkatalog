<script>
  // mirage/footer - Fußleiste aller Seiten (A12): links Marke, Symbol-Links und Newsletter-Taste, rechts
  // Linkspalten (die erste lang, ab sm in Spalten zu fünf Zeilen), darunter die Rauten-Trennlinie und die
  // Zeile mit rechtlichen Links und Hinweis. Beim Hineinscrollen blenden die Teile gestaffelt ein
  // (Vorgabe 3.7), bei reduzierter Bewegung stehen sie sofort.
  import FooterColumn from './FooterColumn.svelte';
  import FooterDivider from './FooterDivider.svelte';
  import FooterLegalLink from './FooterLegalLink.svelte';
  import FooterNewsletter from './FooterNewsletter.svelte';
  import FooterSocialLink from './FooterSocialLink.svelte';
  import { reveal, revealEase } from './reveal.js';

  /**
   * @typedef {{ label: string, href?: string, badge?: string }} FooterLink
   * @type {{
   *   columns?: Array<{ title: string, links: FooterLink[] }>,
   *   social?: Array<{ href?: string, label: string, icon: string }>,
   *   legal?: Array<{ href?: string, label: string }>,
   *   note?: string,
   *   newsletterLabel?: string,
   *   onnewsletter?: () => void,
   *   heading?: string,
   *   animate?: boolean,
   *   brand?: import('svelte').Snippet,
   *   newsletter?: import('svelte').Snippet
   * }}
   */
  let {
    columns = [],
    social = [],
    legal = [],
    note = '',
    newsletterLabel = 'Newsletter',
    onnewsletter,
    heading = 'Fußleiste',
    animate = true,
    brand,
    newsletter,
  } = $props();

  const uid = $props.id();
  const [first, ...rest] = $derived(columns);
</script>

<footer data-el="mirage/footer" class="mx-auto max-w-5xl px-5 pt-20 pb-5 xl:max-w-7xl 2xl:max-w-360" aria-labelledby="{uid}-heading">
  <h2 id="{uid}-heading" class="sr-only">{heading}</h2>
  <div class="flex flex-col flex-wrap gap-x-6 gap-y-4 xl:flex-row xl:items-end xl:justify-between">
    <div class="flex flex-col items-center gap-6 xl:items-start">
      {#if brand}
        <div use:reveal={{ x: -10, easing: revealEase.circOut, enabled: animate }}>
          <div class="transition duration-200 will-change-transform hover:scale-[1.02]">{@render brand()}</div>
        </div>
      {/if}
      {#if social.length}
        <nav
          class="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          aria-label="Soziale Netzwerke"
          use:reveal={{ y: 10, easing: revealEase.backOut, stagger: 0.1, children: true, enabled: animate }}
        >
          {#each social as item (item.label)}
            <div><FooterSocialLink {...item} /></div>
          {/each}
        </nav>
      {/if}
      {#if newsletter}
        <div use:reveal={{ y: -10, easing: revealEase.circOut, enabled: animate }}>
          <FooterNewsletter label={newsletterLabel} onclick={onnewsletter}>{@render newsletter()}</FooterNewsletter>
        </div>
      {/if}
    </div>
    {#if columns.length}
      <nav
        class="grid w-full grid-cols-2 gap-x-5 gap-y-3 sm:w-auto xl:gap-x-10"
        aria-label="Weitere Seiten"
        use:reveal={{ x: -10, easing: revealEase.backOut, stagger: 0.1, children: true, enabled: animate }}
      >
        <FooterColumn title={first.title} links={first.links} wide />
        {#if rest.length}
          <div class="flex flex-col gap-4 sm:flex-row sm:gap-10">
            {#each rest as column (column.title)}
              <FooterColumn title={column.title} links={column.links} />
            {/each}
          </div>
        {/if}
      </nav>
    {/if}
  </div>
  <div use:reveal={{ x: 5, easing: revealEase.power1Out, enabled: animate }}>
    <FooterDivider />
  </div>
  <section
    class="flex flex-col flex-wrap items-center gap-x-5 gap-y-3 text-center text-sm text-gray-500 md:flex-row md:justify-between md:text-left xl:gap-x-10 dark:text-gray-400/80"
  >
    {#if legal.length}
      <div class="flex flex-col flex-wrap items-center gap-2 md:flex-row" use:reveal={{ x: -10, easing: revealEase.circOut, enabled: animate }}>
        {#each legal as item, i (item.label)}
          {#if i > 0}<div class="hidden h-3 w-0.5 bg-gray-300 md:block dark:bg-seam" role="presentation"></div>{/if}
          <FooterLegalLink href={item.href}>{item.label}</FooterLegalLink>
        {/each}
      </div>
    {/if}
    {#if note}
      <div use:reveal={{ x: 10, easing: revealEase.circOut, enabled: animate }}>{note}</div>
    {/if}
  </section>
</footer>
