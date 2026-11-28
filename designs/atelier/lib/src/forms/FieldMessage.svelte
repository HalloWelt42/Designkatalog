<script>
  // atelier/field-message - Meldung am Feld (G7 .at-fehlerzeile, Prüfung): 11 px mit Symbol, Grund im Klartext mit
  // Folge ("Nur Zahlen von 1 bis 8000; der Export braucht eine Breite"). Töne fehler (--at-gefahr,
  // fa-triangle-exclamation), warn, hinweis (leise) und gut. Fehler werden Vorlesern sofort gemeldet (role alert),
  // die anderen höflich (role status). Das Feld selbst tönt seinen Grund, nie sein Rand.
  import Icon from '../foundations/Icon.svelte';
  import { MESSAGE_BASE, MESSAGE_TONES, MESSAGE_ICONS } from './classes.js';

  /** @type {{ id?: string, tone?: 'fehler' | 'warn' | 'hinweis' | 'gut', text?: string, class?: string, children?: import('svelte').Snippet }} */
  let { id, tone = 'fehler', text, class: className = '', children } = $props();
</script>

<p data-el="atelier/field-message" {id} role={tone === 'fehler' ? 'alert' : 'status'} class={[MESSAGE_BASE, MESSAGE_TONES[tone], className]}>
  <Icon name={MESSAGE_ICONS[tone]} class="mt-[0.1em] shrink-0" />
  <span class="min-w-0">{#if children}{@render children()}{:else}{text}{/if}</span>
</p>
