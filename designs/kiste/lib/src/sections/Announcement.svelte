<script>
  // kiste/announcement - Ankündigungsband (3.1 .h-band.fassung, am Rechner über dem Inhalt): das Band aus feedback
  // (kiste/banner) über die volle Breite, Ton fassung (Messingfläche, fa-arrows-rotate) für Neues, neutral, hilfe
  // oder gefahr. Dahinter ein Verweis mit Chevron (actions/icon-link) und wahlweise Schließen (actions/close-button).
  // Ohne farbigen Rand; die Höhe folgt der Größenleiter (Telefon 44, Rechner 28).
  import Banner from '../feedback/Banner.svelte';
  import Link from '../actions/Link.svelte';
  import CloseButton from '../actions/CloseButton.svelte';

  /**
   * @type {{ text: string, tone?: 'fassung' | 'neutral' | 'hilfe' | 'gefahr', icon?: string, href?: string,
   *   linkLabel?: string, ondismiss?: () => void, dismissLabel?: string, class?: string }}
   */
  let { text, tone = 'fassung', icon, href, linkLabel = 'Mehr erfahren', ondismiss, dismissLabel = 'Ankündigung schließen', class: className = '' } = $props();
</script>

<div data-el="kiste/announcement" class={['min-w-0', className]}>
  <Banner {tone} {icon} {text}>
    {#snippet action()}
      {#if href}<Link {href} iconRight="chevron-right" class="whitespace-nowrap">{linkLabel}</Link>{/if}
      {#if ondismiss}<CloseButton size="sm" label={dismissLabel} onclick={ondismiss} />{/if}
    {/snippet}
  </Banner>
</div>
