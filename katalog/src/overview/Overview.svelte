<script>
  // Startseite wie eine App, ohne Rollen der Seite: oben die Kopfleiste, darunter die Reiter der Bereiche
  // (Webdesign, Desktop, Assets, Webresources aus tools/bereiche.json), darunter das Band mit kleinen Bildkacheln
  // der Designs dieses Bereichs (rollt bei vielen nur in sich), den Rest füllt die Vollansicht des gewählten Designs.
  // Bereich und Design stehen im Pfad (<bereich>/<design>/, siehe shared/adressen.js), Pfeiltasten wechseln Reiter
  // und Kacheln.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import DesignThumb from './DesignThumb.svelte';
  import DesignStage from './DesignStage.svelte';
  import AssetsBereich from './AssetsBereich.svelte';
  import { setzeDesign } from '../shared/kontext.svelte.js';
  import { leseStart, startAdresse, bereichAdresse, schreibe, BASIS } from '../shared/adressen.js';

  const adresse = leseStart();
  const imBereich = (id) => catalog.designs.filter((d) => d.bereich === id);
  // der Bereich Assets zeigt statt Designs die Stücke aus assets/ (AssetsBereich)
  const anzahlIn = (id) => (id === 'assets' ? catalog.assets.stuecke.length : imBereich(id).length);
  const ersteImBereich = (id) => imBereich(id)[0]?.slug;
  let bereich = $state(adresse.bereich ?? catalog.bereiche[0].id);
  let selected = $state(imBereich(bereich).some((d) => d.slug === adresse.design) ? adresse.design : ersteImBereich(bereich));
  const aktuellerBereich = $derived(catalog.bereiche.find((b) => b.id === bereich));
  let query = $state('');
  const normalize = (text) => text.toLocaleLowerCase('de');

  const designs = $derived(
    imBereich(bereich).filter((d) => {
      const q = normalize(query.trim());
      return !q || normalize([d.name, d.slug, d.summary, d.font, ...d.tags].join(' ')).includes(q);
    }),
  );
  const current = $derived(catalog.designs.find((d) => d.slug === selected));

  // das gewählte Design ist der Zusammenhang für Elemente und Ansicht in der Kopfleiste
  $effect(() => setzeDesign(selected));

  // Ohne Angabe bleibt die Adresse die Basis; sonst steht die Wahl im Pfad (ältere Abfragen werden umgeschrieben)
  function schreibeAdresse() {
    const design = catalog.designs.find((d) => d.slug === selected);
    schreibe(design ? startAdresse(design) : bereichAdresse(bereich));
  }
  if (location.search || location.pathname !== BASIS) schreibeAdresse();

  function choose(slug) {
    selected = slug;
    schreibeAdresse();
  }

  function waehleBereich(id) {
    bereich = id;
    query = '';
    selected = ersteImBereich(id);
    schreibeAdresse();
  }

  /** Pfeiltasten wandern durch die Reiter, wie bei Reiterleisten üblich */
  function reiterTasten(event) {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const liste = catalog.bereiche;
    const i = liste.findIndex((b) => b.id === bereich);
    const n =
      event.key === 'Home' ? 0 : event.key === 'End' ? liste.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + liste.length) % liste.length;
    waehleBereich(liste[n].id);
    /** @type {HTMLElement} */ (event.currentTarget).querySelector(`[data-bereich="${liste[n].id}"]`)?.focus();
  }

  function onkeydown(event) {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key) || !designs.length) return;
    event.preventDefault();
    const index = designs.findIndex((d) => d.slug === selected);
    const next = designs[(index + (event.key === 'ArrowRight' ? 1 : -1) + designs.length) % designs.length];
    choose(next.slug);
    /** @type {HTMLElement} */ (event.currentTarget).querySelector(`[data-slug="${next.slug}"]`)?.focus();
  }
</script>

