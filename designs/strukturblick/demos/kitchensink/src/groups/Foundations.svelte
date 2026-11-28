<script>
  import { Icon, Surface, Grid, Segmented, Button, Counter, TypeBadge, SURFACE, TYPE_TEXT } from '@designkatalog/strukturblick';
  import {
    RAW_COLORS,
    ROLE_GROUPS,
    TYPE_COLORS,
    TYPE_STEPS,
    SIZE_STEPS,
    TYPE_LEVELS,
    FONTS,
    SPACING,
    RADII,
    PLASTIC_LEVELS,
    MOTION,
    BREAKPOINTS,
    CONTAINER_QUERIES,
    LAYERS,
  } from '@designkatalog/strukturblick/tokens';
  import Specimen from '../Specimen.svelte';

  const code = 'font-sb-mono text-sb-marke text-sb-text-3';
  const th = 'sb-etikett py-1 pr-4 text-left';
  const td = 'py-1.5 pr-4 align-baseline';

  // Schriftstufe im Muster
  let level = $state('mittel');
  const levelInfo = $derived(TYPE_LEVELS.find((l) => l.value === level));

  // Regler der Plastik im Muster
  let glanz = $state('1');
  let tiefe = $state('1');
  const plasticLabel = (v) => PLASTIC_LEVELS.find((p) => p.value === v)?.label;

  const recipes = [
    { recipe: 'raised', name: 'erhaben', use: 'Karte, Tafel, Kachel' },
    { recipe: 'flat', name: 'erhaben, bündig', use: 'gewählter Reiter, Leiste' },
    { recipe: 'flat-2', name: 'bündig auf Zweitfläche', use: 'Tafelkopf, Aktionsleiste' },
    { recipe: 'floating', name: 'schwebend', use: 'Meldung, Dialog, Menü' },
    { recipe: 'well', name: 'Mulde', use: 'Schiene, Balkengrund, Typmarke' },
    { recipe: 'field', name: 'beschreibbare Mulde', use: 'Feld, Editor, Code' },
  ];

  const spaceBar = { 1: 'w-1', 2: 'w-2', 3: 'w-3', 4: 'w-4', 5: 'w-6', 6: 'w-8' };

  const lines = [
    { cls: 'sb-linie-unten', name: 'Haarlinie unten', token: 'inset 0 -1px 0 --sb-rand-1' },
    { cls: 'sb-linie-oben', name: 'Haarlinie oben', token: 'inset 0 1px 0 --sb-rand-1' },
    { cls: 'sb-linie-links', name: 'Haarlinie links', token: 'inset 1px 0 0 --sb-rand-1' },
    { cls: 'sb-linie-rechts', name: 'Haarlinie rechts', token: 'inset -1px 0 0 --sb-rand-1' },
    { cls: 'sb-linie-unten-stark', name: 'stärkere Linie', token: 'inset 0 -1px 0 --sb-rand-2' },
    { cls: 'sb-lichtkante', name: 'Lichtkante und Rand', token: '--sb-kante' },
  ];

  const icons = [
    ['sitemap', 'Marke'],
    ['file-code', 'JSON'],
    ['table', 'Tabelle'],
    ['file-lines', 'YAML'],
    ['folder-tree', 'Baum'],
    ['chart-column', 'Statistik'],
    ['broom', 'Bereinigen'],
    ['wand-magic-sparkles', 'Mit KI'],
    ['magnifying-glass', 'Suchen'],
    ['rotate-left', 'Rückgängig'],
    ['clock-rotate-left', 'Verlauf'],
    ['gear', 'Einstellungen'],
    ['circle-check', 'gültig'],
    ['triangle-exclamation', 'Warnung'],
    ['pen', 'geändert'],
    ['key', 'Schlüssel'],
  ];
</script>

