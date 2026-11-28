<script>
  // kiste/feature-grid - Funktionsraster (Abschnitt 4: .r-karten mit .r-flaeche): über dem Raster wahlweise der
  // Abschnittskopf (section-head), darunter Flächen (display/panel) mit dem Erscheinungsbild (display/appearance:
  // Symbol im Farbton), Titel in der Titelschrift Stufe 3 und einem Satz. Raster ab min (Vorschlag 16rem) je Spalte,
  // so viele wie passen (layout/grid); alle Flächen einer Reihe gleich hoch, ein Verweis (href) sitzt im Fuß.
  import SectionHead from './SectionHead.svelte';
  import Grid from '../layout/Grid.svelte';
  import Panel from '../display/Panel.svelte';
  import Appearance from '../display/Appearance.svelte';
  import Heading from '../content/Heading.svelte';
  import Link from '../actions/Link.svelte';

  /**
   * @typedef {{ id: string, title: string, text: string, icon: string, tone?: 'keiner' | 'messing' | 'moos' | 'ochsenblut' | 'tinte',
   *   href?: string, linkLabel?: string }} Feature
   * @type {{ items: Feature[], title?: string, eyebrow?: string, lead?: string, align?: 'start' | 'center',
   *   min?: 12 | 13 | 16 | 20, class?: string }}
   */
  let { items, title, eyebrow, lead, align = 'start', min = 16, class: className = '' } = $props();
</script>

{#snippet body(/** @type {Feature} */ feature)}
  <Appearance icon={feature.icon} tone={feature.tone ?? 'messing'} />
  <Heading level={3} look={3}>{feature.title}</Heading>
  <p class="m-0 text-ki-klein text-ki-tinte-weich">{feature.text}</p>
{/snippet}

<section data-el="kiste/feature-grid" aria-label={title ?? 'Funktionen'} class={['grid min-w-0 gap-6', className]}>
  {#if title}<SectionHead {title} {eyebrow} {lead} {align} />{/if}
  <Grid {min} gap={3} as="ul" class="m-0 list-none p-0">
    {#each items as feature (feature.id)}
      <li class="min-w-0">
        {#if feature.href}
          <Panel as="article">
            {@render body(feature)}
            {#snippet footer()}<Link href={feature.href} iconRight="chevron-right">{feature.linkLabel ?? 'Mehr dazu'}</Link>{/snippet}
          </Panel>
        {:else}
          <Panel as="article">{@render body(feature)}</Panel>
        {/if}
      </li>
    {/each}
  </Grid>
</section>
