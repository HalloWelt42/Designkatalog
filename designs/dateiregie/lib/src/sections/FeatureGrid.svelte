<script>
  // dateiregie/feature-grid - Funktionsraster (Abschnitt 4, ergänzt): Tafeln (B8) im Raster mit Mindestbreite 16rem
  // in ganzen Teilen (vier, zwei, eins oder drei, eins; nie 3 + 1), alle Tafeln einer Reihe gleich hoch (Lehre 9). Je Tafel ein Symbol 24 px in der
  // Farbe einer Dateiart (art) oder der Ordnerfarbe, Titel 16 px 700, ein Satz 14 px Nebentext; unten wahlweise ein
  // Verweis mit Symbol (href, linkLabel). Darüber der Kopf des Abschnitts.
  import Panel from '../display/Panel.svelte';
  import Icon from '../foundations/Icon.svelte';
  import IconLink from '../actions/IconLink.svelte';
  import { RASTER } from '../layout/classes.js';
  import { teileFuer } from './teilung.js';
  import SectionHead from './SectionHead.svelte';
  import { ART_TEXT } from '../foundations/arten.js';

  /**
   * @typedef {{ id: string, title: string, text: string, icon: string, art?: import('../foundations/arten.js').Art,
   *   href?: string, linkLabel?: string }} Feature
   * @type {{ features: Feature[], eyebrow?: string, title?: string, lead?: string, icon?: string, parts?: 1 | 2 | 3 | 4,
   *   class?: string }}
   */
  let { features, eyebrow, title, lead, icon, parts, class: className = '' } = $props();

  const teile = $derived(parts ?? teileFuer(features.length));

  const uid = $props.id();
  const headingId = `funktionen-${uid}`;
</script>

<section data-el="dateiregie/feature-grid" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {icon} {title} {lead} id={headingId} />
  <ul class={['m-0 list-none p-0', RASTER[teile]]} style:--dr-spalte-min="13rem">
    {#each features as f (f.id)}
      <li class="min-w-0">
        <Panel as="article" label={f.title}>
          <span data-art={f.art} class={['text-[1.5rem] leading-none', f.art ? ART_TEXT : 'text-dr-ordner']}><Icon name={f.icon} /></span>
          <div class="grid gap-1">
            <h3 class="text-dr-gross font-bold dr-umbruch">{f.title}</h3>
            <p class="dr-klein">{f.text}</p>
          </div>
          {#if f.href}<div class="mt-auto"><IconLink href={f.href} class="text-dr-klein">{f.linkLabel ?? 'Mehr dazu'}</IconLink></div>{/if}
        </Panel>
      </li>
    {/each}
  </ul>
</section>
