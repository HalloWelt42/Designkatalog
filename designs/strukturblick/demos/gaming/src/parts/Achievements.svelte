<script>
  // Erfolge: Zeilen mit Spielbild, Titel und Beschreibung, darunter der Anteil der Spielenden als Balken und in Mono,
  // seltene mit Marke. Mit filter steht darüber die Wahl Alle, Erreicht, Offen samt Anzahl.
  import { MediaObject, AspectRatio, Badge, Meter, Segmented, EmptyState, Icon } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { gameById } from '../data.js';

  /** @type {{ items: any[], filter?: boolean, showGame?: boolean }} */
  let { items, filter = false, showGame = true } = $props();

  let show = $state('alle');
  const counts = $derived({ alle: items.length, erreicht: items.filter((a) => a.done).length, offen: items.filter((a) => !a.done).length });
  const options = $derived([
    { value: 'alle', label: 'Alle', count: counts.alle },
    { value: 'erreicht', label: 'Erreicht', count: counts.erreicht },
    { value: 'offen', label: 'Offen', count: counts.offen },
  ]);
  const shown = $derived(items.filter((a) => show === 'alle' || (show === 'erreicht' ? a.done : !a.done)));
  const pct = (/** @type {number} */ v) => v.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
</script>

<div data-el="strukturblick/gaming-achievements" class="flex min-w-0 flex-col gap-3">
  {#if filter}
    <Segmented {options} bind:value={show} label="Erfolge zeigen" size={layout.size} wrap />
  {/if}
  {#if shown.length}
    <ul class="m-0 flex list-none flex-col gap-2 p-0">
      {#each shown as a (a.id)}
        {@const game = gameById(a.game)}
        <li class="min-w-0">
          <MediaObject title={a.title} text={showGame ? `${a.text} · ${game?.title}` : a.text}>
            {#snippet lead()}
              <span class="relative block w-14 shrink-0">
                <AspectRatio ratio="square">
                  {#snippet cover()}<Bild bild={bildFuer(a.game)} alt="" eager />{/snippet}
                </AspectRatio>
                <span class={['absolute -right-1 -bottom-1 grid size-6 place-items-center text-sb-marke sb-erhaben-flach', a.done ? 'bg-sb-gut-weich text-sb-gut' : 'bg-sb-panel-2 text-sb-text-3']}>
                  <Icon name={a.done ? 'trophy' : 'lock'} label={a.done ? 'erreicht' : 'gesperrt'} />
                </span>
              </span>
            {/snippet}
            <span class="mt-1 flex flex-wrap items-center gap-2 text-sb-marke text-sb-text-3">
              <Meter value={a.rarity} size="xs" tone={a.rarity < 5 ? 'warn' : 'accent'} class="w-20" />
              <span class="font-sb-mono whitespace-nowrap text-sb-text-2" title="Anteil der Spielenden mit diesem Erfolg">{pct(a.rarity)} %</span>
              {#if a.rarity < 5}<Badge tone="warn" font="sans">selten</Badge>{/if}
            </span>
          </MediaObject>
        </li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="trophy">Hier ist noch nichts.</EmptyState>
  {/if}
</div>
