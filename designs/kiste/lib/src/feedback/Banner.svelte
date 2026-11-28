<script>
  // kiste/banner - Band (3.1 .h-band, am Rechner Hinweis über dem Inhalt): Zustand der Verbindung oder neue Fassung,
  // direkt unter dem Kopf über die volle Breite, mindestens 44 / 28 hoch, Linie unten, Schrift klein. Töne neutral
  // (getrennt: fa-plug-circle-xmark), fassung (Messingfläche, fa-arrows-rotate), hilfe (Info-Modus), gefahr. Rechts
  // eine Handlung (Snippet action, etwa "Jetzt versuchen"). Ohne farbigen Rand (1.15). role status.
  import Icon from '../foundations/Icon.svelte';
  import { BANNER_BASE, BANNER_TONES, ALERT_ICON_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'neutral' | 'fassung' | 'hilfe' | 'gefahr', icon?: string, text?: string, class?: string,
   *   action?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { tone = 'neutral', icon, text, class: className = '', action, children } = $props();

  const icons = { neutral: 'plug-circle-xmark', fassung: 'arrows-rotate', hilfe: 'circle-info', gefahr: 'triangle-exclamation' };
  const iconTone = { neutral: ALERT_ICON_TONES.neutral, fassung: ALERT_ICON_TONES.messing, hilfe: ALERT_ICON_TONES.hilfe, gefahr: ALERT_ICON_TONES.gefahr };
</script>

<div data-el="kiste/banner" role="status" class={[BANNER_BASE, BANNER_TONES[tone], className]}>
  <Icon name={icon ?? icons[tone]} class={['text-ki-icon-klein', iconTone[tone]]} />
  <p class="min-w-0 ki-umbruch">{#if children}{@render children()}{:else}{text}{/if}</p>
  <span class="flex items-center gap-2">{@render action?.()}</span>
</div>
