<script>
  // kiste/entry-card - Karte eines Eintrags (C14 .r-karte): Behälterkarte (Erscheinungsbild, Name, Zählung, Code) oder
  // Gegenstandskarte (mit Zustand in der Unterzeile, Menge im Fuß, wahlweise Foto über dem Kopf über das Snippet cover,
  // eingepasst auf --ki-papier-tief; photo ohne cover zeigt den Rahmen mit coverLabel). Raster auto-fill ab 13rem kommt von Grid pattern karten. Name 500 und
  // Unterzeile einzeilig gekürzt, Fuß über die volle Breite mit Code links und Menge rechts. Zustände normal, leer
  // (Papier ohne Schatten, Name leise, Bild 55 %), gewaehlt (Tintenfläche, 1.13). Mit href ein Verweis: Hover eine
  // Papierstufe tiefer (1.15), Fokus Messingfläche. Wurzel h-full, Fuß mt-auto: Karten einer Reihe sind gleich hoch.
  import Appearance from './Appearance.svelte';
  import CodeStamp from './CodeStamp.svelte';
  import Amount from './Amount.svelte';
  import Badge from './Badge.svelte';
  import { CARD_BASE, CARD_STATES, ROW_LINK, ROW_HOVER, ROW_FOCUS, IMAGE_FRAME } from './classes.js';

  /**
   * @type {{ name: string, code?: string, amount?: { value: number | string, unit: string }[], sub?: string,
   *   badge?: { tone: 'gut' | 'warn' | 'gefahr' | 'neutral' | 'hilfe', label: string, icon?: string },
   *   icon?: string, tone?: 'keiner' | 'messing' | 'moos' | 'ochsenblut' | 'tinte', state?: 'normal' | 'leer' | 'gewaehlt',
   *   href?: string, class?: string, image?: import('svelte').Snippet, cover?: import('svelte').Snippet, photo?: boolean, coverLabel?: string }}
   */
  let {
    name,
    code,
    amount,
    sub,
    badge,
    icon = 'box',
    tone = 'keiner',
    state = 'normal',
    href,
    class: className = '',
    image,
    cover,
    photo = false,
    coverLabel = 'Noch kein Foto',
  } = $props();

  const onInk = $derived(state === 'gewaehlt');
  const quiet = $derived(onInk ? 'text-ki-auf-tinte' : 'text-ki-tinte-leise');
  const classes = $derived([CARD_BASE, CARD_STATES[state], href && [ROW_LINK, ROW_HOVER[state], ROW_FOCUS[state]], className]);
</script>

{#snippet body()}
  {#if cover || photo}
    <span class={[IMAGE_FRAME, 'aspect-4/3 w-full']}>
      {#if cover}<span class="absolute inset-0 [&_img]:size-full">{@render cover()}</span>{:else}<span class="text-ki-klein text-ki-tinte-leise">{coverLabel}</span>{/if}
    </span>
  {/if}
  <span class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3">
    <Appearance {icon} {tone} {image} dim={state === 'leer'} selected={onInk} {onInk} />
    <span class="grid min-w-0 gap-0.5">
      <span class={['min-w-0 truncate font-medium', state === 'leer' && 'text-ki-tinte-leise']}>{name}</span>
      {#if badge}<Badge tone={badge.tone} icon={badge.icon} label={badge.label} class="max-w-full" />{:else if sub}<span class={['min-w-0 truncate text-ki-klein', quiet]}>{sub}</span>{/if}
    </span>
  </span>
  {#if code || amount}
    <span class="mt-auto flex min-h-6 min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 text-ki-klein">
      {#if code}<CodeStamp {code} />{:else}<span></span>{/if}
      {#if amount}<Amount parts={amount} empty={!amount.length} class={onInk && '[&_b]:text-ki-auf-tinte'} />{/if}
    </span>
  {/if}
{/snippet}

{#if href}
  <a data-el="kiste/entry-card" {href} aria-current={onInk ? 'true' : undefined} class={classes}>{@render body()}</a>
{:else}
  <div data-el="kiste/entry-card" class={classes}>{@render body()}</div>
{/if}
