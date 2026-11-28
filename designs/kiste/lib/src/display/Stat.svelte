<script>
  // kiste/stat - Kennzahl-Kachel (B11, C16): eine Zahl, ein Wort, führt zur Liste. Zahl oben in der Titelschrift
  // (34 / 32 px), Wort unten (klein 500 mit Symbol). Telefon mindestens 96 hoch mit 12 px Innenrand, Rechner 108 mit 16.
  // tone warn ("bald fällig", Ersatz 1.15): Rand neutral, Fläche --ki-warn-flaeche, Zahl und Wort in --ki-warn 600.
  // Mit href ein Verweis, mit onclick ein Knopf: Hover eine Papierstufe tiefer, Fokus Messingfläche. Wurzel h-full,
  // damit Kacheln einer Reihe gleich hoch sind (Lehre 9). Die Zahl bricht nie um.
  import Icon from '../foundations/Icon.svelte';
  import { STAT_BASE, STAT_TONES, STAT_LINK, STAT_NUMBER, STAT_WORD, STAT_WORD_TONES } from './classes.js';

  /**
   * @type {{ value: number | string, label: string, icon?: string, tone?: 'normal' | 'warn', href?: string,
   *   onclick?: (event: MouseEvent) => void, class?: string }}
   */
  let { value, label, icon, tone = 'normal', href, onclick, class: className = '' } = $props();

  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

{#snippet inner()}
  <span class={[STAT_NUMBER, 'whitespace-nowrap', tone === 'warn' && 'font-semibold']}>{text}</span>
  <span class={[STAT_WORD, STAT_WORD_TONES[tone]]}>{#if icon}<Icon name={icon} />{/if}{label}</span>
{/snippet}

{#if href}
  <a data-el="kiste/stat" {href} class={[STAT_BASE, STAT_TONES[tone], STAT_LINK, className]}>{@render inner()}</a>
{:else if onclick}
  <button type="button" data-el="kiste/stat" {onclick} class={[STAT_BASE, STAT_TONES[tone], STAT_LINK, className]}>{@render inner()}</button>
{:else}
  <div data-el="kiste/stat" class={[STAT_BASE, STAT_TONES[tone], className]}>{@render inner()}</div>
{/if}
