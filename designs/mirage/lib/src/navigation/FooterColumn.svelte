<script>
  // mirage/footer-column - Linkspalte der Fußleiste (A12): Titel mittelfett, darunter kleine graue Links,
  // die beim Überfahren dunkler werden und 4 px nach rechts gleiten; optional Neu-Marke.
  // wide verteilt lange Listen ab sm in Spalten zu je fünf Zeilen.
  import { FOCUS_RING } from '../overlays/classes.js';

  /**
   * @typedef {{ label: string, href?: string, badge?: string }} FooterLink
   * @type {{ title: string, links: FooterLink[], wide?: boolean }}
   */
  let { title, links, wide = false } = $props();

  const uid = $props.id();
</script>

<section data-el="mirage/footer-column" class="flex flex-col items-start gap-1" aria-labelledby="{uid}-title">
  <h3 id="{uid}-title" class="font-medium">{title}</h3>
  <ul class={['text-sm text-gray-500 dark:text-gray-400', wide ? 'grid gap-x-6 sm:auto-cols-fr sm:grid-flow-col sm:grid-rows-5' : '']}>
    {#each links as link (link.label)}
      <li>
        <a
          href={link.href ?? '#'}
          class={['inline-block rounded px-px py-1.5 transition duration-300 will-change-transform hover:translate-x-1 hover:text-gray-700 dark:hover:text-gray-300', FOCUS_RING]}
        >
          {#if link.badge}
            <span class="inline-flex items-center gap-1.5">
              {link.label}
              <span class="rounded-full bg-emerald-500 px-1.5 py-px text-[10px] leading-tight font-bold text-white">{link.badge}</span>
            </span>
          {:else}
            {link.label}
          {/if}
        </a>
      </li>
    {/each}
  </ul>
</section>
