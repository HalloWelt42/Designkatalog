<script>
  // Schnellsuche oben in der Mitte: Tippen zeigt sofort die passenden Elemente (Name, deutscher Name, Suchbegriffe,
  // Kennung, Beschreibung), Enter oder Klick springt zur Stelle und hebt sie hervor. Pfeiltasten wählen, Escape leert.
  // "/" sowie Strg+K bzw. Cmd+K setzen den Fokus ins Feld. Eingebettet in die Katalog-Ansicht und bei ?aufnahme verborgen.
  // lage "oben": schwebt oben in der Mitte der Seite (Kitchensink); "leiste": steht in einer Kopfleiste (Katalog-Ansicht).
  // onspringe: eigene Sprungart mit dem ganzen Treffer, etwa in eingebettete Seiten oder in ein anderes Design;
  // ohne sie springt die Seite selbst. ort: Lage eines Treffers in Worten (sonst der Gruppenname).
  // kopieren: je Treffer eine Taste, die die Kennung kopiert; Strg+C bzw. Cmd+C kopiert den gewählten Treffer,
  // solange im Feld nichts markiert ist.
  import { springeZu } from './springe.js';
  import { isEmbedded } from './prefs.svelte.js';

  /**
   * @type {{
   *   elements: Array<{ id: string, name: string, de?: string, aliases?: string[], summary?: string, group?: string, ort?: string }>,
   *   groups?: Array<{ id: string, name: string }>,
   *   max?: number,
   *   lage?: 'oben' | 'leiste',
   *   onspringe?: (treffer: { id: string }) => void,
   *   kopieren?: boolean
   * }}
   */
  let { elements, groups = [], max = 8, lage = 'oben', onspringe, kopieren = false } = $props();
  let kopiert = $state('');

  /** @param {string} kennung */
  async function kopiere(kennung) {
    try {
      await navigator.clipboard.writeText(kennung);
      kopiert = kennung;
      setTimeout(() => kopiert === kennung && (kopiert = ''), 1500);
    } catch {}
  }

  // in einer Kopfleiste gehört das Feld zur umgebenden Seite und bleibt immer sichtbar
  const embedded = $derived(lage === 'oben' && isEmbedded());
  const gruppenName = $derived(new Map(groups.map((g) => [g.id, g.name])));

  let text = $state('');
  let offen = $state(false);
  let aktiv = $state(0);
  /** @type {HTMLInputElement | undefined} */
  let feld = $state();
  let abbrechen = () => {};

  // ohne Groß-/Kleinschreibung und ohne Akzente, damit "uberschrift" auch "Überschrift" findet
  const flach = (s = '') => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /** Treffergüte: 3 Wortanfang im Namen, 2 irgendwo in Namen oder Kennung, 1 nur in der Beschreibung, 0 kein Treffer */
  function guete(el, q) {
    const namen = [el.name, el.de, ...(el.aliases ?? [])].map(flach);
    if (namen.some((n) => n.startsWith(q) || n.includes(` ${q}`))) return 3;
    if (namen.some((n) => n.includes(q)) || flach(el.id).includes(q)) return 2;
    if (flach(el.summary).includes(q)) return 1;
    return 0;
  }

  const treffer = $derived.by(() => {
    const q = flach(text.trim());
    if (!q) return [];
    return elements
      .map((el) => ({ el, g: guete(el, q) }))
      .filter((t) => t.g > 0)
      .sort((a, b) => b.g - a.g || a.el.name.localeCompare(b.el.name))
      .slice(0, max)
      .map((t) => t.el);
  });

  $effect(() => {
    void treffer;
    aktiv = 0;
  });

  function springe(el) {
    abbrechen();
    if (onspringe) onspringe(el);
    else abbrechen = springeZu(el.id);
    offen = false;
    text = '';
    feld?.blur();
  }

  /** @param {KeyboardEvent} e */
  function tasten(e) {
    if (e.key === 'ArrowDown' && treffer.length) {
      e.preventDefault();
      offen = true;
      aktiv = (aktiv + 1) % treffer.length;
    } else if (e.key === 'ArrowUp' && treffer.length) {
      e.preventDefault();
      aktiv = (aktiv - 1 + treffer.length) % treffer.length;
    } else if (e.key === 'Enter' && treffer[aktiv]) {
      e.preventDefault();
      springe(treffer[aktiv]);
    } else if (kopieren && (e.key === 'c' || e.key === 'C') && (e.ctrlKey || e.metaKey) && treffer[aktiv] && feld?.selectionStart === feld?.selectionEnd) {
      e.preventDefault();
      kopiere(treffer[aktiv].id);
    } else if (e.key === 'Escape') {
      text = '';
      offen = false;
      feld?.blur();
    }
  }

  /** @param {KeyboardEvent} e */
  function global(e) {
    const ziel = /** @type {HTMLElement} */ (e.target);
    const tippt = ziel.closest?.('input, textarea, select, [contenteditable="true"]');
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      feld?.focus();
    } else if (e.key === '/' && !tippt) {
      e.preventDefault();
      feld?.focus();
    }
  }
</script>

<svelte:window onkeydown={global} />

