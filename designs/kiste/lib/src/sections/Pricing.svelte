<script>
  // kiste/pricing - Preise (Abschnitt 4, ergänzt): Stufen nebeneinander im Raster Drei (layout/grid, unter 520 px
  // Feldbreite untereinander), jede Tafel auf Papier weich mit 1 px Papierlinie, alle gleich hoch. Kopf mit Überzeile
  // und Namen, der Wert als Kachelzahl in der Titelschrift mit Einheit, ein Satz, Merkmale mit Haken in Moos oder
  // leisem Strich für "nicht enthalten", unten der Knopf. Die empfohlene Stufe trägt keinen Akzentrand: ihr Grund ist
  // die weiche Messingfläche, oben steht das Schildchen "Empfohlen" (display/badge als volle Messingfläche mit Stern), und ihr Knopf ist der
  // Hauptknopf in Tinte; die anderen haben Standardknöpfe. Gesperrte Stufen nennen ihren Grund. onchoose meldet die Wahl.
  import SectionHead from './SectionHead.svelte';
  import Grid from '../layout/Grid.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import Heading from '../content/Heading.svelte';
  import Badge from '../display/Badge.svelte';
  import Button from '../actions/Button.svelte';
  import Icon from '../foundations/Icon.svelte';

  /**
   * @typedef {{ id: string, name: string, eyebrow?: string, value: string, unit?: string, text?: string,
   *   features: (string | { text: string, included?: boolean })[], action: string, recommended?: boolean,
   *   disabled?: boolean, reason?: string }} Tier
   * @type {{ tiers: Tier[], title?: string, eyebrow?: string, lead?: string, align?: 'start' | 'center',
   *   recommendedLabel?: string, onchoose?: (tier: Tier) => void, class?: string }}
   */
  let { tiers, title, eyebrow, lead, align = 'start', recommendedLabel = 'Empfohlen', onchoose, class: className = '' } = $props();

  const TIER = 'flex h-full min-w-0 flex-col gap-4 rounded-ki-2 border border-ki-papier-linie p-5 shadow-ki-hub';
  const GROUND = { normal: 'bg-ki-papier-weich', empfohlen: 'bg-ki-messing-flaeche' };

  /** @param {string | { text: string, included?: boolean }} f */
  const feature = (f) => (typeof f === 'string' ? { text: f, included: true } : { included: true, ...f });
</script>

<section data-el="kiste/pricing" aria-label={title ?? 'Stufen'} class={['grid min-w-0 gap-6', className]}>
  {#if title}<SectionHead {title} {eyebrow} {lead} {align} />{/if}
  <Grid pattern="drei" as="ul" class="m-0 list-none p-0">
    {#each tiers as tier (tier.id)}
      <li class="min-w-0">
        <article aria-labelledby="stufe-{tier.id}" class={[TIER, GROUND[tier.recommended ? 'empfohlen' : 'normal']]}>
          <div class="flex min-w-0 flex-wrap items-start justify-between gap-2">
            <div class="grid min-w-0 gap-1">
              {#if tier.eyebrow}<Eyebrow>{tier.eyebrow}</Eyebrow>{/if}
              <Heading level={3} look={3} id="stufe-{tier.id}">{tier.name}</Heading>
            </div>
            {#if tier.recommended}<Badge tone="messing-voll">{recommendedLabel}</Badge>{/if}
          </div>
          <p class="m-0 flex flex-wrap items-baseline gap-x-2">
            <span class="ki-titelschrift ki-zahl text-ki-zahl leading-none whitespace-nowrap">{tier.value}</span>
            {#if tier.unit}<span class="text-ki-klein text-ki-tinte-leise">{tier.unit}</span>{/if}
          </p>
          {#if tier.text}<p class="m-0 text-ki-klein text-ki-tinte-weich">{tier.text}</p>{/if}
          <ul class="m-0 grid list-none gap-2 border-t border-dashed border-ki-papier-linie p-0 pt-4">
            {#each tier.features.map(feature) as f, i (i)}
              <li class={['grid grid-cols-[1.25rem_minmax(0,1fr)] items-baseline gap-2 text-ki-klein', f.included ? 'text-ki-tinte' : 'text-ki-tinte-leise']}>
                <Icon name={f.included ? 'check' : 'minus'} class={f.included ? 'text-ki-moos' : 'text-ki-tinte-blass'} />
                <span class="min-w-0 ki-umbruch">{f.text}{#if !f.included}<span class="ki-nur-vorleser"> (nicht enthalten)</span>{/if}</span>
              </li>
            {/each}
          </ul>
          <div class="mt-auto grid gap-2 pt-2">
            <Button variant={tier.recommended ? 'primary' : 'standard'} block disabled={tier.disabled} reason={tier.reason} onclick={() => onchoose?.(tier)}>{tier.action}</Button>
          </div>
        </article>
      </li>
    {/each}
  </Grid>
</section>