<div class="app">
  <SiteHeader active="designs" />

  <main class="wrap body">
    <div class="head">
      <h1 class="sr">Designkatalog</h1>
      <div class="tabs" role="tablist" aria-label="Bereich" tabindex="-1" onkeydown={reiterTasten}>
        {#each catalog.bereiche as b (b.id)}
          {@const anzahl = anzahlIn(b.id)}
          <button
            type="button"
            role="tab"
            class="tab"
            data-bereich={b.id}
            id="reiter-{b.id}"
            aria-selected={b.id === bereich}
            aria-controls="bereich-inhalt"
            tabindex={b.id === bereich ? 0 : -1}
            title={b.summary}
            onclick={() => waehleBereich(b.id)}
          >
            <i class="fa-solid {b.icon}" aria-hidden="true"></i>{b.title}<span class="tab-count">{anzahl}</span>
          </button>
        {/each}
      </div>
      {#if imBereich(bereich).length > 1}
        <label class="search">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <span class="sr">Designs suchen</span>
          <input type="search" placeholder="Design, Schrift oder Schlagwort" bind:value={query} />
        </label>
      {/if}
    </div>

    <div id="bereich-inhalt" class="bereich" role="tabpanel" aria-labelledby="reiter-{bereich}">
      {#if bereich === 'assets'}
        <AssetsBereich assets={catalog.assets} />
      {:else}
      <!-- Band: Kontext zum Reiter, die Designs dieses Bereichs als kleine Kacheln -->
      <div class="band">
        <p class="band-text"><strong>{aktuellerBereich?.title}</strong> <span class="muted">{aktuellerBereich?.summary}</span></p>
        {#if imBereich(bereich).length}
          <div class="strip" role="radiogroup" aria-label="Design wählen" tabindex="-1" {onkeydown}>
            {#each designs as design (design.slug)}
              <DesignThumb {design} selected={design.slug === selected} onselect={() => choose(design.slug)} />
            {:else}
              <p class="muted">Kein Design passt zur Suche.</p>
            {/each}
          </div>
        {/if}
      </div>

      {#if current && current.bereich === bereich}
        <DesignStage design={current} version={catalog.version} />
      {:else}
        <section class="leer" aria-label={aktuellerBereich?.title}>
          <i class="fa-solid {aktuellerBereich?.icon}" aria-hidden="true"></i>
          <h2>{aktuellerBereich?.title}</h2>
          <p class="muted">{aktuellerBereich?.summary}</p>
        </section>
      {/if}
      {/if}
    </div>
  </main>
</div>

<style>
  :global(body) {
    overflow: hidden;
  }
  .app {
    display: flex;
    flex-direction: column;
    height: 100dvh;
  }
  .body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    min-height: 0;
    padding-block: 0.75rem;
  }
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
  }
  h1 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1 1 16rem;
    max-width: 26rem;
    padding: 0 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .search:focus-within {
    background: var(--surface-2);
  }
  .search i {
    color: var(--muted);
  }
  .search input {
    flex: 1;
    min-width: 0;
    min-height: 2.5rem;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: max(1rem, 16px);
  }
  .search input:focus {
    outline: none;
  }
  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }
  .tab {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0 0.9rem;
    border: 1px solid transparent;
    border-radius: var(--radius);
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 1.0625rem;
    font-weight: 600;
    cursor: pointer;
  }
  .tab:hover {
    color: inherit;
    background: var(--surface);
  }
  /* gewählt: gefüllt wie die gewählte Taste der Kopfleiste */
  .tab[aria-selected='true'],
  .tab[aria-selected='true']:focus-visible {
    color: var(--accent-fg);
    background: var(--accent);
  }
  .tab[aria-selected='true'] .tab-count {
    background: rgb(0 0 0 / 0.15);
  }
  .tab i {
    font-size: 0.9em;
  }
  .tab-count {
    min-width: 1.4rem;
    padding: 0 0.35rem;
    border-radius: 999px;
    background: var(--line);
    font-size: 0.8125rem;
    font-weight: 600;
    text-align: center;
  }
  .bereich {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    min-height: 0;
  }
  .band {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 0.5rem;
  }
  .band-text {
    margin: 0;
    font-size: 0.9375rem;
  }
  .leer {
    display: grid;
    flex: 1;
    place-content: center;
    justify-items: center;
    gap: 0.5rem;
    padding: 2rem 1rem;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: var(--surface);
    text-align: center;
  }
  .leer i {
    font-size: 2.25rem;
    color: var(--muted);
  }
  .leer h2 {
    margin: 0;
    font-size: 1.375rem;
  }
  .leer p {
    max-width: 32rem;
    margin: 0;
  }
  /* Leiste der kleinen Kacheln: höchstens rund zwei Reihen hoch, rollt bei vielen Designs nur in sich */
  .strip {
    flex: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
    gap: 0.6rem;
    max-height: min(30vh, 16rem);
    overflow-y: auto;
    padding: 0.6rem;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: var(--surface);
  }
</style>
