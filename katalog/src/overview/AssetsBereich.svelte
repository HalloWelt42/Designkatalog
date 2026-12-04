<script>
  // Bereich Assets (HELF-329): je Art ein Reiter mit der Gesamtliste ihrer Stücke (tools/assets.mjs, assets/typen.json).
  // Über der Liste Suche, Sortierung und Filter je Achse der Art: mehrere Werte einer Achse gelten wahlweise, Achsen
  // untereinander gemeinsam. Die erste Achse der Sortierung gliedert die Liste in Gruppen. Jedes Stück ist eine Karte
  // mit allen Fassungen, der Namensnennung und dem direkten Link zur Quelle (Bedingung der Nutzung, assets/LIZENZ.md).
  import { BASIS } from '../shared/adressen.js';

  /** @type {{ assets: { typen: any[], sets: any[], lizenz: string, stuecke: any[] } }} */
  let { assets } = $props();

  const vonArt = (id) => assets.stuecke.filter((s) => s.typ === id);
  // nur Arten mit Stücken bekommen einen Reiter
  const arten = assets.typen.filter((t) => vonArt(t.id).length);
  let art = $state(arten[0]?.id);
  const typ = $derived(assets.typen.find((t) => t.id === art));
  const setTitel = (id) => assets.sets.find((s) => s.id === id)?.title ?? id;
  const wertTitel = (achse, wert) => (achse === 'set' ? setTitel(wert) : wert);

  let suche = $state('');
  let sortierung = $state('vorgabe');
  /** gewählte Werte je Achse */
  let filter = $state(/** @type {Record<string, string[]>} */ ({}));
  /** aufgeklappte Auswahl (Achse) oder keine; ein Klick daneben oder Escape klappt sie zu */
  let offen = $state(/** @type {string | null} */ (null));

  function waehleArt(id) {
    art = id;
    filter = {};
    suche = '';
    sortierung = 'vorgabe';
  }

  /** Werte einer Achse in der Reihenfolge der Art (reihenfolge), sonst alphabetisch, mit Anzahl */
  function werte(achse) {
    const zahl = new Map();
    for (const s of vonArt(art)) for (const w of s.achsen[achse.id] ?? []) zahl.set(w, (zahl.get(w) ?? 0) + 1);
    // Sets in der Reihenfolge von sets.json (neuere zuerst), andere Achsen nach ihrer reihenfolge
    const folge = achse.id === 'set' ? assets.sets.map((x) => x.id) : achse.reihenfolge;
    const rang = (w) => (folge?.includes(w) ? folge.indexOf(w) : Infinity);
    return [...zahl].sort(([a], [b]) => rang(a) - rang(b) || a.localeCompare(b, 'de')).map(([wert, anzahl]) => ({ wert, anzahl }));
  }

  function umschalten(achse, wert) {
    const jetzt = filter[achse] ?? [];
    filter = { ...filter, [achse]: jetzt.includes(wert) ? jetzt.filter((w) => w !== wert) : [...jetzt, wert] };
  }

  const klein = (t) => t.toLocaleLowerCase('de');
  function vergleich(a, b) {
    if (sortierung === 'titel') return a.titel.localeCompare(b.titel, 'de');
    for (const feld of typ.sortierung) {
      const achse = typ.achsen.find((x) => x.id === feld);
      const wa = achse ? a.achsen[feld]?.[0] ?? '' : a[feld];
      const wb = achse ? b.achsen[feld]?.[0] ?? '' : b[feld];
      const rang = (w) => (achse?.reihenfolge?.includes(w) ? achse.reihenfolge.indexOf(w) : Infinity);
      const d = rang(wa) - rang(wb) || (typeof wa === 'number' ? wa - wb : String(wa).localeCompare(String(wb), 'de'));
      if (d) return d;
    }
    return 0;
  }

  const liste = $derived(
    vonArt(art)
      .filter((s) => Object.entries(filter).every(([achse, gewaehlt]) => !gewaehlt.length || gewaehlt.some((w) => s.achsen[achse]?.includes(w))))
      .filter((s) => !suche.trim() || klein([s.titel, s.beschreibung, ...Object.values(s.achsen).flat()].join(' ')).includes(klein(suche.trim())))
      .sort(vergleich),
  );

  // Nachladen: zuerst SCHRITT Stücke, je weitere SCHRITT, sobald das Ende der Liste in Sicht kommt; jede Änderung an
  // Art, Suche, Filter oder Sortierung beginnt wieder vorn
  const SCHRITT = 48;
  let sichtbar = $state(SCHRITT);
  $effect(() => {
    void [art, suche, sortierung, JSON.stringify(filter)];
    sichtbar = SCHRITT;
  });
  const gezeigteListe = $derived(liste.slice(0, sichtbar));

  /** Beobachtet die Marke am Ende der Liste und lädt weitere Stücke nach */
  function nachladen(marke) {
    const beobachter = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) sichtbar += SCHRITT;
    }, { rootMargin: '600px' });
    beobachter.observe(marke);
    return { destroy: () => beobachter.disconnect() };
  }

  // Gruppen nach der ersten Achse der Sortierung (bei Sortierung nach Titel eine einzige Gruppe)
  const gruppenAchse = $derived(sortierung === 'vorgabe' ? typ?.achsen.find((a) => a.id === typ.sortierung[0]) : null);
  const gruppen = $derived.by(() => {
    if (!gruppenAchse) return [{ titel: null, stuecke: gezeigteListe }];
    const aus = [];
    for (const s of gezeigteListe) {
      const titel = wertTitel(gruppenAchse.id, s.achsen[gruppenAchse.id]?.[0] ?? '');
      if (aus.at(-1)?.titel !== titel) aus.push({ titel, stuecke: [] });
      aus.at(-1).stuecke.push(s);
    }
    return aus;
  });

  /** gezeigte Fassung je Stück; ohne Wahl die erste */
  let gezeigt = $state(/** @type {Record<string, string>} */ ({}));
  // ohne eigene Wahl zeigt die Karte die erste im Filter gewählte Fassung, sonst die erste des Stücks
  const datei = (s) =>
    s.dateien.find((d) => d.fassung === gezeigt[s.id]) ?? s.dateien.find((d) => filter.fassung?.includes(d.fassung)) ?? s.dateien[0];
  const adresse = (d) => `${BASIS}${d.pfad}`;
  const artName = { symbole: 'Symbol', bilder: 'Bild', toene: 'Ton' };
