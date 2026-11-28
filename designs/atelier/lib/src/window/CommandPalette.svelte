<script>
  // atelier/command-palette - Befehlssuche (G3, ⇧⌘P): Kasten 560 px oben mittig (64 px vom Rand), Fläche und Schatten
  // der Menüs; oben das Suchfeld 28 px (atelier/search-input groß), darunter die Treffer wie
  // Menüzeilen mit Symbol, Name (gefundene Teile 600), Zusatz "Leitstelle" in Flieder und Kürzel; je Bereich eine
  // Kopfzeile. Der gewählte Treffer steht auf --at-wahl mit normaler Schrift. Gesperrte Befehle stehen mit ihrem Grund
  // da und werden übersprungen. Ohne Treffer ein leiser Satz.
  // Tastatur: tippen sucht (alle Wörter müssen vorkommen, Name und Stichwörter), Pfeil hoch und runter wählen, Enter
  // führt aus, Esc schließt; der Fokus bleibt im Suchfeld (aktiver Treffer über aria-activedescendant) und kehrt beim
  // Schließen zum Auslöser zurück. preview zeigt sie in der Musterfläche ohne Fokusfalle.
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import SearchInput from '../forms/SearchInput.svelte';
  import { SHORTCUT, HEADLINE, QUIET } from '../foundations/classes.js';
    import { rolleInBereich } from '../helpers/scroll.js';
  import { modal } from '../overlays/modal.js';
  import { LAYER, MENU_REASON } from '../overlays/classes.js';
  import { PALETTE, PALETTE_ROW } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, group?: string, icon?: string, shortcut?: string, ort?: string,
   *   keywords?: string, disabled?: boolean, reason?: string }} Command
   * @type {{
   *   open?: boolean, commands: Command[], query?: string, placeholder?: string, label?: string, preview?: boolean,
   *   onrun?: (command: Command) => void, onclose?: () => void, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    commands,
    query = $bindable(''),
    placeholder = 'Befehl suchen',
    label = 'Befehlssuche',
    preview = false,
    onrun,
    onclose,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLUListElement | undefined} */
  let list = $state();
  let active = $state(0);

  const norm = (/** @type {string} */ s) => s.toLocaleLowerCase('de-DE');
  const terms = $derived(norm(query).split(/\s+/).filter(Boolean));
  const hits = $derived(
    commands
      .filter((c) => terms.every((t) => norm(`${c.label} ${c.keywords ?? ''} ${c.group ?? ''}`).includes(t)))
      .sort((a, b) => Number(!!a.disabled) - Number(!!b.disabled) || Number(!norm(a.label).startsWith(terms[0] ?? '')) - Number(!norm(b.label).startsWith(terms[0] ?? ''))),
  );
  const runnable = $derived(hits.filter((c) => !c.disabled));
  const current = $derived(runnable[Math.min(active, runnable.length - 1)]);
  const groups = $derived(
    hits.reduce((acc, c) => {
      const g = c.group ?? '';
      (acc.find((x) => x.title === g) ?? acc[acc.push({ title: g, items: [] }) - 1]).items.push(c);
      return acc;
    }, /** @type {{ title: string, items: Command[] }[]} */ ([])),
  );

  // Neue Suche: erster Treffer gewählt
  $effect(() => {
    query;
    active = 0;
  });
  // gewählter Treffer bleibt im eigenen Rollbereich sichtbar
  $effect(() => {
    if (!current || !list) return;
    rolleInBereich(list.querySelector(`[data-befehl="${current.id}"]`), list);
  });

  /** Name in Teile zerlegen, gefundene Stellen markiert */
  /** @param {string} text */
  function parts(text) {
    if (!terms.length) return [{ text, hit: false }];
    const low = norm(text);
    const marks = new Array(text.length).fill(false);
    for (const t of terms) {
      const at = low.indexOf(t);
      if (at !== -1) for (let k = at; k < at + t.length; k++) marks[k] = true;
    }
    const out = [];
    for (let k = 0; k < text.length; k++) {
      if (out.length && out[out.length - 1].hit === marks[k]) out[out.length - 1].text += text[k];
      else out.push({ text: text[k], hit: marks[k] });
    }
    return out;
  }

  function close() {
    open = false;
    onclose?.();
  }
  /** @param {Command | undefined} command */
  function run(command) {
    if (!command || command.disabled) return;
    onrun?.(command);
    close();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && runnable.length) {
      event.preventDefault();
      active = (active + step + runnable.length) % runnable.length;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(current);
    } else if (event.key === 'Escape' && !preview) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }
</script>

{#if open}
  <div
    data-el="atelier/command-palette"
    role="dialog"
    aria-label={label}
    aria-modal={preview ? undefined : 'true'}
    tabindex="-1"
    use:modal={{ active: !preview, initial: 'input', lock: false }}
    class={[PALETTE, LAYER.dialog, 'outline-none', className]}
  >
    <div class="flex-none border-b border-at-rand p-at-l6">
      <SearchInput
        bind:value={query}
        size="lg"
        {label}
        {placeholder}
        shortcut="⇧⌘P"
        controls="{uid}-treffer"
        expanded
        activedescendant={current ? `${uid}-${current.id}` : undefined}
        {onkeydown}
      />
    </div>
    <ul bind:this={list} id="{uid}-treffer" role="listbox" aria-label="Treffer" class="m-0 min-h-0 flex-1 list-none overflow-y-auto py-at-l4 pl-0">
      {#each groups as group (group.title)}
        {#if group.title}<li role="presentation" class={[HEADLINE, 'px-at-l12 pt-at-l6 pb-at-l2']}>{group.title}</li>{/if}
        {#each group.items as command (command.id)}
          {@const selected = command === current}
          <!-- Tastatur bedient die Liste über das Suchfeld (aria-activedescendant) -->
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <li
            id="{uid}-{command.id}"
            data-befehl={command.id}
            role="option"
            aria-selected={selected}
            aria-disabled={command.disabled ? 'true' : undefined}
            onclick={() => run(command)}
            onpointermove={() => {
              if (!command.disabled) active = runnable.indexOf(command);
            }}
            class={[PALETTE_ROW, selected && 'bg-at-wahl']}
          >
            <span class={['text-center text-at-text-2', command.disabled && 'opacity-45']}>{#if command.icon}<Icon name={command.icon} />{/if}</span>
            <span class={['inline-flex min-w-0 items-center gap-at-l6', command.disabled && 'opacity-45']}>
              <span class="truncate">{#each parts(command.label) as p, k (k)}{#if p.hit}<b class="font-semibold text-at-text">{p.text}</b>{:else}{p.text}{/if}{/each}</span>
              {#if command.ort}<Badge plain tone="flieder">{command.ort}</Badge>{/if}
            </span>
            <span class={[SHORTCUT, command.disabled && 'opacity-45']}>{command.shortcut ?? ''}</span>
            {#if command.disabled && command.reason}<span class={MENU_REASON}>{command.reason}</span>{/if}
          </li>
        {/each}
      {:else}
        <li role="presentation" class={[QUIET, 'px-at-l12 py-at-l8']}>Kein Befehl gefunden für "{query}"</li>
      {/each}
    </ul>
    <p class={[QUIET, 'flex flex-none flex-wrap gap-x-at-l12 border-t border-at-rand px-at-l12 py-at-l4']}>
      <span><span class={SHORTCUT}>↑ ↓</span> wählen</span><span><span class={SHORTCUT}>Enter</span> ausführen</span><span><span class={SHORTCUT}>Esc</span> schließen</span>
    </p>
  </div>
{/if}
