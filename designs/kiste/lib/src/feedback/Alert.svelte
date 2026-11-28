<script>
  // kiste/alert - Hinweis (B12, C17): Symbol links, höchstens zwei Zeilen Text in Schrift klein, fett Gesetztes in
  // Tinte 600. Töne neutral (Papier tief), messing (Warnung: "läuft in 3 Tagen ab", neue Fassung), hilfe, gut, gefahr
  // (Fehler beim Laden); Fläche getönt, Symbol in voller Farbe, Rand neutral --ki-papier-linie (1.15). Eine Kennung,
  // zwei Fassungen nach der eigenen Breite: schmal stehen die Handlungen darunter in eigener Reihe (Handy), ab 36rem
  // Feldbreite rechts in derselben Zeile (Rechner). ondismiss setzt Schließen dazu (CloseButton). role status für
  // Hinweise, alert für Fehler.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { ALERT_BASE, ALERT_TONES, ALERT_ICON_TONES, ALERT_ICONS } from './classes.js';

  /**
   * @type {{ tone?: 'neutral' | 'messing' | 'hilfe' | 'gut' | 'gefahr', icon?: string, title?: string, text?: string,
   *   ondismiss?: () => void, dismissLabel?: string, role?: 'status' | 'alert' | 'note', class?: string,
   *   actions?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { tone = 'neutral', icon, title, text, ondismiss, dismissLabel = 'Hinweis schließen', role, class: className = '', actions, children } = $props();

  const ariaRole = $derived(role === 'note' ? 'note' : (role ?? (tone === 'gefahr' ? 'alert' : 'status')));
</script>

<div data-el="kiste/alert" class={['@container min-w-0', className]}>
  <div role={ariaRole} class={[ALERT_BASE, ALERT_TONES[tone], 'grid-cols-[auto_minmax(0,1fr)_auto] @min-[36rem]:grid-cols-[auto_minmax(0,1fr)_auto_auto] @min-[36rem]:items-center']}>
    <Icon name={icon ?? ALERT_ICONS[tone]} class={['col-start-1 row-start-1 mt-0.5 text-ki-icon-klein @min-[36rem]:mt-0 @min-[36rem]:text-ki-icon', ALERT_ICON_TONES[tone]]} />
    <p class="col-start-2 row-start-1 min-w-0 ki-umbruch [&_strong]:font-semibold [&_strong]:text-ki-tinte">
      {#if title}<strong>{title}</strong>{' '}{/if}{#if children}{@render children()}{:else}{text}{/if}
    </p>
    {#if actions}<span class="col-start-2 row-start-2 flex flex-wrap items-center gap-2 @min-[36rem]:col-start-3 @min-[36rem]:row-start-1 @min-[36rem]:justify-end">{@render actions()}</span>{/if}
    {#if ondismiss}<CloseButton size="sm" label={dismissLabel} onclick={ondismiss} class="col-start-3 row-start-1 -my-1.5 -mr-2 @min-[36rem]:col-start-4" />{/if}
  </div>
</div>
