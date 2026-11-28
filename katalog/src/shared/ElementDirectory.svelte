<script>
  // Verzeichnis aller benannten Elemente über alle Designs: suchen, kopieren, im Kitchensink zeigen.

  /** @type {{ root: string, designs: any[], query: string, designFilter?: string | null, onclear?: () => void, showHeading?: boolean }} */
  let { root, designs, query, designFilter = null, onclear, showHeading = true } = $props();

  let copied = $state('');
  let timer;

  const normalize = (text) => text.toLocaleLowerCase('de');

  // eine Breite der Kennungsspalte für alle Zeilen, gemessen an der längsten Kennung (Mono: 1ch je Zeichen),
  // dazu Symbol, Abstand und Rand; so beginnt der Text jeder Zeile an derselben Stelle
  const idSpalte = $derived(`calc(${Math.max(0, ...designs.flatMap((d) => d.elements.map((el) => el.id.length)))}ch + 3rem)`);

  const rows = $derived.by(() => {
    const q = normalize(query.trim());
    return designs
      .filter((d) => !designFilter || d.slug === designFilter)
      .map((design) => {
        const sink = design.demos.find((demo) => demo.slug === 'kitchensink');
        const groups = design.groups
          .map((group) => ({
            ...group,
            elements: design.elements.filter(
              (el) =>
                el.group === group.id &&
                (!q || normalize([el.id, el.name, el.de, el.summary, ...(el.aliases ?? [])].join(' ')).includes(q)),
            ),
          }))
          .filter((group) => group.elements.length);
        return { design, sink, groups, count: groups.reduce((n, g) => n + g.elements.length, 0) };
      })
      .filter((row) => row.count);
  });

  const total = $derived(rows.reduce((n, r) => n + r.count, 0));

  async function copy(id) {
    try {
      await navigator.clipboard.writeText(id);
      copied = id;
    } catch {
      copied = '';
    }
    clearTimeout(timer);
    timer = setTimeout(() => (copied = ''), 2000);
  }
</script>

<section aria-labelledby="elements-title">
  <div class="title-row">
    {#if showHeading}<h2 id="elements-title">Elemente</h2>{/if}
    <span class="muted">{total} Treffer</span>
    {#if designFilter && onclear}
      <button type="button" class="chip" onclick={onclear}>
        {designs.find((d) => d.slug === designFilter)?.name}
        <i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="sr">Filter entfernen</span>
      </button>
    {/if}
  </div>
  {#if showHeading}<p class="muted lead">
    Jedes Element trägt eine feste Kennung (<code>design/name</code>). Wer sie nennt, meint genau dieses Element, in
    Gesprächen, Tickets und im Code (<code>data-el</code>).
  </p>{/if}

  {#each rows as row (row.design.slug)}
    <div class="design">
      <h3>{row.design.name} <span class="muted">({row.count})</span></h3>
      {#each row.groups as group (group.id)}
        <h4>{group.name}</h4>
        <ul class="list" style:--id-spalte={idSpalte}>
          {#each group.elements as el (el.id)}
            <li class="row">
              <button type="button" class="id mono" title="Kennung kopieren" onclick={() => copy(el.id)}>
                <i class="fa-solid {copied === el.id ? 'fa-check' : 'fa-copy'}" aria-hidden="true"></i>
                {el.id}
              </button>
              <div class="text">
                <strong>{el.name}</strong> <span class="muted">{el.de}</span>
                <p>{el.summary}</p>
                {#if el.aliases?.length}
                  <p class="aliases muted">auch: {el.aliases.join(', ')}</p>
                {/if}
              </div>
              {#if row.sink}
                <a
                  class="show"
                  href="{root}ansicht/?design={row.design.slug}&demo={el.demo ?? row.sink.slug}&el={encodeURIComponent(el.id)}"
                  title={el.demo ? "Auf der Seite zeigen" : "Im Kitchensink zeigen"}
                >
                  <i class="fa-solid fa-eye" aria-hidden="true"></i><span class="sr">Im Kitchensink zeigen</span>
                </a>
              {/if}
            </li>
          {/each}
        </ul>
      {/each}
    </div>
  {:else}
    <p class="muted">Kein Element passt zur Suche.</p>
  {/each}
</section>

<style>
  .title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.5rem 1rem;
  }
  h2 {
    margin: 2.5rem 0 0.25rem;
    font-size: 1.25rem;
    font-weight: 600;
  }
  .lead {
    margin: 0 0 1rem;
    max-width: 60rem;
  }
  .muted {
    color: var(--muted);
  }
  .design {
    margin-top: 1.5rem;
  }
  h3 {
    margin: 0 0 0.5rem;
    font-size: 1.125rem;
  }
  h4 {
    margin: 1.25rem 0 0.4rem;
    color: var(--muted);
    font-size: 0.9375rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .list {
    margin: 0;
    padding: 0;
    list-style: none;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .row {
    display: grid;
    /* erste Spalte so breit wie die längste Kennung: Kennungen brechen nie mitten im Wert */
    grid-template-columns: var(--id-spalte, 18rem) minmax(0, 1fr) auto;
    align-items: start;
    gap: 0.5rem 1rem;
    padding: 0.6rem 0.75rem;
  }
  .row + .row {
    border-top: 1px solid var(--line);
  }
  .id {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.5rem;
    padding: 0 0.6rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface-2);
    color: var(--code);
    text-align: left;
    white-space: nowrap;
    cursor: copy;
  }
  .text p {
    margin: 0.1rem 0 0;
  }
  .aliases {
    font-size: 0.9375rem;
  }
  .show,
  .chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-width: 2.5rem;
    min-height: 2.5rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface-2);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .chip {
    padding: 0 0.7rem;
  }
  @media (max-width: 48rem) {
    .row {
      grid-template-columns: minmax(0, 1fr) auto;
    }
    /* schmal: nur am Schrägstrich umbrechen, wenn die Kennung nicht in die Zeile passt */
    .id {
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .text {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
</style>