{#if !embedded}
  <div class="suche" class:leiste={lage === 'leiste'} data-demo-kit role="search">
    <label class="feld">
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <span class="sr">Element suchen und hinspringen</span>
      <input
        bind:this={feld}
        bind:value={text}
        type="search"
        placeholder="Element suchen"
        autocomplete="off"
        spellcheck="false"
        role="combobox"
        aria-expanded={offen && treffer.length > 0}
        aria-controls="schnellsuche-liste"
        aria-activedescendant={offen && treffer.length ? `schnellsuche-${aktiv}` : undefined}
        oninput={() => (offen = true)}
        onfocus={() => (offen = true)}
        onblur={() => setTimeout(() => (offen = false), 150)}
        onkeydown={tasten}
      />
      <kbd aria-hidden="true">/</kbd>
    </label>
    {#if offen && text.trim()}
      <ul id="schnellsuche-liste" class="liste" role="listbox" aria-label="Treffer">
        {#each treffer as el, i (el.id)}
          <li class="reihe" role="none">
            <!-- Tastatur bedient das Feld (Pfeile, Enter); der Klick ist die Mausbedienung derselben Wahl -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div
              id="schnellsuche-{i}"
              role="option"
              tabindex="-1"
              aria-selected={i === aktiv}
              class="treffer"
              class:aktiv={i === aktiv}
              onmousedown={(e) => e.preventDefault()}
              onclick={() => springe(el)}
              onmouseenter={() => (aktiv = i)}
            >
              <span class="name">{el.name}{#if el.de}<span class="de">{el.de}</span>{/if}</span>
              <span class="zeile">
                <code>{el.id}</code>
                {#if el.ort}<span class="gruppe">{el.ort}</span>{:else if el.group && gruppenName.get(el.group)}<span class="gruppe">{gruppenName.get(el.group)}</span>{/if}
              </span>
            </div>
            {#if kopieren}
              <button
                type="button"
                class="kopieren"
                title="Kennung kopieren"
                aria-label="Kennung {el.id} kopieren"
                onmousedown={(e) => e.preventDefault()}
                onclick={() => kopiere(el.id)}
              >
                <i class="fa-solid {kopiert === el.id ? 'fa-check' : 'fa-copy'}" aria-hidden="true"></i>
              </button>
            {/if}
          </li>
        {:else}
          <li class="leer" role="option" aria-selected="false" aria-disabled="true">Kein Element passt zu "{text.trim()}"</li>
        {/each}
      </ul>
    {/if}
  </div>
{/if}

<style>
  /* Eigene, neutrale Gestaltung wie die Werkzeugleiste: gleich in jedem Design, unabhängig von dessen Marken */
  .suche {
    position: fixed;
    top: 0.75rem;
    left: 50%;
    z-index: 2147483000;
    width: min(34rem, calc(100vw - 2rem));
    transform: translateX(-50%);
    font-family: 'Barlow', system-ui, sans-serif;
    font-size: 1rem;
    color: #f1f3f7;
  }
  /* in der Kopfleiste: im Fluss der Leiste, Trefferliste schwebt darunter */
  .suche.leiste {
    position: relative;
    top: auto;
    left: auto;
    z-index: 30;
    width: min(22rem, 100%);
    transform: none;
  }
  .suche.leiste .feld {
    min-height: 2.25rem;
    box-shadow: 0 0 0 1px rgb(255 255 255 / 0.12);
  }
  .suche.leiste .feld:focus-within {
    background: rgb(40 43 52);
  }
  .suche.leiste .liste {
    position: absolute;
    top: 100%;
    left: 0;
    width: max(100%, 24rem);
  }
  .feld {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 2.75rem;
    padding: 0 0.75rem 0 0.9rem;
    border-radius: 0.6rem;
    background: rgb(22 24 31);
    box-shadow:
      0 0 0 1px rgb(255 255 255 / 0.12),
      0 8px 28px rgb(0 0 0 / 0.35);
    backdrop-filter: blur(10px);
  }
  /* Fokus nur über die Fläche, kein Ring */
  .feld:focus-within {
    background: rgb(40 43 52);
  }
  .feld i {
    color: #9aa3b2;
    font-size: 0.9rem;
  }
  input {
    flex: 1;
    min-width: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    outline: none;
  }
  input::placeholder {
    color: #8b93a3;
  }
  input::-webkit-search-cancel-button {
    filter: invert(1);
  }
  kbd {
    padding: 0.05rem 0.4rem;
    border-radius: 0.3rem;
    background: rgb(255 255 255 / 0.08);
    color: #9aa3b2;
    font: 0.8rem ui-monospace, monospace;
  }
  .liste {
    margin: 0.4rem 0 0;
    padding: 0.35rem;
    max-height: min(26rem, 70vh);
    overflow-y: auto;
    list-style: none;
    border-radius: 0.6rem;
    background: rgb(22 24 31 / 0.97);
    box-shadow:
      0 0 0 1px rgb(255 255 255 / 0.12),
      0 12px 32px rgb(0 0 0 / 0.4);
  }
  .reihe {
    display: flex;
    align-items: stretch;
    gap: 0.25rem;
  }
  .treffer,
  .leer {
    display: flex;
    flex: 1;
    min-width: 0;
    flex-direction: column;
    gap: 0.15rem;
    padding: 0.5rem 0.65rem;
    border-radius: 0.4rem;
    cursor: pointer;
  }
  .kopieren {
    display: grid;
    flex: none;
    place-items: center;
    width: 2.75rem;
    border: 0;
    border-radius: 0.4rem;
    background: transparent;
    color: #9aa3b2;
    cursor: copy;
  }
  .kopieren:hover,
  .kopieren:focus-visible {
    background: rgb(255 255 255 / 0.08);
    color: #f1f3f7;
    outline: none;
  }
  .treffer.aktiv {
    background: rgb(106 161 255 / 0.18);
  }
  .name {
    font-weight: 600;
  }
  .de {
    margin-left: 0.5rem;
    font-weight: 400;
    color: #b6bdca;
  }
  .zeile {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 0.75rem;
    font-size: 0.85rem;
    color: #9aa3b2;
  }
  code {
    font: 0.85rem ui-monospace, monospace;
    color: #a9c6ff;
  }
  .leer {
    color: #9aa3b2;
    cursor: default;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  @media print {
    .suche {
      display: none;
    }
  }
</style>
