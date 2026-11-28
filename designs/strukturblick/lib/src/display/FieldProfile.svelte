<script>
  // strukturblick/field-profile - Feld-Profil der Statistik (Vorgabe C5, .an-profil): echte Tabelle, Kopf und Werte teilen
  // Spalte und Ausrichtung (Zahlen rechts in Mono, Text links). Feldname in Mono 600, die Vorsilbe des Pfads grau,
  // Typ in Typfarbe, ein Leer-Anteil über der Schwelle als Warnabzeichen. Zeilen sind wählbar (Klick, Enter, Leertaste);
  // die gewählte Zeile ist Creme (Dunkel weicher Akzent) und trägt das Zielzeichen. Rollt waagrecht, bricht nie um.
  import Badge from './Badge.svelte';
  import Icon from '../foundations/Icon.svelte';
  import { TYPE_TEXT, TYPE_LABEL } from '../foundations/classes.js';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ id: string, prefix?: string, name: string, type: keyof typeof TYPE_LABEL, count: number, distinct?: number,
   *   length?: string, range?: string, empty?: number }} Field
   * @type {{ fields: Field[], selected?: string, onselect?: (field: Field) => void, emptyWarn?: number, label?: string, class?: string }}
   */
  let { fields, selected = $bindable(''), onselect, emptyWarn = 5, label = 'Feld-Profil', class: className = '' } = $props();

  const TH = 'h-(--sb-zeile) bg-sb-panel-2 px-3 text-left align-middle text-sb-marke font-semibold tracking-[0.04em] whitespace-nowrap text-sb-text-3 uppercase shadow-[inset_0_-1px_0_var(--sb-rand-2)]';
  const TD = 'h-(--sb-zeile) px-3 align-middle whitespace-nowrap shadow-[inset_0_-1px_0_var(--sb-rand-1)]';
  const NUM = 'text-right font-sb-mono tabular-nums';
  const show = (v) => (v === undefined || v === null ? '-' : typeof v === 'number' ? v.toLocaleString('de-DE') : v);

  function choose(field) {
    selected = field.id;
    onselect?.(field);
  }
</script>

<div data-el="strukturblick/field-profile" class={['overflow-x-auto', className]}>
  <table class="w-full border-collapse text-sb-klein" aria-label={label}>
    <thead>
      <tr>
        <th scope="col" class={TH}>Feld</th>
        <th scope="col" class={TH}>Typ</th>
        <th scope="col" class={[TH, 'text-right']}>Vorkommen</th>
        <th scope="col" class={[TH, 'text-right']}>Verschiedene</th>
        <th scope="col" class={TH}>Textlänge</th>
        <th scope="col" class={TH}>Bereich</th>
      </tr>
    </thead>
    <tbody>
      {#each fields as field (field.id)}
        {@const active = field.id === selected}
        <tr
          class={['cursor-pointer', active ? 'bg-sb-gewaehlt' : 'even:bg-sb-wechsel hover:bg-sb-akzent-weich', FOCUS_RING_INSET]}
          tabindex="0"
          aria-selected={active}
          onclick={() => choose(field)}
          onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), choose(field))}
        >
          <td class={TD}>
            <span class="font-sb-mono font-semibold text-sb-typ-schluessel">
              {#if field.prefix}<span class="font-normal text-sb-text-3">{field.prefix}</span>{/if}{field.name}
              {#if active}<Icon name="location-crosshairs" class="ml-2 text-sb-akzent" label="gewählt" />{/if}
            </span>
            {#if field.empty !== undefined && field.empty >= emptyWarn}
              <Badge tone="warn" font="sans" class="ml-2">leer {field.empty.toLocaleString('de-DE')} %</Badge>
            {/if}
          </td>
          <td class={[TD, TYPE_TEXT[field.type]]}>{TYPE_LABEL[field.type]}</td>
          <td class={[TD, NUM]}>{show(field.count)}</td>
          <td class={[TD, NUM]}>{show(field.distinct)}</td>
          <td class={TD}>{show(field.length)}</td>
          <td class={[TD, field.range && 'font-sb-mono']}>{show(field.range)}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
