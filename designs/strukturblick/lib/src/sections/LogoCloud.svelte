<script>
  // strukturblick/logo-cloud - Logoband (Abschnitt 4, ergänzt): Reihe eingelassener Kacheln gleicher Höhe (doppelte
  // Knopfhöhe), Zeichen einfarbig im leisen Text, beim Überfahren im Haupttext. Ohne eigenes Zeichen steht ein neutraler
  // Platzhalter aus Symbol und Name; echte Zeichen kommen über das Snippet logo. Mit href ist die Kachel ein Verweis.
  // Spalten nach Breite des eigenen Felds: 2, ab 32rem 3, ab 48rem 6.
  import Icon from '../foundations/Icon.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import Grid from '../layout/Grid.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @typedef {{ label: string, icon?: string, href?: string }} Item
   * @type {{ items: Item[], title?: string, class?: string, logo?: import('svelte').Snippet<[Item, number]> }}
   */
  let { items, title, class: className = '', logo } = $props();
</script>

<section data-el="strukturblick/logo-cloud" aria-label={title ?? 'Zeichen'} class={['min-w-0', className]}>
  {#if title}<Eyebrow as="h2" class="mb-3">{title}</Eyebrow>{/if}
  <Grid cols={{ base: 2, '@lg': 3, '@3xl': 6 }} gap={2} as="ul" class="m-0 list-none p-0">
    {#each items as it, i (it.label)}
      <li class="min-w-0">
        <svelte:element
          this={it.href ? 'a' : 'div'}
          href={it.href}
          title={it.label}
          class={[
            'flex h-[calc(var(--sb-knopf-hoehe)*2)] min-w-0 items-center justify-center gap-2 bg-sb-mulde px-3 text-sb-text-3 no-underline sb-mulde hover:text-sb-text-1',
            it.href && FOCUS_RING,
          ]}
        >
          {#if logo}
            {@render logo(it, i)}
          {:else}
            <Icon name={it.icon ?? 'cube'} class="shrink-0 text-sb-titel" />
            <span class="min-w-0 truncate text-sb-gross font-semibold tracking-[0.02em]">{it.label}</span>
          {/if}
        </svelte:element>
      </li>
    {/each}
  </Grid>
</section>
