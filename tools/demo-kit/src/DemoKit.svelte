<script>
  // Schwebende Werkzeugleiste für Demos, die einzeln geöffnet sind.
  // Erscheinungsbild (Hell, Dunkel, System), Schriftgröße, Elementnamen ein/aus, Rückweg zum Katalog und zur Ansicht.
  // Eingebettet in die Ansicht des Katalogs zeigt sie sich nicht: dort steuert die Kopfleiste,
  // die Einstellungen kommen über den gemeinsamen Speicher herein.
  import '@fontsource/barlow/latin-400.css';
  import '@fontsource/barlow/latin-600.css';
  import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
  import '@fortawesome/fontawesome-free/css/solid.min.css';
  import { onMount } from 'svelte';
  import {
    prefs,
    setTheme,
    stepScale,
    setNames,
    applyPrefs,
    onSystemThemeChange,
    syncPrefsAcrossWindows,
    isEmbedded,
    SCALE,
  } from './prefs.svelte.js';
  import NameInspector from './NameInspector.svelte';

  /**
   * @type {{
   *   title: string,
   *   version?: string,
   *   catalogHref?: string | null,
   *   viewerHref?: string | null,
   *   darkClass?: string,
   *   elements?: Array<{ id: string, name: string, de?: string }>,
   *   showNames?: boolean
   * }}
   */
  let {
    title,
    version = '',
    catalogHref = null,
    viewerHref = null,
    darkClass = 'dark',
    elements = [],
    showNames = true,
  } = $props();

  // Offen oder eingeklappt wird je Gerät gemerkt; am Telefon startet die Leiste eingeklappt,
  // damit sie die unteren Leisten der Seiten nicht verdeckt.
  const OPEN_KEY = 'designkatalog:kit-open';
  const readOpen = () => {
    try {
      const saved = localStorage.getItem(OPEN_KEY);
      if (saved !== null) return saved === '1';
    } catch {}
    return typeof matchMedia === 'function' ? matchMedia('(min-width: 48rem)').matches : true;
  };
  let open = $state(readOpen());
  function setOpen(value) {
    open = value;
    try {
      localStorage.setItem(OPEN_KEY, value ? '1' : '0');
    } catch {}
  }
  const embedded = isEmbedded();

  const themeOptions = [
    { value: 'light', label: 'Hell', icon: 'fa-sun' },
    { value: 'dark', label: 'Dunkel', icon: 'fa-moon' },
    { value: 'system', label: 'System', icon: 'fa-circle-half-stroke' },
  ];

  $effect(() => {
    // liest prefs.theme und prefs.scale, damit der Effekt bei Änderung neu läuft
    void prefs.theme;
    void prefs.scale;
    applyPrefs({ darkClass });
  });

  // ?el=<kennung> springt zum Element und hebt es kurz hervor (Verweise aus Katalog und Elementsuche).
  // Zuerst ein Musterblock mit Anker (Kitchensink), sonst das erste Element mit dieser Kennung.
  // Seiten, die ihren Inhalt nach und nach aufbauen, bekommen bis zu 15 s Zeit, bis das Element da ist.
  function jumpToElement() {
    const id = new URLSearchParams(location.search).get('el');
    if (!id) return;
    const find = () =>
      document.getElementById(`el-${id.replace('/', '-')}`) ?? document.querySelector(`[data-el="${CSS.escape(id)}"]`);
    const found = find();
    if (found) return highlight(found);
    const observer = new MutationObserver(() => {
      const target = find();
      if (!target) return;
      observer.disconnect();
      highlight(target);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 15000);
  }

  function highlight(target) {
    target.scrollIntoView({ block: 'center' });
    target.animate([{ outline: '3px solid #6aa1ff', outlineOffset: '4px' }, { outline: '3px solid transparent', outlineOffset: '4px' }], {
      duration: 2000,
      easing: 'ease-out',
    });
  }

  onMount(() => {
    requestAnimationFrame(jumpToElement);
    const offSystem = onSystemThemeChange(() => applyPrefs({ darkClass }));
    const offSync = syncPrefsAcrossWindows();
    return () => {
      offSystem();
      offSync();
    };
  });

  function onKey(event) {
    if (!event.altKey) return;
    if (event.code === 'KeyN' && showNames) {
      event.preventDefault();
      setNames(!prefs.names);
    }
  }
</script>

<svelte:window onkeydown={onKey} />

{#if !embedded}
<div class="kit" class:closed={!open} data-demo-kit role="toolbar" aria-label="Darstellung">
  {#if open}
    {#if catalogHref}
      <a class="tool" href={catalogHref} title="Zurück zum Katalog">
        <i class="fa-solid fa-table-cells-large" aria-hidden="true"></i>
        <span class="label">Katalog</span>
      </a>
    {/if}
    {#if viewerHref}
      <a class="tool" href={viewerHref} title="In der Ansicht mit Geräterahmen öffnen">
        <i class="fa-solid fa-display" aria-hidden="true"></i>
        <span class="label">Ansicht</span>
      </a>
    {/if}
    {#if catalogHref || viewerHref}
      <span class="sep"></span>
    {/if}

    <span class="title" title={version ? `${title} ${version}` : title}>
      {title}{#if version}<small>{version}</small>{/if}
    </span>
    <span class="sep"></span>

    <div class="group" role="radiogroup" aria-label="Erscheinungsbild">
      {#each themeOptions as option (option.value)}
        <button
          type="button"
          class="tool"
          class:active={prefs.theme === option.value}
          role="radio"
          aria-checked={prefs.theme === option.value}
          title={option.label}
          onclick={() => setTheme(option.value)}
        >
          <i class="fa-solid {option.icon}" aria-hidden="true"></i>
          <span class="sr">{option.label}</span>
        </button>
      {/each}
    </div>
    <span class="sep"></span>

    <div class="group" aria-label="Schriftgröße">
      <button type="button" class="tool" title="Schrift kleiner" disabled={prefs.scale <= SCALE.min} onclick={() => stepScale(-1)}>
        <i class="fa-solid fa-minus" aria-hidden="true"></i><span class="sr">Schrift kleiner</span>
      </button>
      <button type="button" class="tool scale" title="Schriftgröße zurücksetzen" disabled={prefs.scale === SCALE.base} onclick={() => stepScale(0)}>
        {Math.round(prefs.scale * 100)}%
      </button>
      <button type="button" class="tool" title="Schrift größer" disabled={prefs.scale >= SCALE.max} onclick={() => stepScale(1)}>
        <i class="fa-solid fa-plus" aria-hidden="true"></i><span class="sr">Schrift größer</span>
      </button>
    </div>

    {#if showNames}
      <span class="sep"></span>
      <button
        type="button"
        class="tool"
        class:active={prefs.names}
        aria-pressed={prefs.names}
        title="Elementnamen zeigen (Alt+N)"
        onclick={() => setNames(!prefs.names)}
      >
        <i class="fa-solid fa-tags" aria-hidden="true"></i>
        <span class="label">Namen</span>
      </button>
    {/if}
  {/if}

  <button type="button" class="tool" title={open ? 'Leiste einklappen' : 'Leiste ausklappen'} onclick={() => setOpen(!open)}>
    <i class="fa-solid {open ? 'fa-chevron-right' : 'fa-sliders'}" aria-hidden="true"></i>
    <span class="sr">{open ? 'Leiste einklappen' : 'Leiste ausklappen'}</span>
  </button>
</div>
{/if}

{#if showNames && prefs.names}
  <NameInspector {elements} />
{/if}

<style>
  .kit {
    --kit-bg: rgb(31 31 31 / 0.94);
    --kit-fg: #ececea;
    --kit-muted: #a8a8a3;
    --kit-line: rgb(255 255 255 / 0.12);
    --kit-active: #6aa1ff;
    position: fixed;
    right: 0.75rem;
    bottom: 0.75rem;
    z-index: 2147483000;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem;
    max-width: calc(100vw - 1.5rem);
    padding: 0.3rem;
    border-radius: 0.5rem;
    background: var(--kit-bg);
    color: var(--kit-fg);
    box-shadow: 0 0 0 1px var(--kit-line), 0 10px 30px -10px rgb(0 0 0 / 0.6);
    backdrop-filter: blur(10px);
    font: 600 1.0625rem/1.2 'Barlow', system-ui, sans-serif;
  }
  /* eingeklappt: kleine Lasche am rechten Rand, mittig, fern von unteren und oberen Leisten */
  .kit.closed {
    top: 50%;
    right: 0;
    bottom: auto;
    padding: 0.2rem;
    border-radius: 0.5rem 0 0 0.5rem;
    transform: translateY(-50%);
  }
  .group {
    display: flex;
    gap: 0.125rem;
  }
  .tool {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-width: 2.5rem;
    min-height: 2.5rem;
    padding: 0 0.6rem;
    border: 0;
    border-radius: 0.35rem;
    background: transparent;
    color: inherit;
    font: inherit;
    text-decoration: none;
    cursor: pointer;
  }
  .tool:hover:not(:disabled) {
    background: rgb(255 255 255 / 0.08);
  }
  .tool:focus-visible {
    outline: 2px solid var(--kit-active);
    outline-offset: 1px;
  }
  .tool.active {
    color: #101010;
    background: var(--kit-active);
  }
  .tool:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .scale {
    min-width: 3.6rem;
    font-variant-numeric: tabular-nums;
  }
  .title {
    padding: 0 0.5rem;
    white-space: nowrap;
  }
  .title small {
    margin-left: 0.4rem;
    color: var(--kit-muted);
    font-weight: 400;
  }
  .sep {
    width: 1px;
    align-self: stretch;
    margin: 0.3rem 0.1rem;
    background: var(--kit-line);
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @media (max-width: 40rem) {
    .label,
    .title {
      display: none;
    }
    .title + .sep {
      display: none;
    }
  }
</style>
