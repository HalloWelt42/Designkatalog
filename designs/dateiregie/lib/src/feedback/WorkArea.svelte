<script>
  // dateiregie/work - Laufende Arbeit (Vorgabe H3): immer nur eine Arbeit zugleich. Solange sie läuft, ist der Inhalt
  // gesperrt (inert, Deckkraft 0,5) und die Statuszeile zeigt Text, Laufzeit ab 2 s ("seit 9 s", "seit 1 min 5 s"),
  // die Lage (status) oder nach fallbackAfter Sekunden ohne Lage den Satz fallback, dazu den Balken (value bestimmt,
  // sonst unbestimmt) und, wenn abbrechbar, Abbrechen in Gefahrfarbe; Esc bricht ebenso ab. In Ruhe zeigt die
  // Statuszeile Pfad und Version. Abbruch und Fehler meldet der Aufrufer als Meldung.
  import { onDestroy } from 'svelte';
  import StatusBar from './StatusBar.svelte';
  import { laufzeitText } from './laufzeit.js';

  /**
   * @type {{ active?: boolean, text?: string, status?: string, fallback?: string, fallbackAfter?: number,
   *   value?: number | null, cancellable?: boolean, oncancel?: () => void, path?: string, version?: string,
   *   startedAt?: number, class?: string, children: import('svelte').Snippet }}
   */
  let {
    active = false,
    text = '',
    status = '',
    fallback = '',
    fallbackAfter = 8,
    value = null,
    cancellable = false,
    oncancel,
    path = '',
    version,
    startedAt,
    class: className = '',
    children,
  } = $props();

  let now = $state(Date.now());
  let begin = $state(Date.now());
  /** @type {ReturnType<typeof setInterval> | undefined} */
  let timer;

  $effect(() => {
    if (active) {
      begin = startedAt ?? Date.now();
      now = Date.now();
      timer = setInterval(() => (now = Date.now()), 1000);
      return () => clearInterval(timer);
    }
  });
  onDestroy(() => clearInterval(timer));

  const seconds = $derived((now - begin) / 1000);
  const lage = $derived(status || (fallback && seconds >= fallbackAfter ? fallback : ''));
  const line = $derived([text, laufzeitText(seconds)].filter(Boolean).join(', ') + (text ? '.' : '') + (lage ? ` ${lage}` : ''));

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (active && cancellable && event.key === 'Escape' && !event.defaultPrevented) oncancel?.();
  }
</script>

<svelte:window {onkeydown} />

<div data-el="dateiregie/work" aria-busy={active} class={['grid min-w-0 gap-3', className]}>
  <div inert={active} class={['min-w-0', active && 'opacity-50']}>{@render children()}</div>
  <StatusBar {path} {version} work={active ? { text: line, value, cancellable } : null} {oncancel} />
</div>