<Specimen id="strukturblick/color-palette">
  <div data-el="strukturblick/color-palette" class="space-y-6">
    <div>
      <p class="mt-0 mb-2 sb-etikett">Rohpalette</p>
      <Grid min={16} gap={3}>
        {#each RAW_COLORS as color (color.token)}
          <Surface class="flex h-full flex-col">
            <div class={['h-12 sb-lichtkante', color.bg]}></div>
            <div class="flex flex-1 flex-col p-3">
              <code class={[code, 'whitespace-nowrap']}>{color.token}</code>
              <span class="font-sb-mono text-sb-klein">{color.value}</span>
              <span class="mt-1 text-sb-marke text-sb-text-2">{color.use}</span>
            </div>
          </Surface>
        {/each}
      </Grid>
    </div>
    {#each ROLE_GROUPS as group (group.name)}
      <div>
        <p class="mt-0 mb-2 sb-etikett">{group.name}</p>
        <Grid min={16} gap={3}>
          {#each group.roles as role (role.token)}
            <Surface class="flex h-full items-stretch">
              <div class={['w-14 shrink-0 sb-lichtkante', role.bg]}></div>
              <div class="flex min-w-0 flex-1 flex-col p-3">
                <code class={code}>{role.token}</code>
                <span class="text-sb-marke whitespace-nowrap">
                  <span class="text-sb-text-3">Mittelton</span> <span class="font-sb-mono">{role.mittelton}</span>
                </span>
                <span class="text-sb-marke whitespace-nowrap">
                  <span class="text-sb-text-3">Dunkel</span> <span class="font-sb-mono">{role.dunkel}</span>
                </span>
                <span class="mt-1 text-sb-marke text-sb-text-2">{role.use}</span>
              </div>
            </Surface>
          {/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="strukturblick/color-modes">
  <div data-el="strukturblick/color-modes">
    <Grid cols={{ base: 1, '@3xl': 2 }} gap={4}>
      {#each [['sb-mittelton', 'Mittelton', 'im Katalog Hell'], ['sb-dunkel', 'Dunkel', 'im Katalog Dunkel']] as [theme, name, note] (theme)}
        <div class={[theme, 'h-full bg-sb-seite p-4 shadow-[0_0_0_1px_var(--sb-rand-1)]']}>
          <p class="mt-0 mb-3 sb-etikett">{name} <span class="font-normal normal-case tracking-normal">· {note}</span></p>
          <div class="bg-sb-leiste sb-erhaben-flach">
            <div class="flex items-center gap-2 px-3 py-2 text-sb-klein">
              <Icon name="sitemap" class="text-sb-akzent" /><span class="font-semibold">Leiste</span>
              <code class="ml-auto font-sb-mono text-sb-marke text-sb-text-3">--sb-leiste</code>
            </div>
            <div class="bg-sb-panel p-3">
              <p class="m-0 text-sb-text-1">Haupttext auf dem Panel</p>
              <p class="m-0 text-sb-klein text-sb-text-2">Nebentext und Segmentteile</p>
              <p class="m-0 text-sb-marke text-sb-text-3">Etiketten, Zähler, Platzhalter</p>
              <div class="mt-3 font-sb-mono text-sb-klein">
                <div class="flex min-h-(--sb-zeile) items-center gap-2 px-2"><span class={TYPE_TEXT.schluessel}>stadt<span class="font-normal text-sb-text-3">:</span></span><span class={TYPE_TEXT.text}>"Leipzig"</span></div>
                <div class="flex min-h-(--sb-zeile) items-center gap-2 bg-sb-gewaehlt px-2"><span class={TYPE_TEXT.schluessel}>preis<span class="font-normal text-sb-text-3">:</span></span><span class={TYPE_TEXT.zahl}>2.59</span><span class="ml-auto font-sb text-sb-marke text-sb-text-3">gewählt</span></div>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2">
                <Button variant="primary" icon="check">Übernehmen</Button>
                <Button icon="rotate-left">Rückgängig</Button>
              </div>
            </div>
          </div>
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/type-colors">
  <div data-el="strukturblick/type-colors">
    <Grid cols={{ base: 1, '@3xl': 2 }} gap={4}>
      <Surface class="h-full p-3">
        <table class="w-full border-collapse">
          <thead><tr><th class={th}>Typ</th><th class={th}>Marke</th><th class={th}>Beispiel</th></tr></thead>
          <tbody>
            {#each TYPE_COLORS as t (t.type)}
              <tr class="sb-linie-oben">
                <td class={td}><span class="inline-flex items-center gap-2 whitespace-nowrap"><span class={['size-3 shrink-0', t.bg]}></span>{t.label}</span></td>
                <td class={td}><code class={code}>{t.token}</code></td>
                <td class={[td, 'font-sb-mono text-sb-klein whitespace-nowrap', t.text]}>{t.sample}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </Surface>
      <div class={[SURFACE.field, 'h-full py-2 font-sb-mono text-sb-klein']}>
        {#each [[0, 'kunde', 'objekt', '3 Schlüssel'], [1, 'name', 'text', '"Marta Kowalski"'], [1, 'plz', 'text', '"04109"'], [1, 'treue', 'bool', 'true'], [0, 'positionen', 'liste', '3 Einträge'], [1, 'menge', 'zahl', '6'], [1, 'rabatt', 'null', 'null']] as [depth, key, type, value], i (key)}
          <div class={['flex min-h-(--sb-zeile) items-center gap-2 pr-3', i % 2 === 1 && 'bg-sb-wechsel', depth ? 'pl-8' : 'pl-2']}>
            <span class={TYPE_TEXT.schluessel}>{key}<span class="font-normal text-sb-text-3">:</span></span>
            {#if type === 'objekt' || type === 'liste'}
              <TypeBadge {type} /><span class="text-sb-text-3">{value}</span>
            {:else}
              <span class={TYPE_TEXT[type]}>{value}</span>
            {/if}
          </div>
        {/each}
      </div>
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/type-scale">
  <div data-el="strukturblick/type-scale" class={levelInfo.cls}>
    <div class="mb-4 flex flex-wrap items-center gap-3">
      <Segmented label="Schriftstufe" bind:value={level} options={TYPE_LEVELS.map((l) => ({ value: l.value, label: l.label }))} />
      <span class="text-sb-klein text-sb-text-2">Gewählt: {levelInfo.label}</span>
    </div>
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
      <Surface class="h-full p-3">
        <p class="mt-0 mb-2 sb-etikett">Schriftmarken</p>
        <table class="w-full border-collapse">
          <tbody>
            {#each TYPE_STEPS as step (step.token)}
              <tr class="sb-linie-oben">
                <td class={[td, 'whitespace-nowrap']}><code class={code}>{step.token}</code></td>
                <td class={[td, 'font-sb-mono text-sb-marke whitespace-nowrap']}>{step[level]} px</td>
                <td class={[td, step.cls, 'font-semibold whitespace-nowrap']}>Strukturblick</td>
              </tr>
            {/each}
          </tbody>
        </table>
        <p class="mt-3 mb-0 sb-etikett">Etikett in Großbuchstaben</p>
        <p class="m-0 text-sb-klein text-sb-text-2">Grundschrift Zeilenhöhe 1,4, Code 1,5 bis 1,65.</p>
      </Surface>
      <Surface class="h-full p-3">
        <p class="mt-0 mb-2 sb-etikett">Maße, die mitwachsen</p>
        <table class="w-full border-collapse">
          <tbody>
            {#each SIZE_STEPS as step (step.token)}
              <tr class="sb-linie-oben">
                <td class={[td, 'whitespace-nowrap']}><code class={code}>{step.token}</code></td>
                <td class={[td, 'font-sb-mono text-sb-marke whitespace-nowrap']}>{step[level]} px</td>
                <td class={[td, 'text-sb-marke text-sb-text-2']}>{step.use}</td>
              </tr>
            {/each}
          </tbody>
        </table>
        <p class="mt-3 mb-2 sb-etikett">Schriften</p>
        {#each FONTS as font (font.name)}
          <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-1 sb-linie-oben">
            <span class="w-36 shrink-0 text-sb-klein text-sb-text-2">{font.name}</span>
            {#each font.weights as weight (weight)}
              <span class={[font.cls, 'whitespace-nowrap', weight === 400 ? 'font-normal' : weight === 500 ? 'font-medium' : 'font-semibold']}>{weight} Wert 1.234,50</span>
            {/each}
          </div>
        {/each}
      </Surface>
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/spacing-scale">
  <Surface data-el="strukturblick/spacing-scale" class="max-w-xl p-3">
    {#each SPACING as space (space.step)}
      <div class="flex min-h-(--sb-zeile) items-center gap-4 sb-linie-oben first:shadow-none">
        <code class={[code, 'w-20 shrink-0']}>{space.token}</code>
        <span class="w-14 shrink-0 font-sb-mono text-sb-klein whitespace-nowrap">{space.px} px</span>
        <span class={['h-3 bg-sb-akzent-flaeche', spaceBar[space.step]]}></span>
        <span class="ml-auto text-sb-marke text-sb-text-3">Stufe {space.step}</span>
      </div>
    {/each}
  </Surface>
</Specimen>

<Specimen id="strukturblick/radius-scale">
  <div data-el="strukturblick/radius-scale">
    <Grid cols={{ base: 2, '@3xl': 4 }} gap={3}>
      {#each RADII as radius (radius.token)}
        <Surface class="flex h-full flex-col gap-2 p-3">
          <div class={['bg-sb-akzent-flaeche sb-lichtkante', radius.token === 'rounded-full' ? 'size-[9px]' : 'size-12', radius.token]}></div>
          <code class={code}>{radius.token}</code>
          <span class="font-sb-mono text-sb-klein">{radius.value}</span>
          <span class="text-sb-marke text-sb-text-2">{radius.use}</span>
        </Surface>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/line-styles">
  <div data-el="strukturblick/line-styles">
    <Grid cols={{ base: 2, '@3xl': 3 }} gap={3}>
      {#each lines as line (line.cls)}
        <div class={['flex h-full min-h-20 flex-col justify-center gap-1 bg-sb-panel p-3', line.cls]}>
          <span class="text-sb-klein font-semibold">{line.name}</span>
          <code class={code}>{line.token}</code>
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/surface">
  <div class="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
    <span class="flex items-center gap-2"><span class="sb-etikett">Glanz</span><Segmented label="Glanz" bind:value={glanz} options={PLASTIC_LEVELS} /></span>
    <span class="flex items-center gap-2"><span class="sb-etikett">Tiefe</span><Segmented label="Tiefe" bind:value={tiefe} options={PLASTIC_LEVELS} /></span>
    <span class="text-sb-klein text-sb-text-2">Gewählt: Glanz {plasticLabel(glanz)}, Tiefe {plasticLabel(tiefe)}</span>
  </div>
  <div class="sb-regler" style:--sb-glanz={glanz} style:--sb-tiefe={tiefe}>
    <Grid cols={{ base: 2, '@3xl': 3 }} gap={5}>
      {#each recipes as r (r.recipe)}
        <Surface recipe={r.recipe} class="flex h-full min-h-28 flex-col gap-1 p-3">
          <span class="font-semibold">{r.name}</span>
          <code class={code}>recipe="{r.recipe}"</code>
          <span class="mt-auto text-sb-marke text-sb-text-2">{r.use}</span>
        </Surface>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/motion-tokens">
  <div data-el="strukturblick/motion-tokens">
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
      <Surface class="h-full p-3">
        {#each MOTION as m (m.token)}
          <div class="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-4 py-1.5 sb-linie-oben first:shadow-none">
            <code class={code}>{m.token}</code>
            <span class="text-sb-klein">{m.value} <span class="block text-sb-marke text-sb-text-2">{m.use}</span></span>
          </div>
        {/each}
      </Surface>
      <Surface class="flex h-full flex-col gap-4 p-3">
        <div class="flex items-center gap-3"><Button icon="hand-pointer">Drücken</Button><span class="text-sb-marke text-sb-text-2">sinkt 1 px, 0,12 s</span></div>
        <div>
          <p class="mt-0 mb-1 text-sb-marke text-sb-text-2">Laufbalken</p>
          <div class="h-1.5 overflow-hidden bg-sb-mulde sb-mulde"><div class="h-full w-[30%] bg-sb-akzent-flaeche animate-sb-laufen motion-reduce:w-full motion-reduce:opacity-40"></div></div>
        </div>
        <p class="m-0 flex items-center gap-2 text-sb-klein"><Icon name="spinner" spin class="text-sb-akzent" />Wird geprüft</p>
      </Surface>
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/icon">
  <Grid min={16} gap={2}>
    {#each icons as [name, label] (name)}
      <Surface recipe="flat" class="flex h-full items-center gap-3 px-3 py-2">
        <Icon {name} fixed class="text-sb-titel text-sb-akzent" />
        <span class="flex min-w-0 flex-col"><span class="text-sb-klein">{label}</span><code class={[code, 'whitespace-nowrap']}>{name}</code></span>
      </Surface>
    {/each}
  </Grid>
  <div class="mt-4 flex flex-wrap items-center gap-6 text-sb-klein">
    <span class="flex items-center gap-2"><Icon name="circle-dot" class="text-sb-akzent" />gewählt</span>
    <span class="flex items-center gap-2"><Icon name="circle" variant="regular" class="text-sb-text-3" />frei, regular</span>
    <span class="flex items-center gap-2"><Icon name="circle-check" label="Keine Fehler" class="text-sb-gut" />mit Beschriftung</span>
    <span class="flex items-center gap-2 text-sb-titel"><Icon name="folder-tree" />erbt die Größe</span>
  </div>
</Specimen>

<Specimen id="strukturblick/breakpoints">
  <div data-el="strukturblick/breakpoints">
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
      <Surface class="h-full p-3">
        <p class="mt-0 mb-2 sb-etikett">Fensterbreite der Schale</p>
        {#each BREAKPOINTS as bp (bp.max)}
          <div class="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] gap-x-4 py-1.5 sb-linie-oben">
            <span class="font-sb-mono text-sb-klein whitespace-nowrap">bis {bp.max} px</span>
            <span class="text-sb-klein text-sb-text-2">{bp.use}</span>
          </div>
        {/each}
      </Surface>
      <Surface class="h-full p-3">
        <p class="mt-0 mb-2 sb-etikett">Containerabfragen der Bauteile</p>
        <Grid cols={{ base: 2, '@md': 4 }} gap={2}>
          {#each CONTAINER_QUERIES as q (q.token)}
            <div class={[SURFACE.well, 'flex h-full flex-col px-2 py-1']}>
              <code class="font-sb-mono text-sb-klein">{q.token}</code>
              <span class="font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">ab {q.px} px</span>
            </div>
          {/each}
        </Grid>
        <p class="mt-3 mb-0 text-sb-marke text-sb-text-2">Bauteile in Spalten und Tafeln schalten nach der Breite ihres eigenen Felds um, nie nach dem Fenster.</p>
      </Surface>
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/layers">
  <Surface data-el="strukturblick/layers" class="max-w-2xl p-3">
    {#each LAYERS as layer (layer.z)}
      <div class="flex min-h-(--sb-zeile) items-center gap-4 sb-linie-oben first:shadow-none">
        <Counter value={layer.z} tone="strong" class="w-8 text-right" />
        <code class={[code, 'w-14 shrink-0']}>{layer.cls}</code>
        <span class="text-sb-klein text-sb-text-2">{layer.use}</span>
      </div>
    {/each}
  </Surface>
</Specimen>
