<script>
  // dateiregie/pricing - Preise (Abschnitt 4, ergänzt): Stufen als Karten (display/card) im Raster in ganzen Teilen, gleich hoch. Je Karte Name als Titel, Etikett, Wert in Chakra Petch 24 px (--dr-kennzahl) mit Einheit,
  // ein Satz, die Merkmale als Liste mit fa-check in --dr-gut (nicht enthalten: Strich, leise) und unten der Knopf
  // in voller Breite. Die empfohlene Stufe trägt keinen Akzentrand: weicher Akzentgrund, Titel in Akzent und das
  // Etikett "Empfohlen" als Schildchen; nur ihr Knopf ist primär. Gesperrte Stufe: Knopf gesperrt, Grund als Satz.
  import Card from '../display/Card.svelte';
  import Badge from '../display/Badge.svelte';
  import Button from '../actions/Button.svelte';
  import List from '../content/List.svelte';
  import { RASTER } from '../layout/classes.js';
  import { teileFuer } from './teilung.js';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ text: string, included?: boolean }} Feature
   * @typedef {{ id: string, name: string, eyebrow?: string, price: string, unit?: string, text?: string,
   *   features: (string | Feature)[], action: string, recommended?: boolean, disabled?: boolean, reason?: string }} Tier
   * @type {{ tiers: Tier[], eyebrow?: string, title?: string, lead?: string, icon?: string, recommendedLabel?: string,
   *   parts?: 1 | 2 | 3 | 4, onchoose?: (tier: Tier) => void, class?: string }}
   */
  let { tiers, eyebrow, title, lead, icon, recommendedLabel = 'Empfohlen', parts, onchoose, class: className = '' } = $props();

  const teile = $derived(parts ?? teileFuer(tiers.length));
  const uid = $props.id();
  const headingId = `stufen-${uid}`;

  /** @param {(string | Feature)[]} features */
  const listed = (features) =>
    features.map((f) => {
      const it = typeof f === 'string' ? { text: f } : f;
      return it.included === false ? { text: it.text, icon: 'minus', tone: /** @type {const} */ ('leise') } : { text: it.text, icon: 'check', tone: /** @type {const} */ ('gut') };
    });
</script>

<section data-el="dateiregie/pricing" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {icon} {title} {lead} id={headingId} />
  <ul class={['m-0 list-none p-0', RASTER[teile]]} style:--dr-spalte-min="15rem">
    {#each tiers as tier (tier.id)}
      {#snippet mark()}<Badge tone="akzent" icon="star" surface>{recommendedLabel}</Badge>{/snippet}
      <li class="min-w-0">
        <Card title={tier.name} eyebrow={tier.eyebrow} selected={tier.recommended} badge={tier.recommended ? mark : undefined}>
          <p class="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span class="dr-zahl text-dr-kennzahl leading-[1.1] font-semibold whitespace-nowrap">{tier.price}</span>
            {#if tier.unit}<span class="text-dr-klein whitespace-nowrap text-dr-text-3">{tier.unit}</span>{/if}
          </p>
          {#if tier.text}<p class="dr-klein">{tier.text}</p>{/if}
          <List variant="symbole" items={listed(tier.features)} class="mt-2" />
          {#snippet footer()}
            <div class="grid w-full gap-1">
              <Button block variant={tier.recommended ? 'primary' : 'standard'} disabled={tier.disabled} onclick={() => onchoose?.(tier)}>{tier.action}</Button>
              {#if tier.disabled && tier.reason}<p class="text-dr-marke text-dr-text-2">{tier.reason}</p>{/if}
            </div>
          {/snippet}
        </Card>
      </li>
    {/each}
  </ul>
</section>
