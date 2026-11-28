<script>
  // dateiregie/instruction - Anweisung an die Leitstelle (Vorgabe C6): Textbereich mindestens 88 px (5,5rem) in 16 px,
  // darunter "Umsetzen" als Standardknopf (nicht primär: die Leitstelle ist die zweite Option), darunter die
  // Verstanden-Zeile (Snippet understood, Bauteil der Gruppe feedback). Umsetzen ist gesperrt ohne Text, ohne bereite
  // Leitstelle oder während einer Arbeit; der Grund steht als Satz neben dem Knopf. Während der Anfrage wird der Knopf
  // zu "Abbrechen" und das Feld ist gesperrt. Tastatur: Befehl oder Strg mit Enter setzt um, Escape bricht ab.
  import Button from '../actions/Button.svelte';
  import Textarea from './Textarea.svelte';
  import { SMALL } from '../foundations/classes.js';

  /**
   * @type {{
   *   value?: string, label?: string, placeholder?: string, ready?: boolean, notReadyReason?: string, running?: boolean,
   *   busy?: boolean, busyReason?: string, onsubmit?: (text: string) => void, oncancel?: () => void,
   *   understood?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    label = 'Anweisung an die Leitstelle',
    placeholder = 'Zum Beispiel: alle E-Books mit Anna im Namen, außer Entwürfe',
    ready = true,
    notReadyReason = 'Die Leitstelle ist nicht bereit.',
    running = false,
    busy = false,
    busyReason = 'Erst die laufende Arbeit abwarten.',
    onsubmit,
    oncancel,
    understood,
    class: className = '',
  } = $props();

  const reason = $derived(running ? '' : !ready ? notReadyReason : busy ? busyReason : !value.trim() ? 'Erst eine Anweisung schreiben.' : '');

  function submit() {
    if (!reason && !running) onsubmit?.(value.trim());
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      submit();
    } else if (event.key === 'Escape' && running) {
      event.preventDefault();
      oncancel?.();
    }
  }
</script>

<div data-el="dateiregie/instruction" class={['grid min-w-0 gap-2', className]}>
  <Textarea bind:value rows={4} aria-label={label} {placeholder} disabled={running} {onkeydown} class="min-h-[5.5rem]" />
  <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
    {#if running}
      <Button icon="xmark" onclick={() => oncancel?.()} title="Anfrage abbrechen (Esc)">Abbrechen</Button>
      <span class={SMALL} role="status">Die Leitstelle setzt um ...</span>
    {:else}
      <Button icon="wand-magic-sparkles" disabled={!!reason} onclick={submit} title="Anweisung umsetzen (Befehl oder Strg mit Enter)">Umsetzen</Button>
      {#if reason}<span class={[SMALL, 'text-dr-marke']}>{reason}</span>{/if}
    {/if}
  </div>
  {@render understood?.()}
</div>
