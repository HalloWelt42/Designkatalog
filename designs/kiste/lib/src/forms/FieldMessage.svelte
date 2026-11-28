<script>
  // kiste/field-message - die eine Zeile unter einem Feld (B3, C3, r44): Hinweis (leise), Deutung (was das Feld gelesen
  // hat, in Worten, Moos mit Haken), Fehler (Ochsenblut mit Ausrufezeichen, Satz mit Grund und Abhilfe) oder Zähler
  // ("14 von 20 Zeichen", Tabellenziffern). Fehler werden vorgelesen, sobald sie erscheinen (role alert).
  import Icon from '../foundations/Icon.svelte';
  import { MESSAGE_BASE, MESSAGE_TONES, MESSAGE_ICONS } from './classes.js';

  /** @type {{ tone?: 'hint' | 'meaning' | 'error' | 'count', text?: string, id?: string, class?: string, children?: import('svelte').Snippet }} */
  let { tone = 'hint', text, id, class: className = '', children } = $props();

  const icon = $derived(MESSAGE_ICONS[tone]);
</script>

<span data-el="kiste/field-message" {id} role={tone === 'error' ? 'alert' : undefined} class={[MESSAGE_BASE, MESSAGE_TONES[tone], className]}>
  {#if icon}<Icon name={icon} class="mt-[0.2em] shrink-0 text-ki-icon-klein" />{/if}
  <span class="min-w-0 ki-umbruch">{#if children}{@render children()}{:else}{text}{/if}</span>
</span>
