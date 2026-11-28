<script>
  // dateiregie/alert - Hinweis (Vorgabe A10): drei Spalten Symbol, Text, Knopf; ohne Knopf bleibt die dritte Spalte
  // leer. Kein Rand. Töne info (Grund --dr-info-weich), fehler, warn und gut; das Symbol trägt die volle Farbe.
  // Statt des Symbols eine Leuchte (led), etwa für den Zustand der Leitstelle. title setzt einen fetten Satz davor.
  // action nimmt einen kleinen Knopf ("Verwerfen", "Prüfen"); ondismiss zeigt ein stilles Schließen.
  // live macht den Hinweis zur Ansage (fehler: role alert, sonst role status).
  import Icon from '../foundations/Icon.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { ALERT_BASE, ALERT_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'info' | 'fehler' | 'warn' | 'gut', icon?: string, led?: 'gut' | 'warn' | 'fehler' | 'info' | 'aus',
   *   title?: string, live?: boolean, ondismiss?: () => void, dismissLabel?: string, class?: string,
   *   action?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { tone = 'info', icon, led, title, live = false, ondismiss, dismissLabel = 'Hinweis schließen', class: className = '', action, children } = $props();

  const t = $derived(ALERT_TONES[tone]);
  const role = $derived(live ? (tone === 'fehler' ? 'alert' : 'status') : undefined);
</script>

<div data-el="dateiregie/alert" {role} class={[ALERT_BASE, t.surface, className]}>
  {#if led}<StatusLight tone={led} />{:else}<Icon name={icon ?? t.glyph} class={t.icon} />{/if}
  <span class="min-w-0 dr-umbruch">{#if title}<strong class="font-semibold">{title}</strong>{' '}{/if}{@render children()}</span>
  {#if action || ondismiss}
    <span class="flex items-center gap-1">
      {@render action?.()}
      {#if ondismiss}<CloseButton size="sm" label={dismissLabel} onclick={ondismiss} />{/if}
    </span>
  {:else}
    <span></span>
  {/if}
</div>
