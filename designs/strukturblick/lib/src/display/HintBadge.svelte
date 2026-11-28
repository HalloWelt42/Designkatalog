<script>
  // strukturblick/hint-badge - Hinweismarke am rechten Rand einer Zeile (Vorgabe A6, C1): feste Bedeutungen mit Ton
  // und Symbol. pattern (erkanntes Muster, Zweitfarbe: "Datum und Zeit"), suggestion (Typvorschlag, Akzent, Erklärung
  // im title), changed ("geändert" mit Stift), valid ("gültig"), stale ("veraltet"), problem (Fehler mit Zahl),
  // target ("Zielwert"). label ersetzt den Vorgabetext.
  import Icon from '../foundations/Icon.svelte';
  import { BADGE_BASE, BADGE_TONES, BADGE_FONTS } from './classes.js';

  /**
   * @type {{ kind?: 'pattern' | 'suggestion' | 'changed' | 'valid' | 'stale' | 'problem' | 'target', label?: string,
   *   title?: string, font?: 'inherit' | 'sans' | 'mono', class?: string }}
   */
  let { kind = 'pattern', label, title, font = 'inherit', class: className = '' } = $props();

  const kinds = {
    pattern: { tone: 'second', icon: null, text: 'Muster' },
    suggestion: { tone: 'accent', icon: null, text: 'Vorschlag' },
    changed: { tone: 'warn', icon: 'pen', text: 'geändert' },
    valid: { tone: 'good', icon: 'check', text: 'gültig' },
    stale: { tone: 'warn', icon: 'clock-rotate-left', text: 'veraltet' },
    problem: { tone: 'error', icon: 'circle-exclamation', text: 'Fehler' },
    target: { tone: 'good', icon: 'bullseye', text: 'Zielwert' },
  };
  const info = $derived(kinds[kind]);
</script>

<span data-el="strukturblick/hint-badge" {title} class={[BADGE_BASE, BADGE_TONES[info.tone], BADGE_FONTS[font], className]}>
  {#if info.icon}<Icon name={info.icon} />{/if}
  {label ?? info.text}
</span>
