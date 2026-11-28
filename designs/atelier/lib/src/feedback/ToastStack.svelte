<script>
  // atelier/toast-stack - Meldungsleiste (G8): stapelt Meldungen unten rechts über der Statuszeile (12 px vom Rand,
  // 36 px vom unteren Rand), die neueste unten, Lücke 6 px, Ebene 85, ohne Bewegung. Erfolg und Leitstelle
  // verschwinden nach dauer (6 s, einstellbar), Fehler und Warnungen bleiben bis Schließen. Lage fenster hängt am
  // Fenster (fixed), bereich am nächsten umgebenden Bereich mit relative (für Muster und Tafeln).
  // Die Liste gehört dem Aufrufer: ondismiss bekommt die Kennung zurück.
  import Toast from './Toast.svelte';

  /**
   * @typedef {{ id: string, tone?: 'gut' | 'gefahr' | 'warn' | 'flieder' | 'info', title: string, text?: string }} ToastItem
   * @type {{ items: ToastItem[], ondismiss: (id: string) => void, dauer?: number, placement?: 'fenster' | 'bereich',
   *   class?: string, action?: import('svelte').Snippet<[ToastItem]> }}
   */
  let { items, ondismiss, dauer = 6000, placement = 'fenster', class: className = '', action } = $props();

  const bleibt = (tone) => tone === 'gefahr' || tone === 'warn';
  /** @type {Map<string, ReturnType<typeof setTimeout>>} */
  const timers = new Map();

  $effect(() => {
    for (const item of items) {
      if (bleibt(item.tone ?? 'gut') || timers.has(item.id)) continue;
      timers.set(item.id, setTimeout(() => {
        timers.delete(item.id);
        ondismiss(item.id);
      }, dauer));
    }
    for (const [id, timer] of timers) {
      if (!items.some((i) => i.id === id)) {
        clearTimeout(timer);
        timers.delete(id);
      }
    }
  });

  $effect(() => () => timers.forEach((t) => clearTimeout(t)));
</script>

<div
  data-el="atelier/toast-stack"
  aria-live="polite"
  class={[
    placement === 'fenster' ? 'fixed' : 'absolute',
    'right-at-l12 bottom-[calc(2.25rem*var(--at-faktor))] z-85 flex max-w-[calc(100%-1.5rem)] flex-col items-end gap-at-l6',
    className,
  ]}
>
  {#each items as item (item.id)}
    {#snippet aktion()}{@render action?.(item)}{/snippet}
    <Toast tone={item.tone} title={item.title} text={item.text} onclose={() => ondismiss(item.id)} action={action ? aktion : undefined} />
  {/each}
</div>
