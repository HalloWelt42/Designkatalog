<script>
  import { rolleInBereich } from '../helpers/scroll.js';
  // strukturblick/command-palette - Befehlspalette (Vorgabe D4): Abdunkeln ohne eigene Farbe (Helligkeit 55 %,
  // Sättigung 70 %), Fenster 16 px unter dem Kopf, höchstens 820 px breit. Oben das Suchfeld mit Lupe im Akzent,
  // darunter die Treffer gruppiert (Zuletzt benutzt, Befehle, Dokumente, Ansichten, Rezepte) mit Etikett und
  // Anzahl, je Eintrag Symbol, Name mit unterstrichenen Treffern im Akzent, Beschreibung, rechts Tastenkürzel,
  // Art-Marke oder Angabe (Schritte). Der gewählte Eintrag liegt auf der Fläche "gewählt", sein Symbol im Akzent.
  // Fuß mit den Tasten und der Trefferzahl. Unscharfe Suche: zusammenhängende Treffer zuerst, sonst verstreute
  // Buchstaben in Reihenfolge.
  // Tastatur: Eingabe hat sofort den Fokus, Pfeil auf/ab wählt (rundum), Enter führt aus, Escape schließt.
  // preview zeigt die Palette offen in der Musterfläche, ohne Fokus und Rollsperre.
  import { tick } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import Kbd from '../content/Kbd.svelte';
  import Input from '../forms/Input.svelte';
  import Backdrop from './Backdrop.svelte';
  import { modal } from './modal.js';
  import { SELECTED } from '../foundations/classes.js';
  import { LAYER, WINDOW } from './classes.js';

  /**
   * @typedef {{ id: string, group: string, label: string, description?: string, icon: string, keys?: string[],
   *   badge?: string, meta?: string, onrun?: () => void }} Command
   * @type {{
   *   open?: boolean, items: Command[], groups?: string[], query?: string, preview?: boolean,
   *   placeholder?: string, onrun?: (item: Command) => void, onclose?: () => void, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    items,
    groups = ['Zuletzt benutzt', 'Befehle', 'Dokumente', 'Ansichten', 'Rezepte'],
    query = $bindable(''),
    preview = false,
    placeholder = 'Befehl, Dokument, Ansicht oder Rezept suchen',
    onrun,
    onclose,
    class: className = '',
  } = $props();

  const id = $props.id();
  let active = $state(0);
  /** @type {HTMLElement | undefined} */
  let list = $state();

  /**
   * Treffer im Namen: zusammenhängend (Rang 0) oder verstreut in Reihenfolge (Rang 1), sonst null.
   * @param {string} text @param {string} q
   * @returns {{ rank: number, marks: boolean[] } | null}
   */
  function match(text, q) {
    const marks = Array(text.length).fill(false);
    if (!q) return { rank: 0, marks };
    const lower = text.toLowerCase();
    const needle = q.toLowerCase();
    const at = lower.indexOf(needle);
    if (at !== -1) {
      for (let i = at; i < at + needle.length; i++) marks[i] = true;
      return { rank: 0, marks };
    }
    let j = 0;
    for (let i = 0; i < lower.length && j < needle.length; i++) {
      if (lower[i] === needle[j]) {
        marks[i] = true;
        j++;
      }
    }
    return j === needle.length ? { rank: 1, marks } : null;
  }

  /** Name in Läufe zerlegen: markiert oder nicht */
  /** @param {string} text @param {boolean[]} marks */
  function runs(text, marks) {
    /** @type {{ text: string, hit: boolean }[]} */
    const out = [];
    for (let i = 0; i < text.length; i++) {
      const last = out[out.length - 1];
      if (last && last.hit === marks[i]) last.text += text[i];
      else out.push({ text: text[i], hit: marks[i] });
    }
    return out;
  }

  const q = $derived(query.trim());
  const sections = $derived.by(() =>
    groups
      .map((group) => ({
        group,
        hits: items
          .filter((item) => item.group === group)
          .map((item) => ({ item, found: match(item.label, q) }))
          .filter((hit) => hit.found)
          .sort((a, b) => /** @type {any} */ (a.found).rank - /** @type {any} */ (b.found).rank),
      }))
      .filter((section) => section.hits.length),
  );
  const flat = $derived(sections.flatMap((s) => s.hits.map((h) => h.item)));
  const total = $derived(flat.length);

  // Neue Eingabe wählt wieder den ersten Treffer
  $effect(() => {
    void q;
    active = 0;
  });

  function close() {
    open = false;
    onclose?.();
  }

  /** @param {Command} item */
  function run(item) {
    item.onrun?.();
    onrun?.(item);
    close();
  }

  /** @param {number} next */
  async function move(next) {
    if (!total) return;
    active = (next + total) % total;
    await tick();
    rolleInBereich(list?.querySelector(`#${CSS.escape(`${id}-${active}`)}`), list);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (preview) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      move(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      move(active - 1);
    } else if (event.key === 'Enter' && flat[active]) {
      event.preventDefault();
      run(flat[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }
</script>

{#if open}
  <Backdrop variant="filter" contained={preview} onclick={preview ? undefined : close} />
  <div
    data-el="strukturblick/command-palette"
    role="dialog"
    aria-modal={preview ? undefined : 'true'}
    aria-label="Befehlspalette"
    tabindex="-1"
    use:modal={{ active: !preview, initial: 'input' }}
    {onkeydown}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.window,
      '@container/palette top-[calc(var(--sb-kopf-hoehe)+1rem)] left-1/2 w-[min(51.25rem,calc(100%-2rem))] -translate-x-1/2',
      'max-h-[calc(100%-var(--sb-kopf-hoehe)-var(--sb-fuss-hoehe)-2rem)]',
      WINDOW,
      className,
    ]}
  >
    <div class="flex flex-none items-center gap-3 p-3 sb-linie-unten">
      <Input
        bind:value={query}
        label={placeholder}
        {placeholder}
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls="{id}-liste"
        aria-activedescendant={total ? `${id}-${active}` : undefined}
        aria-autocomplete="list"
        autocomplete="off"
        spellcheck="false"
        class="flex-1"
      >
        {#snippet start()}<Icon name="magnifying-glass" class="shrink-0 text-sb-akzent" />{/snippet}
      </Input>
    </div>
    <div bind:this={list} id="{id}-liste" role="listbox" aria-label="Treffer" class="min-h-0 flex-1 overflow-y-auto pt-1 pb-2">
      {#each sections as section (section.group)}
        {@const offset = flat.indexOf(section.hits[0].item)}
        <div role="group" aria-label={section.group}>
          <p class="m-0 flex items-center gap-2 px-4 pt-3 pb-1 sb-etikett" aria-hidden="true">
            {section.group}<span class="ml-auto font-sb-mono tracking-normal">{section.hits.length}</span>
          </p>
          {#each section.hits as hit, k (hit.item.id)}
            {@const index = offset + k}
            {@const selected = index === active}
            <!-- Auswahl per Tastatur über die Eingabe (aria-activedescendant); der Zeiger wählt und führt aus -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div
              id="{id}-{index}"
              role="option"
              tabindex="-1"
              aria-selected={selected}
              onclick={() => run(hit.item)}
              onpointermove={() => (active = index)}
              class={[
                'grid min-h-[calc(var(--sb-zeile)+1.125rem)] grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 px-4 py-1 text-sb-text-1 cursor-pointer',
                selected ? SELECTED : 'hover:bg-sb-wechsel',
              ]}
            >
              <Icon name={hit.item.icon} class={['text-center', selected ? 'text-sb-akzent' : 'text-sb-text-3']} />
              <span class="flex min-w-0 flex-col">
                <span class="truncate">
                  {#each runs(hit.item.label, /** @type {any} */ (hit.found).marks) as part, r (r)}
                    {#if part.hit}<b class="font-semibold text-sb-akzent underline decoration-2 underline-offset-3">{part.text}</b
                      >{:else}{part.text}{/if}
                  {/each}
                </span>
                {#if hit.item.description}<span class="truncate text-sb-klein text-sb-text-3">{hit.item.description}</span>{/if}
              </span>
              <span class="flex shrink-0 items-center gap-2">
                {#if hit.item.keys}<Kbd keys={hit.item.keys} />{/if}
                {#if hit.item.badge}<Badge tone="accent" class="@max-[40rem]/palette:hidden">{hit.item.badge}</Badge>{/if}
                {#if hit.item.meta}<span class="font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">{hit.item.meta}</span>{/if}
              </span>
            </div>
          {/each}
        </div>
      {:else}
        <p class="m-0 px-4 py-4 text-sb-klein text-sb-text-3">Nichts gefunden. Anders schreiben oder weniger Buchstaben versuchen.</p>
      {/each}
    </div>
    <div class="flex flex-none flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 text-sb-marke text-sb-text-3 sb-linie-oben">
      <span class="inline-flex items-center gap-1"><Kbd keys={['↑', '↓']} /> wählen</span>
      <span class="inline-flex items-center gap-1"><Kbd keys={['Enter']} /> ausführen</span>
      <span class="inline-flex items-center gap-1"><Kbd keys={['Escape']} /> schließen</span>
      <span class="ml-auto whitespace-nowrap">{total.toLocaleString('de-DE')} Treffer</span>
    </div>
  </div>
{/if}