</script>

<svelte:window onclick={() => (offen = null)} onkeydown={(e) => e.key === 'Escape' && (offen = null)} />

<section class="assets" aria-label="Assets">
  <div class="arten" role="tablist" aria-label="Art">
    {#each arten as t (t.id)}
      <button type="button" role="tab" class="art" aria-selected={t.id === art} title={t.summary} onclick={() => waehleArt(t.id)}>
        <i class="fa-solid {t.icon}" aria-hidden="true"></i>{t.title}<span class="zahl">{vonArt(t.id).length}</span>
      </button>
    {/each}
    <a class="lizenz" href={assets.lizenz} target="_blank" rel="noopener">
      <i class="fa-solid fa-scale-balanced" aria-hidden="true"></i>Nutzung mit Namensnennung und Link zur Quelle
    </a>
  </div>

  {#if typ}
    <!-- eine Zeile Werkzeuge, wie viele Werte eine Achse auch hat: je Achse eine Auswahl, die erst auf Wunsch aufklappt -->
    <div class="werkzeuge">
      <label class="suche">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <span class="sr">{typ.title} suchen</span>
        <input type="search" placeholder="Suchen" bind:value={suche} />
      </label>
      {#each typ.achsen as achse (achse.id)}
        {@const alle = werte(achse)}
        {@const gewaehlt = filter[achse.id] ?? []}
        {#if alle.length > 1}
          <div class="auswahl">
            <button type="button" class="auswahl-knopf" class:aktiv={gewaehlt.length} aria-expanded={offen === achse.id}
              onclick={(e) => { e.stopPropagation(); offen = offen === achse.id ? null : achse.id; }}>
              <span class="muted">{achse.title}</span>
              <span>{gewaehlt.length === 0 ? 'alle' : gewaehlt.length === 1 ? wertTitel(achse.id, gewaehlt[0]) : `${gewaehlt.length} gewählt`}</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            {#if offen === achse.id}
              <div class="auswahl-liste" role="group" aria-label={achse.title}>
                {#each alle as { wert, anzahl } (wert)}
                  <button type="button" class="wert" aria-pressed={gewaehlt.includes(wert)} onclick={(e) => { e.stopPropagation(); umschalten(achse.id, wert); }}>
                    <i class={gewaehlt.includes(wert) ? 'fa-solid fa-square-check' : 'fa-regular fa-square'} aria-hidden="true"></i>
                    <span class="wert-name">{wertTitel(achse.id, wert)}</span><span class="zahl">{anzahl}</span>
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        {/if}
      {/each}
      <select bind:value={sortierung} aria-label="Sortierung">
        <option value="vorgabe">nach {typ.achsen.find((a) => a.id === typ.sortierung[0])?.title ?? 'Vorgabe'}</option>
        <option value="titel">nach Titel</option>
      </select>
      <span class="muted treffer">{liste.length} von {vonArt(art).length}</span>
      {#if Object.values(filter).some((w) => w.length)}
        <button type="button" class="loesen" onclick={() => (filter = {})}><i class="fa-solid fa-xmark" aria-hidden="true"></i>Filter lösen</button>
      {/if}
    </div>

    <div class="liste">
      {#each gruppen as g (g.titel)}
        <section class="gruppe" aria-label={g.titel ?? typ.title}>
          {#if g.titel}<h2>{g.titel}</h2>{/if}
          <div class="karten">
            {#each g.stuecke as s (s.id)}
              {@const d = datei(s)}
              <article class="karte">
                <div class="buehne fassung-{d.fassung.toLowerCase().replaceAll(' ', '-')}">
                  <img src={adresse(d)} alt="{s.titel}, Fassung {d.fassung}" loading="lazy" />
                </div>
                <div class="fassungen" role="radiogroup" aria-label="Fassung">
                  {#each s.dateien as f (f.fassung)}
                    <button type="button" class="fassung fassung-{f.fassung.toLowerCase().replaceAll(' ', '-')}" role="radio" aria-checked={f === d}
                      title={f.fassung} onclick={() => (gezeigt = { ...gezeigt, [s.id]: f.fassung })}>
                      <img src={adresse(f)} alt={f.fassung} loading="lazy" />
                    </button>
                  {/each}
                </div>
                <div class="text">
                  <h3>{s.titel}</h3>
                  <p class="meta">
                    {#each Object.entries(s.achsen).filter(([a]) => !['fassung', 'set'].includes(a)) as [, w]}<span>{w.join(', ')}</span>{/each}
                    <span>Entwurf {s.nummer}</span>
                  </p>
                  <p class="muted beschreibung">{s.beschreibung}</p>
                  <p class="nennung">{artName[s.typ] ?? 'Asset'} "{s.titel}" von HalloWelt42, <a href={s.quelle} target="_blank" rel="noopener">Quelle</a></p>
                  <p class="laden">
                    <a href={adresse(d)} download><i class="fa-solid fa-download" aria-hidden="true"></i>{d.fassung} (SVG)</a>
                  </p>
                </div>
              </article>
            {/each}
          </div>
        </section>
      {:else}
        <p class="muted">Kein Stück passt zu Suche und Filtern.</p>
      {/each}
      {#if sichtbar < liste.length}
        {#key sichtbar}<div class="marke" use:nachladen aria-hidden="true"></div>{/key}
      {/if}
    </div>
  {/if}
</section>

<style>
  .assets {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.5rem;
    min-height: 0;
  }
  .arten,
  .werkzeuge {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 0.5rem;
  }
  .art,
  .wert,
  .fassung {
    border: 0;
    border-radius: var(--radius);
    background: var(--surface);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .art,
  .wert {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.25rem;
    padding: 0 0.75rem;
  }
  .art:focus-visible,
  .wert:focus-visible,
  .fassung:focus-visible {
    outline: none;
    background: var(--surface-2);
  }
  .art[aria-selected='true'],
  .wert[aria-pressed='true'] {
    background: var(--accent);
    color: var(--accent-fg);
    font-weight: 600;
  }
  .zahl {
    font-size: 0.8em;
    opacity: 0.75;
  }
  .lizenz {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin-left: auto;
    color: var(--muted);
    font-size: 0.9rem;
  }
  .suche {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 0 1 14rem;
    min-width: 9rem;
    padding: 0 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .suche input,
  select {
    min-width: 0;
    min-height: 2.25rem;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: max(1rem, 16px);
  }
  .suche input {
    flex: 1;
  }
  .suche input:focus,
  select:focus {
    outline: none;
  }
  select {
    padding: 0 0.5rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .auswahl {
    position: relative;
  }
  .auswahl-knopf,
  .loesen {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.25rem;
    padding: 0 0.6rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .auswahl-knopf i {
    font-size: 0.7em;
    color: var(--muted);
  }
  .auswahl-knopf.aktiv {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--accent-fg);
  }
  .auswahl-knopf.aktiv .muted,
  .auswahl-knopf.aktiv i {
    color: inherit;
    opacity: 0.8;
  }
  .auswahl-knopf:focus-visible,
  .loesen:focus-visible {
    outline: none;
    background: var(--surface-2);
  }
  .loesen {
    border-color: transparent;
    background: transparent;
    color: var(--muted);
  }
  .auswahl-liste {
    position: absolute;
    z-index: 5;
    top: calc(100% + 0.25rem);
    left: 0;
    display: flex;
    flex-direction: column;
    min-width: 13rem;
    max-width: min(20rem, 80vw);
    max-height: 18rem;
    overflow: auto;
    padding: 0.25rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.25);
  }
  .auswahl-liste .wert {
    justify-content: flex-start;
    min-height: 2rem;
    background: transparent;
  }
  .auswahl-liste .wert:hover {
    background: var(--surface-2);
  }
  .auswahl-liste .wert[aria-pressed='true'] {
    background: var(--surface-2);
    color: inherit;
    font-weight: 600;
  }
  .auswahl-liste .wert i {
    color: var(--accent);
  }
  .wert-name {
    flex: 1;
    text-align: left;
  }
  .liste {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding-bottom: 1rem;
  }
  .treffer {
    font-size: 0.9rem;
    white-space: nowrap;
  }
  h2 {
    margin: 0.75rem 0 0.5rem;
    font-size: 1.15rem;
    font-weight: 600;
  }
  .karten {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
    gap: 0.75rem;
  }
  .karte {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-width: 0;
    padding: 0.5rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .buehne {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    border-radius: var(--radius);
    background: var(--surface-2);
  }
  .buehne img {
    width: 82%;
    height: 82%;
    object-fit: contain;
  }
  /* einfarbige Fassungen zeichnen mit currentColor, im Bild also schwarz: immer auf heller Fläche */
  .fassung-einfarbig {
    background: #ffffff;
  }
  .fassungen {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(2.25rem, 1fr));
    gap: 0.25rem;
  }
  .fassung {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    padding: 0.2rem;
    background: var(--surface-2);
  }
  /* gewählt ist die Fassung, die voll erscheint; die übrigen treten zurück */
  .fassung:not([aria-checked='true']) img {
    opacity: 0.5;
  }
  .fassung:hover img {
    opacity: 1;
  }
  /* die 16er-Fassung pixelgenau vergrößern statt weichzeichnen */
  .fassung-tab-flach-16 img,
  .buehne.fassung-tab-flach-16 img {
    image-rendering: pixelated;
  }
  .fassung img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .fassung.fassung-einfarbig {
    background: #ffffff;
  }
  .text {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.25rem;
  }
  h3 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 600;
  }
  .text p {
    margin: 0;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 0.75rem;
    color: var(--muted);
    font-size: 0.85rem;
  }
  .beschreibung {
    flex: 1;
    font-size: 0.9rem;
  }
  .nennung,
  .laden {
    font-size: 0.85rem;
  }
  .laden a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  /* schmale Fenster: Filter und Liste rollen gemeinsam, sonst bliebe der Liste kaum Platz */
  @media (max-width: 40rem) {
    .assets {
      overflow: auto;
    }
    .liste {
      flex: none;
      overflow: visible;
    }
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
</style>
