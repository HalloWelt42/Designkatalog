<script>
  // dateiregie/understood - Verstanden-Zeile (Vorgabe A11): zeigt sichtbar, was die Leitstelle verstanden und gesetzt
  // hat ("Felder gesetzt."). Haken in Gut, Text 14 px Nebentext auf gemeinsamer Grundlinie. tone warn zeigt
  // "Keine Regel möglich" mit Hand in Warnfarbe. Die Zeile verschwindet beim Aufrufer, sobald man von Hand ändert.
  import Icon from '../foundations/Icon.svelte';
  import { UNDERSTOOD } from './classes.js';

  /** @type {{ tone?: 'gut' | 'warn', icon?: string, class?: string, children: import('svelte').Snippet }} */
  let { tone = 'gut', icon, class: className = '', children } = $props();

  const icons = { gut: 'circle-check', warn: 'triangle-exclamation' };
  const colors = { gut: 'text-dr-gut', warn: 'text-dr-warn' };
</script>

<p data-el="dateiregie/understood" role="status" class={[UNDERSTOOD, className]}>
  <Icon name={icon ?? icons[tone]} class={colors[tone]} /><span class="min-w-0 dr-umbruch">{@render children()}</span>
</p>
