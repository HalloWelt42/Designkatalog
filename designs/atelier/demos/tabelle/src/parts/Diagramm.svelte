<script>
  // Diagramm der Tafel "Diagramm" (Vorgabe 5.2): Säulen oder Linien aus einem Bereich des Blatts, Raster in
  // --at-rand-stark, Reihen in --at-akzent, --at-flieder und --at-koralle (weitere in --at-gut und --at-info),
  // Achsen in Chakra Petch leise. Überfahren einer Säule oder eines Punkts nennt Kategorie, Reihe und Wert.
  // Legende darunter. Ohne Zahlen im Bereich steht ein leiser Satz.

  /**
   * @type {{ kategorien: string[], reihen: { name: string, werte: (number | null)[] }[], art?: 'saeulen' | 'linien',
   *   zeigeWerte?: boolean, zahl?: (n: number) => string, titel?: string }}
   */
  let { kategorien, reihen, art = 'saeulen', zeigeWerte = false, zahl = (n) => n.toLocaleString('de-DE'), titel = 'Diagramm' } = $props();

  const FARBEN = ['var(--at-akzent)', 'var(--at-flieder)', 'var(--at-koralle)', 'var(--at-gut)', 'var(--at-info)'];
  const W = 240;
  const H = 160;
  const L = 34;
  const R = 4;
  const O = 8;
  // Platz unter der Achse: schräge Beschriftung bei vielen Kategorien
  const U = $derived(kategorien.length > 5 ? 40 : 18);
  const schraeg = $derived(kategorien.length > 5);

  const alle = $derived(reihen.flatMap((r) => r.werte).filter((v) => typeof v === 'number'));
  const leer = $derived(!alle.length || !kategorien.length);

  /** runde Achse: Schritt 1, 2 oder 5 mal Zehnerpotenz */
  const achse = $derived.by(() => {
    const max = Math.max(0, ...alle);
    const min = Math.min(0, ...alle);
    const spanne = max - min || 1;
    const roh = spanne / 4;
    const p = 10 ** Math.floor(Math.log10(roh));
    const schritt = [1, 2, 5, 10].map((f) => f * p).find((s) => s >= roh) ?? p * 10;
    const oben = Math.ceil(max / schritt) * schritt;
    const unten = Math.floor(min / schritt) * schritt;
    const striche = [];
    for (let v = unten; v <= oben + schritt / 2; v += schritt) striche.push(Number(v.toPrecision(10)));
    return { oben: oben || schritt, unten, striche };
  });

  const y = (v) => O + (H - O - U) * (1 - (v - achse.unten) / (achse.oben - achse.unten));
  const breite = $derived((W - L - R) / Math.max(1, kategorien.length));
  const x = (i) => L + breite * i + breite / 2;
  const kurz = (n) => {
    const a = Math.abs(n);
    if (a >= 10000) return `${(n / 1000).toLocaleString('de-DE', { maximumFractionDigits: 0 })} T`;
    return n.toLocaleString('de-DE', { maximumFractionDigits: 1 });
  };
  // bei vielen Kategorien nur jede zweite oder vierte beschriften
  const jede = $derived(kategorien.length > 12 ? 4 : kategorien.length > 8 ? 2 : 1);
  const saeule = $derived(Math.max(2, (breite * 0.72) / Math.max(1, reihen.length)));

  let hinweis = $state(/** @type {{ x: number, y: number, text: string } | null} */ (null));
</script>

