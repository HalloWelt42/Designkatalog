<script>
  // atelier/kbd - Tastenkürzel (A13): je Taste eine Kappe (mindestens 20 x 20 px, Rand --at-rand-stark, Ecke 4 px,
  // --at-feld, Schrift --at-text-2), Lücke 3 px. Umschalt als Symbol fa-arrow-up, Rücktaste fa-delete-left, Wahl und
  // Befehl als Zeichen ⌥ und ⌘. keys ist ein Kürzel wie "⇧⌘N" oder eine Liste ["⌥", "⌘", "+"]. Vorleser hören die
  // Tasten ausgeschrieben ("Umschalttaste plus Befehlstaste plus N"). variant text ist die dichte Form der Menüzeile
  // (.taste, Chakra Petch 11,5 px leise) ohne Kappen.
  import Icon from '../foundations/Icon.svelte';
  import { SHORTCUT } from '../foundations/classes.js';
  import { KEYCAP } from './classes.js';

  /** @type {{ keys: string | string[], variant?: 'kappe' | 'text', class?: string }} */
  let { keys, variant = 'kappe', class: className = '' } = $props();

  const MODIFIERS = ['⇧', '⌘', '⌥', '⌃'];
  const NAMES = {
    '⇧': 'Umschalttaste',
    '⌘': 'Befehlstaste',
    '⌥': 'Wahltaste',
    '⌃': 'Steuerungstaste',
    '⌫': 'Rücktaste',
    '↩': 'Eingabetaste',
    '⎋': 'Esc',
    '+': 'Plus',
    '-': 'Minus',
    '←': 'Pfeil links',
    '→': 'Pfeil rechts',
    '↑': 'Pfeil hoch',
    '↓': 'Pfeil runter',
    '/': 'Schrägstrich',
  };
  const ICONS = { '⇧': 'arrow-up', '⌫': 'delete-left' };

  /** "⇧⌘N" zu ["⇧", "⌘", "N"]: Zeichen der Sondertasten einzeln, der Rest ist eine Taste ("F10", "Entf", "+") */
  function split(k) {
    if (Array.isArray(k)) return k;
    const out = [];
    let i = 0;
    while (i < k.length && MODIFIERS.includes(k[i])) out.push(k[i++]);
    if (i < k.length) out.push(k.slice(i));
    return out;
  }

  const parts = $derived(split(keys));
  const spoken = $derived(parts.map((p) => NAMES[p] ?? p).join(' plus '));
</script>

{#if variant === 'text'}
  <kbd data-el="atelier/kbd" aria-label={spoken} class={[SHORTCUT, className]}>{parts.join('')}</kbd>
{:else}
  <kbd data-el="atelier/kbd" aria-label={spoken} class={['inline-flex items-center gap-at-l3 whitespace-nowrap', className]}>
    {#each parts as part, i (i)}
      <kbd class={KEYCAP} aria-hidden="true">
        {#if ICONS[part]}<Icon name={ICONS[part]} class="text-[0.85em]" />{:else}{part}{/if}
      </kbd>
    {/each}
  </kbd>
{/if}
