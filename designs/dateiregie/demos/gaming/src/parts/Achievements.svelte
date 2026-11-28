<script>
  // dateiregie/gaming-achievements - Erfolgsliste: Liste der Bibliothek (statische Zeilen), je Erfolg der Titel, der
  // Satz, wie man ihn bekommt, und die Seltenheit in Prozent; der Stand als Leuchte (Kreis erreicht, Ring offen).
  // showGame setzt das Spiel vor den Satz.
  import { ListGroup } from '@designkatalog/dateiregie';
  import { gameById } from '../data.js';

  /** @type {{ items: typeof import('../data.js').achievements, showGame?: boolean, label?: string, class?: string }} */
  let { items, showGame = true, label = 'Erfolge', class: className = '' } = $props();

  const rarity = (/** @type {number} */ r) => r.toLocaleString('de-DE', { maximumFractionDigits: 1 });
  const list = $derived(
    items.map((a) => ({
      id: a.id,
      title: a.title,
      icon: a.done ? 'trophy' : undefined,
      meta: `${showGame ? `${gameById(a.game)?.title}: ` : ''}${a.text}`,
      led: { tone: /** @type {const} */ (a.done ? 'gut' : 'aus'), text: `${a.done ? 'erreicht' : 'offen'} · ${rarity(a.rarity)} % der Spielenden` },
    })),
  );
</script>

<div data-el="dateiregie/gaming-achievements" class={['min-w-0', className]}>
  <ListGroup items={list} mode="static" {label} />
</div>
