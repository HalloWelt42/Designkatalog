<script>
  // strukturblick/pricing - Preise (Abschnitt 4, ergänzt): Stufen als Karten im Raster der Galerie. Je Karte der Name als
  // Etikett, der Wert in Mono --kennzahl mit Einheit, eine Beschreibung, die Merkmale als Liste mit Haken in --gut
  // (nicht enthalten: Strich, leise) und unten der Knopf (actions). Die empfohlene Stufe trägt den Akzentrahmen mit
  // Schein und eine Marke, ihr Knopf ist primär. Gesperrte Stufe: Knopf gesperrt, Hinweis darunter. Karten gleich hoch.
  import Card from '../display/Card.svelte';
  import Badge from '../display/Badge.svelte';
  import Button from '../actions/Button.svelte';
  import List from '../content/List.svelte';
  import Grid from '../layout/Grid.svelte';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ text: string, included?: boolean }} Feature
   * @typedef {{ id: string, name: string, icon?: string, price: string, unit?: string, text?: string, features: (string | Feature)[],
   *   action: string, href?: string, recommended?: boolean, disabled?: boolean, note?: string }} Tier
   * @type {{ tiers: Tier[], eyebrow?: string, title?: string, lead?: string, icon?: string, recommendedLabel?: string,
   *   min?: 16 | 20 | 24, onchoose?: (tier: Tier) => void, class?: string }}
   */
  let { tiers, eyebrow, title, lead, icon, recommendedLabel = 'Empfohlen', min = 20, onchoose, class: className = '' } = $props();

  const uid = $props.id();
  const headingId = `stufen-${uid}`;

  const listed = (features) =>
    features.map((f) => {
      const it = typeof f === 'string' ? { text: f } : f;
      return it.included === false ? { text: it.text, icon: 'minus', tone: 'muted' } : { text: it.text, icon: 'check', tone: 'good' };
    });
</script>

<section data-el="strukturblick/pricing" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {title} {lead} {icon} id={headingId} />
  <Grid {min} gap={3} as="ul" class="m-0 list-none p-0">
    {#each tiers as tier (tier.id)}
      {#snippet mark()}<Badge icon="star">{recommendedLabel}</Badge>{/snippet}
      <li class="min-w-0">
        <Card as="article" title={tier.name} icon={tier.icon} selected={tier.recommended} aside={tier.recommended ? mark : undefined}>
          <p class="m-0 flex flex-wrap items-baseline gap-x-2">
            <span class="font-sb-mono text-sb-kennzahl leading-[1.1] font-semibold whitespace-nowrap tabular-nums">{tier.price}</span>
            {#if tier.unit}<span class="text-sb-klein text-sb-text-3">{tier.unit}</span>{/if}
          </p>
          {#if tier.text}<p class="m-0 mt-2 text-sb-klein text-sb-text-2">{tier.text}</p>{/if}
          <List variant="status" items={listed(tier.features)} class="mt-3" />
          {#snippet footer()}
            <Button
              variant={tier.recommended ? 'primary' : 'standard'}
              block
              href={tier.href}
              disabled={tier.disabled}
              onclick={onchoose ? () => onchoose(tier) : undefined}
            >
              {tier.action}
            </Button>
            {#if tier.note}<p class="m-0 w-full text-sb-klein text-sb-text-3">{tier.note}</p>{/if}
          {/snippet}
        </Card>
      </li>
    {/each}
  </Grid>
</section>
