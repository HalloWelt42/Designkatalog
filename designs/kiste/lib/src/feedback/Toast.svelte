<script>
  // kiste/toast - Meldung (B22, C25): bestätigt eine Buchung und bietet Rückgängig. Tintenfläche, Schatten tief,
  // 48 / 44 hoch, Schrift klein, Symbol links, Handlung rechts. tone fehler: Ochsenblut getönt, Symbol Ochsenblut,
  // ohne Rand (1.15). Standzeit (Vorschlag Frage 10): mit Rückgängig 8 s, beim Überfahren oder im Fokus angehalten;
  // Fehler bleiben bis zum Schließen (duration 0). Alle Zeiten sind Eigenschaften. onundo setzt "Rückgängig" als
  // Messing-Knopf, ondismiss das Schließen (auf Tinte onInk). onexpire meldet das Ende der Standzeit. role status,
  // Fehler alert.
  import { onMount } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { TOAST_BASE, TOAST_TONES } from './classes.js';

  /**
   * @type {{ text: string, tone?: 'normal' | 'fehler', icon?: string, undoLabel?: string, onundo?: () => void,
   *   ondismiss?: () => void, onexpire?: () => void, duration?: number, class?: string }}
   */
  let { text, tone = 'normal', icon, undoLabel = 'Rückgängig', onundo, ondismiss, onexpire, duration, class: className = '' } = $props();

  const standzeit = $derived(duration ?? (tone === 'fehler' ? 0 : 8000));
  let rest = $state(0);
  let paused = $state(false);

  onMount(() => {
    if (!standzeit) return;
    rest = standzeit;
    const tick = 100;
    const timer = setInterval(() => {
      if (paused) return;
      rest -= tick;
      if (rest <= 0) {
        clearInterval(timer);
        onexpire?.();
      }
    }, tick);
    return () => clearInterval(timer);
  });
</script>

<div
  data-el="kiste/toast"
  role={tone === 'fehler' ? 'alert' : 'status'}
  class={[TOAST_BASE, TOAST_TONES[tone], className]}
  onpointerenter={() => (paused = true)}
  onpointerleave={() => (paused = false)}
  onfocusin={() => (paused = true)}
  onfocusout={() => (paused = false)}
>
  <Icon name={icon ?? (tone === 'fehler' ? 'circle-exclamation' : 'check')} class={tone === 'fehler' ? 'text-ki-ochsenblut' : ''} />
  <span class="min-w-0 ki-umbruch">{text}</span>
  <span class="flex items-center gap-1">
    {#if onundo}<Button onInk size="sm" onclick={onundo}>{undoLabel}</Button>{/if}
    {#if ondismiss}<CloseButton size="sm" onInk={tone === 'normal'} label="Meldung schließen" onclick={ondismiss} />{/if}
  </span>
</div>