<figure data-el="atelier/tabelle-diagramm" class="m-0 flex flex-col gap-at-l6">
  {#if leer}
    <p class="py-at-l12 text-center text-at-status text-at-text-3">Im Bereich stehen keine Zahlen. Auf der Seite "Daten" einen Bereich wählen.</p>
  {:else}
    <div class="relative">
    <svg viewBox="0 0 {W} {H}" class="block h-auto w-full bg-at-feld shadow-[0_0_0_1px_var(--at-rand)]" role="img" aria-label="{titel}: {reihen.map((r) => r.name).join(', ')} je {kategorien.length} Kategorien">
      {#each achse.striche as s (s)}
        <line x1={L} x2={W - R} y1={y(s)} y2={y(s)} stroke="var(--at-rand-stark)" stroke-width={s === 0 ? 1.2 : 0.6} />
        <text x={L - 4} y={y(s) + 3} text-anchor="end" class="fill-at-text-3 font-at-zahl text-[8px]">{kurz(s)}</text>
      {/each}
      {#each kategorien as k, i (i)}
        {#if i % jede === 0}
          {#if schraeg}
            <text x={x(i)} y={H - U + 9} text-anchor="end" transform="rotate(-40 {x(i)} {H - U + 9})" class="fill-at-text-3 text-[8px]">{k.length > 11 ? `${k.slice(0, 10)}.` : k}</text>
          {:else}
            <text x={x(i)} y={H - U + 11} text-anchor="middle" class="fill-at-text-3 text-[8px]">{k}</text>
          {/if}
        {/if}
      {/each}
      {#if art === 'saeulen'}
        {#each reihen as reihe, j (reihe.name + j)}
          {#each reihe.werte as v, i (i)}
            {#if typeof v === 'number'}
              {@const x0 = x(i) - (saeule * reihen.length) / 2 + j * saeule}
              <!-- svelte-ignore a11y_no_static_element_interactions -->
              <rect
                x={x0}
                y={Math.min(y(v), y(0))}
                width={Math.max(1, saeule - 0.8)}
                height={Math.max(0.5, Math.abs(y(v) - y(0)))}
                fill={FARBEN[j % FARBEN.length]}
                onpointerenter={() => (hinweis = { x: x0 + saeule / 2, y: y(v), text: `${kategorien[i]}, ${reihe.name}: ${zahl(v)}` })}
                onpointerleave={() => (hinweis = null)}
              />
              {#if zeigeWerte && reihen.length * kategorien.length <= 12}
                <text x={x0 + saeule / 2} y={y(v) - 2} text-anchor="middle" class="fill-at-text-2 font-at-zahl text-[6px]">{kurz(v)}</text>
              {/if}
            {/if}
          {/each}
        {/each}
      {:else}
        {#each reihen as reihe, j (reihe.name + j)}
          {@const punkte = reihe.werte.map((v, i) => (typeof v === 'number' ? `${x(i)},${y(v)}` : null)).filter(Boolean)}
          <polyline points={punkte.join(' ')} fill="none" stroke={FARBEN[j % FARBEN.length]} stroke-width="1.6" stroke-linejoin="round" />
          {#each reihe.werte as v, i (i)}
            {#if typeof v === 'number'}
              <!-- svelte-ignore a11y_no_static_element_interactions -->
              <circle
                cx={x(i)}
                cy={y(v)}
                r="2.2"
                fill={FARBEN[j % FARBEN.length]}
                onpointerenter={() => (hinweis = { x: x(i), y: y(v), text: `${kategorien[i]}, ${reihe.name}: ${zahl(v)}` })}
                onpointerleave={() => (hinweis = null)}
              />
              {#if zeigeWerte && kategorien.length <= 12}
                <text x={x(i)} y={y(v) - 4} text-anchor="middle" class="fill-at-text-2 font-at-zahl text-[6px]">{kurz(v)}</text>
              {/if}
            {/if}
          {/each}
        {/each}
      {/if}
    </svg>
    {#if hinweis}
      <span
        class="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border border-at-rand bg-at-flaeche-2 px-at-l6 py-at-l2 text-at-status whitespace-nowrap text-at-text shadow-at-menue"
        style:left="{(hinweis.x / W) * 100}%"
        style:top="calc({(hinweis.y / H) * 100}% - 4px)"
      >{hinweis.text}</span>
    {/if}
    </div>
    <figcaption class="flex flex-wrap gap-x-at-l10 gap-y-at-l2 text-at-status text-at-text-2">
      {#each reihen as reihe, j (reihe.name + j)}
        <span class="inline-flex items-center gap-at-l5 whitespace-nowrap"><span class="size-at-punkt flex-none" style:background={FARBEN[j % FARBEN.length]}></span>{reihe.name}</span>
      {/each}
    </figcaption>
  {/if}
</figure>
