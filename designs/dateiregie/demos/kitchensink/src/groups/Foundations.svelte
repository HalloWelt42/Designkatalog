<script>
  import { Icon, Surface, Grid, Button, StateBadge, StatusLight, Segmented, SELECTED, LABEL } from '@designkatalog/dateiregie';
  import {
    ROLE_GROUPS,
    STATE_COLORS,
    FOLDER_COLOR,
    FILE_KINDS,
    TYPE_STEPS,
    FONTS,
    WEIGHTS,
    TYPE_PATTERNS,
    FONT_SCALE,
    SPACING,
    HEIGHTS,
    COLUMNS,
    RADII,
    LINES,
    SHADOWS,
    MOTION,
    BREAKPOINTS,
    CONTAINER_QUERIES,
    LAYERS,
  } from '@designkatalog/dateiregie/tokens';
  import Specimen from '../Specimen.svelte';

  const token = 'dr-code text-dr-text-3';
  const caption = 'text-dr-marke text-dr-text-3';
  const th = 'dr-etikett py-1.5 pr-4 text-left align-bottom';
  const td = 'py-2 pr-4 align-baseline';
  const row = 'border-t border-dr-rand';

  const spaceBar = { 1: 'w-1', 2: 'w-2', 3: 'w-3', 4: 'w-4', 5: 'w-6' };
  const heightBox = { '--dr-h1': 'h-dr-h1', '--dr-h2': 'h-dr-h2', '--dr-h3': 'h-dr-h3' };

  const recipes = [
    { recipe: 'tafel', name: 'Tafel', use: 'Tafeln, Aktionsleiste, Liste, Stammordner-Karte' },
    { recipe: 'schwebend', name: 'schwebend', use: 'Meldung, Dialog, Menü' },
    { recipe: 'leiste', name: 'Leiste', use: 'Statuszeile, Fensterkopf' },
    { recipe: 'bereich', name: 'Bereich', use: 'Seitenleiste, Tabellenkopfzeile' },
    { recipe: 'grund', name: 'Grund', use: 'Fensterinhalt, Musterfläche' },
  ];

  const icons = [
    ['folder-open', 'solid', 'Ordner'],
    ['rotate-right', 'solid', 'Neu lesen'],
    ['clock-rotate-left', 'solid', 'Verlauf'],
    ['bookmark', 'regular', 'Vorlagen, speichern'],
    ['sliders', 'solid', 'Einstellungen'],
    ['filter', 'solid', 'Filter'],
    ['pen-ruler', 'solid', 'Regel'],
    ['wand-magic-sparkles', 'solid', 'Leitstelle, Umsetzen'],
    ['robot', 'solid', 'Modell prüft'],
    ['palette', 'solid', 'Darstellung'],
    ['tower-broadcast', 'solid', 'Leitstelle'],
    ['layer-group', 'solid', 'Profile'],
    ['arrow-right', 'solid', 'Weiter'],
    ['arrow-left', 'solid', 'Zurück'],
    ['eraser', 'solid', 'Zurücksetzen'],
    ['pen-to-square', 'solid', 'Umbenennen'],
    ['rotate-left', 'solid', 'Rückgängig'],
    ['forward', 'solid', 'Fortsetzen'],
    ['pen', 'solid', 'Name von Hand'],
    ['hand', 'solid', 'Von Hand'],
    ['eye', 'regular', 'Im Ordner zeigen'],
    ['xmark', 'solid', 'Schließen, Entfernen'],
    ['plus', 'solid', 'Ersetzung hinzufügen'],
    ['chevron-down', 'solid', 'Aufklappen'],
    ['circle-check', 'solid', 'Bereit, verstanden'],
    ['equals', 'solid', 'Gleich'],
    ['minus', 'solid', 'Ausgelassen'],
    ['triangle-exclamation', 'solid', 'Konflikt, Fehler'],
    ['circle-question', 'solid', 'Unklar'],
    ['hourglass-half', 'solid', 'Unterbrochen'],
    ['circle-info', 'solid', 'Info-Meldung'],
    ['spinner', 'solid', 'Warten'],
  ];

  // Muster für "Hell und Dunkel": Farbschema der Vorschau
  let theme = $state('beide');
  const themeOptions = [
    { value: 'beide', label: 'Beide' },
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];
  const shownThemes = $derived(
    [
      ['dr-hell', 'Hell', 'hell'],
      ['dr-dunkel', 'Dunkel', 'dunkel'],
    ].filter(([, , key]) => theme === 'beide' || theme === key),
  );
</script>

<Specimen id="dateiregie/color-palette">
  <div data-el="dateiregie/color-palette" class="space-y-6">
    {#each ROLE_GROUPS as group (group.name)}
      <div>
        <p class={[LABEL, 'mb-2']}>{group.name}</p>
        <Grid min={16} gap={3}>
          {#each group.roles as role (role.token)}
            <Surface class="flex h-full items-stretch overflow-hidden">
              <div class={['w-14 shrink-0 border-r border-dr-rand', role.bg]}></div>
              <div class="flex min-w-0 flex-1 flex-col p-3">
                <code class={token}>{role.token}</code>
                <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Hell</span> <span class="dr-zahl">{role.hell}</span></span>
                <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Dunkel</span> <span class="dr-zahl">{role.dunkel}</span></span>
                <span class="mt-1 text-dr-marke text-dr-text-2">{role.use}</span>
              </div>
            </Surface>
          {/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="dateiregie/color-modes">
  <div data-el="dateiregie/color-modes" class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <Segmented label="Themen zeigen" bind:value={theme} options={themeOptions} />
      <span class="text-dr-klein text-dr-text-2">Gewählt: {themeOptions.find((o) => o.value === theme)?.label}</span>
    </div>
    <Grid cols={{ base: 1, '@3xl': shownThemes.length }} gap={4}>
      {#each shownThemes as [cls, name] (cls)}
        <div class={[cls, 'h-full rounded-dr-r3 border border-dr-rand bg-dr-hg p-4']}>
          <p class={[LABEL, 'mb-3']}>{name}</p>
          <div class="overflow-hidden rounded-dr-r3 border border-dr-rand">
            <div class="flex h-dr-h3 items-center gap-2 border-b border-dr-rand bg-dr-leiste px-3">
              <Icon name="folder-open" class="text-dr-ordner" /><span class="font-bold">Leiste</span>
              <code class={[token, 'ml-auto']}>--dr-leiste</code>
            </div>
            <div class="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)]">
              <div class="space-y-0.5 border-r border-dr-rand bg-dr-bereich p-2">
                <p class="flex h-dr-h2 items-center gap-2 rounded-dr-r2 px-2 text-dr-klein font-medium"><Icon name="folder" class="text-dr-ordner" />Belege</p>
                <p class={['flex h-dr-h2 items-center gap-2 rounded-dr-r2 px-2 text-dr-klein', SELECTED]}><Icon name="folder-open" class="text-dr-ordner" />Bücher</p>
              </div>
              <div class="bg-dr-hg p-3">
                <div class="space-y-1 rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-3 shadow-dr-ruhig">
                  <p>Haupttext auf der Tafel</p>
                  <p class="text-dr-klein text-dr-text-2">Nebentext und Bezeichnungen</p>
                  <p class="text-dr-marke text-dr-text-3">Platzhalter, Pfad, leise Zahl</p>
                  <div class="flex flex-wrap items-center gap-2 pt-2">
                    <StateBadge state="bereit" /><StateBadge state="konflikt" /><StateBadge state="hand" />
                  </div>
                  <div class="flex flex-wrap items-center gap-2 pt-2">
                    <Button icon="eraser">Zurücksetzen</Button>
                    <Button variant="primary" iconRight="arrow-right">Weiter: 7 Dateien benennen</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="dateiregie/state-colors">
  <div data-el="dateiregie/state-colors" class="space-y-4">
    <Grid min={16} gap={3}>
      {#each STATE_COLORS as state (state.name)}
        <Surface class="flex h-full flex-col overflow-hidden">
          <div class="grid h-12 grid-cols-2 border-b border-dr-rand">
            <div class={state.bg}></div>
            <div class={state.softBg}></div>
          </div>
          <div class="flex flex-1 flex-col gap-1 p-3">
            <span class={['flex items-center gap-2 font-semibold', state.text]}><Icon name={state.icon} />{state.label}</span>
            <code class={token}>{state.token} · {state.soft}</code>
            <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Hell</span> <span class="dr-zahl">{state.hell.join(' · ')}</span></span>
            <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Dunkel</span> <span class="dr-zahl">{state.dunkel.join(' · ')}</span></span>
            <span class="mt-1 text-dr-marke text-dr-text-2">{state.use}</span>
          </div>
        </Surface>
      {/each}
      <Surface class="flex h-full flex-col overflow-hidden">
        <div class={['h-12 border-b border-dr-rand', FOLDER_COLOR.bg]}></div>
        <div class="flex flex-1 flex-col gap-1 p-3">
          <span class="flex items-center gap-2 font-semibold"><Icon name="folder-open" class={FOLDER_COLOR.text} />{FOLDER_COLOR.label}</span>
          <code class={token}>{FOLDER_COLOR.token}</code>
          <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Hell</span> <span class="dr-zahl">{FOLDER_COLOR.hell}</span></span>
          <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Dunkel</span> <span class="dr-zahl">{FOLDER_COLOR.dunkel}</span></span>
          <span class="mt-1 text-dr-marke text-dr-text-2">{FOLDER_COLOR.use}</span>
        </div>
      </Surface>
    </Grid>
    <p class="text-dr-klein text-dr-text-2">
      Regel: Schildchen und Bänder stehen auf der weichen Farbe, Schrift und Symbol in der vollen. Kein Zustand nur über
      Farbe: Symbol oder Form kommt immer dazu, etwa <StatusLight tone="warn">Dreieck für Warnung</StatusLight>.
    </p>
  </div>
</Specimen>

<Specimen id="dateiregie/file-kind-colors">
  <div data-el="dateiregie/file-kind-colors">
    <Grid min={16} gap={3}>
      {#each FILE_KINDS as kind (kind.art)}
        <Surface data-art={kind.art} class="flex h-full items-start gap-3 p-3">
          <span class="grid size-dr-h2 shrink-0 place-items-center rounded-dr-r2 bg-[color-mix(in_srgb,var(--dr-f)_13%,var(--dr-flaeche))] text-(--dr-f)">
            <Icon name={kind.icon} />
          </span>
          <span class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span class="font-semibold text-(--dr-f)">{kind.name}</span>
            <code class={token}>{kind.token}</code>
            <span class="text-dr-marke whitespace-nowrap"><span class="text-dr-text-3">Hell</span> <span class="dr-zahl">{kind.hell}</span> <span class="text-dr-text-3">Dunkel</span> <span class="dr-zahl">{kind.dunkel}</span></span>
            <span class="dr-code text-dr-text-2">{kind.endungen.length ? kind.endungen.join(' ') : 'alles andere, auch ohne Endung'}</span>
          </span>
        </Surface>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="dateiregie/type-scale">
  <div data-el="dateiregie/type-scale" class="space-y-4">
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
      <Surface class="h-full p-4">
        <p class={[LABEL, 'mb-2']}>Schriften</p>
        <table class="w-full border-collapse">
          <tbody>
            {#each FONTS as font, i (font.token)}
              <tr class={i > 0 && row}>
                <td class={[td, 'whitespace-nowrap']}><code class={token}>{font.token}</code></td>
                <td class={[td, font.cls, 'text-dr-gross whitespace-nowrap']}>{font.name === 'Chakra Petch' ? '0123456789 · 12.11.2026' : font.name === 'Barlow' ? 'Barlow benennt um' : '/Ablage/Bücher'}</td>
                <td class={[td, 'text-dr-marke text-dr-text-2']}>{font.use}</td>
              </tr>
            {/each}
          </tbody>
        </table>
        <p class={[LABEL, 'mt-4 mb-2']}>Gewichte</p>
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          {#each WEIGHTS as w (w.weight)}
            <span class="flex flex-col"><span class={[w.cls, 'text-dr-gross']}>Dateiregie <span class="dr-zahl">{w.weight}</span></span><span class="text-dr-marke text-dr-text-3">{w.use}</span></span>
          {/each}
        </div>
      </Surface>
      <Surface class="h-full p-4">
        <p class={[LABEL, 'mb-2']}>Schriftstufen bei <span class="dr-zahl">{FONT_SCALE.normal} %</span></p>
        <table class="w-full border-collapse">
          <tbody>
            {#each TYPE_STEPS as step, i (step.token)}
              <tr class={i > 0 && row}>
                <td class={[td, 'whitespace-nowrap']}><code class={token}>{step.token}</code></td>
                <td class={[td, 'dr-zahl text-dr-marke whitespace-nowrap']}>{step.px} px</td>
                <td class={[td, step.cls, 'font-semibold whitespace-nowrap']}>Ablage</td>
                <td class={[td, 'text-dr-marke text-dr-text-2']}>{step.use}</td>
              </tr>
            {/each}
          </tbody>
        </table>
        <p class="mt-3 text-dr-marke text-dr-text-2">
          Die Schriftgröße setzt den Wert am Dokument zwischen <span class="dr-zahl">{FONT_SCALE.min}</span> und
          <span class="dr-zahl">{FONT_SCALE.max} %</span> in Schritten von <span class="dr-zahl">{FONT_SCALE.step}</span>; alle Maße in rem wachsen mit.
        </p>
      </Surface>
    </Grid>
    <Surface class="p-4">
      <p class={[LABEL, 'mb-2']}>Typografische Muster</p>
      <table class="w-full border-collapse">
        <tbody>
          {#each TYPE_PATTERNS as pattern, i (pattern.cls)}
            <tr class={i > 0 && row}>
              <td class={[td, 'whitespace-nowrap']}><code class={token}>.{pattern.cls}</code></td>
              <td class={[td, 'font-semibold whitespace-nowrap']}>{pattern.name}</td>
              <td class={[td, pattern.cls]}>{pattern.sample}</td>
              <td class={[td, 'text-dr-marke text-dr-text-2']}>{pattern.use}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </Surface>
  </div>
</Specimen>

<Specimen id="dateiregie/spacing-scale">
  <div data-el="dateiregie/spacing-scale">
    <Grid cols={{ base: 1, '@3xl': 2 }} gap={4}>
      <Surface class="h-full p-4">
        <p class={[LABEL, 'mb-2']}>Abstände</p>
        {#each SPACING as space, i (space.step)}
          <div class={['flex h-dr-h2 items-center gap-4', i > 0 && row]}>
            <code class={[token, 'w-16 shrink-0']}>{space.token}</code>
            <span class="dr-zahl w-12 shrink-0 text-dr-marke">{space.px} px</span>
            <span class={['h-4 rounded-dr-r1 bg-dr-akzent', spaceBar[space.step]]}></span>
          </div>
        {/each}
      </Surface>
      <Surface class="h-full p-4">
        <p class={[LABEL, 'mb-2']}>Feste Spalten</p>
        {#each COLUMNS as column, i (column.token)}
          <div class={['flex flex-col gap-1 py-2', i > 0 && row]}>
            <span class="flex items-baseline gap-3"><code class={token}>{column.token}</code><span class="dr-zahl text-dr-marke">{column.px} px</span></span>
            <span class="flex items-center gap-2">
              <span class={['flex h-dr-h2 shrink-0 items-center rounded-dr-r1 bg-dr-akzent-weich px-2 text-dr-klein font-semibold text-dr-akzent', column.cls]}>{column.token === '--dr-bez-b' ? 'Neuer Name' : 'ab'}</span>
              <span class="h-dr-h2 min-w-0 flex-1 rounded-dr-r2 border border-dr-rand-feld bg-dr-feld"></span>
            </span>
            <span class="text-dr-marke text-dr-text-2">{column.use}</span>
          </div>
        {/each}
      </Surface>
    </Grid>
  </div>
</Specimen>

<Specimen id="dateiregie/height-scale">
  <div data-el="dateiregie/height-scale" class="space-y-3">
    <Surface class="p-4">
      {#each HEIGHTS as height, i (height.token)}
        <div class={['flex flex-wrap items-center gap-4 py-2', i > 0 && row]}>
          <code class={[token, 'w-16 shrink-0']}>{height.token}</code>
          <span class={['flex w-28 shrink-0 items-center justify-center rounded-dr-r2 border border-dr-rand bg-dr-flaeche-2 dr-zahl text-dr-klein', heightBox[height.token]]}>{height.px} px</span>
          <span class="dr-zahl w-36 shrink-0 text-dr-marke whitespace-nowrap text-dr-text-2">Tippen: {height.coarse} px</span>
          <span class="min-w-0 flex-1 text-dr-marke text-dr-text-2">{height.use}</span>
        </div>
      {/each}
    </Surface>
    <p class="text-dr-klein text-dr-text-2">Bei grobem Zeiger hebt sich die Leiter um eine Stufe; kleine Knöpfe bekommen dazu eine unsichtbar größere Tippfläche.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/radius-scale">
  <div data-el="dateiregie/radius-scale" class="flex flex-wrap gap-4">
    {#each RADII as radius (radius.token)}
      <div class="flex w-48 flex-col gap-2">
        <span class={['h-16 border border-dr-rand bg-dr-flaeche', radius.cls, radius.token === '50 %' && 'w-16']}></span>
        <code class={token}>{radius.token} · {radius.value}</code>
        <span class="text-dr-marke text-dr-text-2">{radius.use}</span>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="dateiregie/line-styles">
  <div data-el="dateiregie/line-styles">
    <Grid min={16} gap={3}>
      {#each LINES as line (line.name)}
        <Surface class="flex h-full flex-col gap-2 p-3">
          <span class={['h-dr-h2 rounded-dr-r2 bg-dr-flaeche', line.cls]}></span>
          <span class="font-semibold">{line.name}</span>
          <code class={token}>{line.token}</code>
          <span class="text-dr-marke text-dr-text-2">{line.use}</span>
        </Surface>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="dateiregie/shadows">
  <div data-el="dateiregie/shadows" class="flex flex-wrap items-start gap-6">
    {#each SHADOWS as shadow (shadow.token)}
      <div class="flex w-60 flex-col gap-2">
        {#if shadow.token === '--dr-abdunkeln'}
          <span class="relative h-24 overflow-hidden rounded-dr-r3 border border-dr-rand bg-dr-flaeche">
            <span class="absolute inset-0 bg-dr-abdunkeln"></span>
            <span class="absolute inset-x-6 top-5 h-12 rounded-dr-r3 border border-dr-rand bg-dr-flaeche shadow-dr-schwebend"></span>
          </span>
        {:else}
          <span class={['h-24 rounded-dr-r3 border border-dr-rand bg-dr-flaeche', shadow.cls]}></span>
        {/if}
        <code class={token}>{shadow.token}</code>
        <span class="text-dr-marke"><span class="text-dr-text-3">Hell</span> {shadow.hell} · <span class="text-dr-text-3">Dunkel</span> {shadow.dunkel}</span>
        <span class="text-dr-marke text-dr-text-2">{shadow.use}</span>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="dateiregie/surface">
  <Grid min={16} gap={4}>
    {#each recipes as r (r.recipe)}
      <Surface recipe={r.recipe} class="flex h-full flex-col gap-1 p-4">
        <span class="font-semibold">{r.name}</span>
        <code class={token}>recipe="{r.recipe}"</code>
        <span class="text-dr-marke text-dr-text-2">{r.use}</span>
      </Surface>
    {/each}
  </Grid>
</Specimen>

<Specimen id="dateiregie/icon">
  <div class="space-y-4">
    <div class="flex flex-wrap items-end gap-6">
      <span class="flex flex-col items-center gap-1"><Icon name="folder-open" class="text-[3rem] text-dr-ordner" /><span class={caption}>48 px</span></span>
      <span class="flex flex-col items-center gap-1"><Icon name="folder-open" class="text-[2.25rem] text-dr-ordner" /><span class={caption}>36 px</span></span>
      <span class="flex flex-col items-center gap-1"><Icon name="folder-open" class="text-[2rem] text-dr-ordner" /><span class={caption}>32 px</span></span>
      <span class="flex flex-col items-center gap-1"><Icon name="folder-open" class="text-dr-gross text-dr-ordner" /><span class={caption}>Wie der Text</span></span>
      <span class="flex flex-col items-center gap-1"><Icon name="circle-check" label="Bereit" class="text-dr-gross text-dr-gut" /><span class={caption}>Mit Namen</span></span>
    </div>
    <Grid min={12} gap={2}>
      {#each icons as [name, variant, meaning] (name)}
        <span class="flex h-dr-h2 items-center gap-3 rounded-dr-r2 border border-dr-rand bg-dr-flaeche px-3 text-dr-klein">
          <Icon {name} {variant} fixed class="text-dr-text-2" /><span class="min-w-0 truncate">{meaning}</span>
        </span>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="dateiregie/motion-tokens">
  <div data-el="dateiregie/motion-tokens" class="space-y-4">
    <Surface class="p-4">
      <table class="w-full border-collapse">
        <tbody>
          {#each MOTION as m, i (m.token)}
            <tr class={i > 0 && row}>
              <td class={[td, 'whitespace-nowrap']}><code class={token}>{m.token}</code></td>
              <td class={[td, 'text-dr-marke whitespace-nowrap']}>{m.value}</td>
              <td class={[td, 'text-dr-marke text-dr-text-2']}>{m.use}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </Surface>
    <div class="flex flex-wrap items-center gap-4">
      <code class={token}>animate-dr-laufen</code>
      <span class="relative block h-1.5 w-72 overflow-hidden rounded-dr-r1 bg-dr-flaeche-2">
        <span class="absolute top-0 h-full w-[30%] rounded-dr-r1 bg-dr-akzent animate-dr-laufen"></span>
      </span>
      <span class="text-dr-marke text-dr-text-2">steht bei reduzierter Bewegung still</span>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/breakpoints">
  <div data-el="dateiregie/breakpoints">
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
      <Surface class="h-full p-4">
        <p class={[LABEL, 'mb-2']}>Fenster</p>
        <table class="w-full border-collapse">
          <tbody>
            {#each BREAKPOINTS as bp, i (bp.rule)}
              <tr class={i > 0 && row}>
                <td class={[td, 'whitespace-nowrap']}><code class={token}>{bp.rule}</code></td>
                <td class={[td, 'text-dr-marke text-dr-text-2']}>{bp.use}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </Surface>
      <Surface class="h-full p-4">
        <p class={[LABEL, 'mb-2']}>Containerabfragen</p>
        <table class="w-full border-collapse">
          <tbody>
            {#each CONTAINER_QUERIES as cq, i (cq.container + cq.rule)}
              <tr class={i > 0 && row}>
                <td class={[td, 'whitespace-nowrap']}><code class={token}>{cq.container}</code></td>
                <td class={[td, 'whitespace-nowrap']}><code class={token}>{cq.rule}</code></td>
                <td class={[td, 'text-dr-marke text-dr-text-2']}>{cq.use}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </Surface>
    </Grid>
  </div>
</Specimen>

<Specimen id="dateiregie/layers">
  <div data-el="dateiregie/layers">
    <Surface class="p-4">
      <table class="w-full border-collapse">
        <thead><tr><th class={th}>Ebene</th><th class={th}>Klasse</th><th class={th}>Teil</th></tr></thead>
        <tbody>
          {#each LAYERS as layer (layer.z)}
            <tr class={row}>
              <td class={[td, 'dr-zahl whitespace-nowrap']}>{layer.z}</td>
              <td class={[td, 'whitespace-nowrap']}><code class={token}>{layer.cls}</code></td>
              <td class={[td, 'text-dr-marke text-dr-text-2']}>{layer.use}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </Surface>
  </div>
</Specimen>
