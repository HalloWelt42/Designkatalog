<script>
  import { Icon, Surface, Grid, Button, IconButton, Segmented, NumberField, Badge, Divider, SELECTED, HEADLINE } from '@designkatalog/atelier';
  import {
    ROLE_GROUPS,
    STATE_COLORS,
    DANGER_FILL,
    SIGN_COLORS,
    IMAGE_COLORS,
    TYPE_STEPS,
    FONTS,
    WEIGHTS,
    TYPE_PATTERNS,
    FONT_FACTORS,
    GAPS,
    SIZES,
    WIDTHS,
    RADII,
    LINES,
    SHADOWS,
    MOTION,
    BREAKPOINTS,
    CONTAINER_QUERIES,
    LAYERS,
  } from '@designkatalog/atelier/tokens';
  import Specimen from '../Specimen.svelte';

  const token = 'font-at-code text-at-einheit text-at-text-3';
  const caption = 'text-at-status text-at-text-3';
  const th = 'at-kopfzeile py-at-l6 pr-at-l12 text-left align-bottom font-normal';
  const td = 'py-at-l6 pr-at-l12 align-baseline';
  const row = 'shadow-[inset_0_1px_0_var(--at-rand)]';

  const recipes = [
    { recipe: 'tafel', name: 'Tafel', use: 'Tafeln der Tafelspalte, Inhalt von Reitern' },
    { recipe: 'leiste', name: 'Leiste', use: 'Menü-, Options-, Reiter- und Statuszeile' },
    { recipe: 'feld', name: 'Feld', use: 'Listen in Tafeln, Kurven- und Histogrammgrund' },
    { recipe: 'menue', name: 'Menü', use: 'Aufklappmenü, Kontextmenü' },
    { recipe: 'dialog', name: 'Dialog', use: 'Dialog der Werkbank' },
    { recipe: 'schwebend', name: 'schwebende Tafel', use: 'losgelöste Tafelgruppe' },
  ];

  const icons = [
    ['arrows-up-down-left-right', 'solid', 'Verschieben'],
    ['square', 'regular', 'Auswahl'],
    ['draw-polygon', 'solid', 'Lasso'],
    ['crop-simple', 'solid', 'Zuschneiden'],
    ['eye-dropper', 'solid', 'Pipette'],
    ['paintbrush', 'solid', 'Pinsel'],
    ['stamp', 'solid', 'Stempel'],
    ['eraser', 'solid', 'Radierer'],
    ['mask', 'solid', 'Maske'],
    ['fill-drip', 'solid', 'Verlauf und Muster'],
    ['font', 'solid', 'Text'],
    ['shapes', 'solid', 'Form'],
    ['wand-magic-sparkles', 'solid', 'Per Anweisung'],
    ['hand', 'solid', 'Hand'],
    ['magnifying-glass', 'solid', 'Zoom'],
    ['sun', 'solid', 'Licht'],
    ['droplet', 'solid', 'Farbe'],
    ['chart-line', 'solid', 'Kurve'],
    ['compass', 'solid', 'Navigator'],
    ['sliders', 'solid', 'Eigenschaften'],
    ['layer-group', 'solid', 'Ebenen'],
    ['clock-rotate-left', 'solid', 'Verlauf'],
    ['bars', 'solid', 'Tafelmenü'],
    ['angles-up', 'solid', 'Einklappen'],
    ['microchip', 'solid', 'Im Browser'],
    ['server', 'solid', 'Leitstelle'],
    ['cloud-arrow-up', 'solid', 'Gesichert'],
    ['eye', 'solid', 'Sichtbar'],
    ['lock', 'solid', 'Gesperrt'],
    ['link', 'solid', 'Kette'],
    ['folder', 'regular', 'Gruppe'],
    ['square-plus', 'regular', 'Neue Ebene'],
    ['trash-can', 'regular', 'Löschen'],
    ['rotate-left', 'solid', 'Zurücksetzen'],
    ['xmark', 'solid', 'Schließen'],
    ['spinner', 'solid', 'läuft'],
  ];

  // Muster für "Hell und Dunkel": welche Themen die Vorschau zeigt
  let theme = $state('beide');
  const themeOptions = [
    { value: 'beide', label: 'Beide' },
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];
  const shownThemes = $derived(
    [
      ['at-hell', 'Hell', 'hell'],
      ['at-dunkel', 'Dunkel', 'dunkel'],
    ].filter(([, , key]) => theme === 'beide' || theme === key),
  );

  const menuWords = ['Datei', 'Bearbeiten', 'Bild', 'Ebene', 'Auswahl', 'Ansicht'];
  let opacity = $state(100);
</script>

{#snippet swatchCard(/** @type {{ token: string, bg: string, hell?: string, dunkel?: string, value?: string, use: string }} */ role)}
  <Surface class="flex h-full items-stretch overflow-hidden">
    <div class={['w-12 shrink-0 shadow-[1px_0_0_var(--at-rand)]', role.bg]}></div>
    <div class="flex min-w-0 flex-1 flex-col gap-at-l2 p-at-l8">
      <code class={token}>{role.token}</code>
      {#if role.value}
        <span class="text-at-status whitespace-nowrap"><span class="font-at-zahl">{role.value}</span> <span class="text-at-text-3">in beiden Themen</span></span>
      {:else}
        <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Hell</span> <span class="font-at-zahl">{role.hell}</span></span>
        <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Dunkel</span> <span class="font-at-zahl">{role.dunkel}</span></span>
      {/if}
      <span class="mt-at-l2 text-at-status text-at-text-2">{role.use}</span>
    </div>
  </Surface>
{/snippet}

<Specimen id="atelier/color-palette">
  <div data-el="atelier/color-palette" class="space-y-6">
    {#each ROLE_GROUPS as group (group.name)}
      <div>
        <p class={[HEADLINE, 'mb-2']}>{group.name}</p>
        <Grid min={16} gap={8}>
          {#each group.roles as role (role.token)}
            {@render swatchCard(role)}
          {/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="atelier/color-modes">
  <div data-el="atelier/color-modes" class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <Segmented label="Themen zeigen" bind:value={theme} options={themeOptions} />
      <span class="text-at-basis text-at-text-2">Gewählt: {themeOptions.find((o) => o.value === theme)?.label}</span>
    </div>
    <Grid cols={{ base: 1, '@3xl': shownThemes.length }} gap={12}>
      {#each shownThemes as [cls, name] (cls)}
        <div class={[cls, 'h-full bg-at-grund text-at-basis shadow-[0_0_0_1px_var(--at-rand)]']}>
          <div class="flex min-h-at-menue flex-wrap items-center gap-at-l2 bg-at-leiste px-at-l8 shadow-[0_1px_0_var(--at-rand)]">
            <span class="mr-at-l6 font-at-zahl text-at-zeichen font-semibold">{name}</span>
            {#each menuWords as word, i (word)}
              <span class={['inline-flex h-at-zeile items-center rounded-at-r2 px-at-l8', i === 3 && 'bg-at-wahl']}>{word}</span>
            {/each}
            <Button variant="primary" icon="share-from-square" class="ml-auto">Weitergeben</Button>
          </div>
          <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,14rem)]">
            <div class="grid grid-cols-[minmax(0,1fr)] place-items-center p-at-l12">
              <div class="aspect-[1200/630] w-full max-w-[16rem] bg-linear-to-br from-at-vordergrund to-at-violett shadow-at-leinwand"></div>
            </div>
            <div class="bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]">
              <p class="flex h-at-reiterzeile items-center gap-at-l8 bg-at-leiste px-at-l8 shadow-[inset_0_-1px_0_var(--at-rand)]">
                <span class="font-semibold">Ebenen</span><span class="text-at-text-3">Masken</span><span class="text-at-text-3">Verlauf</span>
              </p>
              <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4 px-at-l8 py-at-l6">
                <p>Haupttext auf der Tafel</p>
                <p class="text-at-text-2">Beschriftung und Symbole</p>
                <p class="text-at-status text-at-text-3">Kürzel und Einheiten ⇧⌘N</p>
                <p class={['-mx-at-l8 flex h-at-ebene items-center gap-at-l6 px-at-l8', SELECTED]}><Icon name="eye" class="text-at-text-2" />Buch</p>
                <p class="-mx-at-l8 flex h-at-ebene items-center gap-at-l6 px-at-l8"><Icon name="eye" class="text-at-text-2" />Hintergrund<Icon name="lock" class="ml-auto text-at-text-3" /></p>
                <NumberField label="Deckkraft:" bind:value={opacity} unit="%" min={0} max={100} width="b48" />
              </div>
            </div>
          </div>
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="atelier/state-colors">
  <div data-el="atelier/state-colors" class="space-y-4">
    <Grid min={16} gap={8}>
      {#each STATE_COLORS as state (state.name)}
        <Surface class="flex h-full flex-col overflow-hidden">
          <div class="grid h-10 grid-cols-2 shadow-[0_1px_0_var(--at-rand)]">
            <div class={state.bg}></div>
            <div class={state.softBg}></div>
          </div>
          <div class="flex flex-1 flex-col gap-at-l2 p-at-l8">
            <span class={['flex items-center gap-at-l6 font-semibold', state.text]}><Icon name={state.icon} />{state.label}</span>
            <code class={token}>{state.token} · {state.soft}</code>
            <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Hell</span> <span class="font-at-zahl">{state.hell.join(' · ')}</span></span>
            <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Dunkel</span> <span class="font-at-zahl">{state.dunkel.join(' · ')}</span></span>
            <span class="mt-at-l2 text-at-status text-at-text-2">{state.use}</span>
          </div>
        </Surface>
      {/each}
      <Surface class="flex h-full flex-col overflow-hidden">
        <div class={['grid h-10 place-items-center font-semibold text-at-auf-farbe shadow-[0_1px_0_var(--at-rand)]', DANGER_FILL.bg]}>Löschen</div>
        <div class="flex flex-1 flex-col gap-at-l2 p-at-l8">
          <code class={token}>{DANGER_FILL.token}</code>
          <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Hell</span> <span class="font-at-zahl">{DANGER_FILL.hell}</span></span>
          <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Dunkel</span> <span class="font-at-zahl">{DANGER_FILL.dunkel}</span></span>
          <span class="mt-at-l2 text-at-status text-at-text-2">{DANGER_FILL.use}</span>
        </div>
      </Surface>
    </Grid>
    <p class="text-at-basis text-at-text-2">
      Regel: Marken und Bänder stehen auf der weichen Farbe, Schrift und Symbol in der vollen. Kein Zustand nur über Farbe;
      Wort, Symbol oder Form kommen dazu, etwa <Badge tone="warn" icon="triangle-exclamation">Verbindung gestört</Badge>.
    </p>
  </div>
</Specimen>

<Specimen id="atelier/sign-colors">
  <div data-el="atelier/sign-colors" class="space-y-6">
    <div>
      <p class={[HEADLINE, 'mb-2']}>Zeichenfarben</p>
      <Grid min={16} gap={8}>
        {#each SIGN_COLORS as role (role.token)}
          {@render swatchCard(role)}
        {/each}
      </Grid>
    </div>
    <div>
      <p class={[HEADLINE, 'mb-2']}>Feste Farben im Bild und an Anfassern</p>
      <Grid min={16} gap={8}>
        {#each IMAGE_COLORS as role (role.token)}
          {@render swatchCard(role)}
        {/each}
      </Grid>
    </div>
    <div class="flex flex-wrap items-end gap-8">
      <span class="flex flex-col items-start gap-2">
        <span class="relative block size-[1.875rem]">
          <span class="absolute top-0 left-0 z-1 size-[1.125rem] border border-at-rand-stark bg-at-vordergrund shadow-[0_0_0_1px_var(--at-rand)]"></span>
          <span class="absolute right-0 bottom-0 size-[1.125rem] border border-at-rand-stark bg-at-hintergrund shadow-[0_0_0_1px_var(--at-rand)]"></span>
        </span>
        <span class={caption}>Farbpaar 30 x 30</span>
      </span>
      <span class="flex flex-col items-start gap-2">
        <span
          class="block h-16 w-32 bg-at-schachbrett-b bg-[length:32px_32px] bg-[linear-gradient(45deg,var(--at-schachbrett-a)_25%,transparent_25%,transparent_75%,var(--at-schachbrett-a)_75%),linear-gradient(45deg,var(--at-schachbrett-a)_25%,transparent_25%,transparent_75%,var(--at-schachbrett-a)_75%)] bg-[position:0_0,16px_16px] shadow-at-leinwand"
        ></span>
        <span class={caption}>Schachbrett der Leinwand, 16 px</span>
      </span>
      <span class="flex flex-col items-start gap-2">
        <span class="relative block h-16 w-40 bg-at-feld">
          <span class="absolute inset-y-0 left-10 w-px bg-at-hilfslinie"></span>
          <span class="absolute inset-x-0 top-8 h-px bg-at-schlau"></span>
          <span class="absolute top-[1.5rem] left-[4.5rem] bg-at-schlau px-1 font-at-zahl text-at-mass text-at-auf-farbe">142 px</span>
        </span>
        <span class={caption}>Hilfslinie und intelligente Hilfslinie mit Maß</span>
      </span>
      <span class="flex flex-col items-start gap-2">
        <span class="inline-flex items-center gap-at-l6 text-at-flieder"><Icon name="server" />Leitstelle</span>
        <span class={caption}>Rechenort in Flieder</span>
      </span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/type-scale">
  <div data-el="atelier/type-scale" class="space-y-6">
    <Grid cols={{ base: 1, '@3xl': 3 }} gap={8}>
      {#each FONTS as font (font.name)}
        <Surface class="flex h-full flex-col gap-at-l4 p-at-l12">
          <span class={[font.cls, 'text-[1.5rem] leading-tight']}>{font.name === 'Chakra Petch' ? '1200 x 630 · 62 %' : font.name === 'Barlow' ? 'Ebene duplizieren' : 'gradient.json'}</span>
          <span class="font-semibold">{font.name}</span>
          <code class={token}>{font.token}</code>
          <span class="text-at-status text-at-text-2">Gewichte <span class="font-at-zahl">{font.weights.join(', ')}</span> · {font.use}</span>
        </Surface>
      {/each}
    </Grid>
    <table class="w-full border-collapse">
      <thead><tr><th class={th}>Stufe</th><th class={th}>Muster</th><th class={th}>Einsatz</th></tr></thead>
      <tbody>
        {#each TYPE_STEPS as step (step.token)}
          <tr class={row}>
            <td class={[td, 'whitespace-nowrap']}><code class={token}>{step.token}</code> <span class="font-at-zahl text-at-status">{String(step.px).replace('.', ',')} px</span></td>
            <td class={[td, step.cls, 'whitespace-nowrap']}>Deckkraft 100 %</td>
            <td class={[td, 'text-at-status text-at-text-2']}>{step.use}</td>
          </tr>
        {/each}
      </tbody>
    </table>
    <Grid cols={{ base: 1, '@3xl': 2 }} gap={12}>
      <div>
        <p class={[HEADLINE, 'mb-2']}>Gewichte</p>
        {#each WEIGHTS as w (w.weight)}
          <p class={['flex items-baseline gap-at-l8 py-at-l4', row]}>
            <span class="w-10 shrink-0 font-at-zahl text-at-status text-at-text-3">{w.weight}</span>
            <span class={[w.cls, 'whitespace-nowrap']}>Transformieren: Verschieben</span>
            <span class="ml-auto text-right text-at-status text-at-text-2">{w.use}</span>
          </p>
        {/each}
      </div>
      <div>
        <p class={[HEADLINE, 'mb-2']}>Typografische Muster</p>
        {#each TYPE_PATTERNS as p (p.cls)}
          <p class={['flex items-baseline gap-at-l8 py-at-l4', row]}>
            <code class={[token, 'w-28 shrink-0']}>{p.cls}</code>
            <span class={p.cls}>{p.sample}</span>
            <span class="ml-auto text-right text-at-status text-at-text-2">{p.use}</span>
          </p>
        {/each}
      </div>
    </Grid>
  </div>
</Specimen>

<Specimen id="atelier/font-factor">
  <div data-el="atelier/font-factor" class="space-y-4">
    <p class="text-at-basis text-at-text-2">
      Dieselbe Optionsleiste mit <code class={token}>data-at-faktor</code> 1, 1,2 und 1,4: Schrift, Höhen und Lücken wachsen zusammen,
      die Leiste bricht um, statt etwas abzuschneiden.
    </p>
    {#each FONT_FACTORS as f (f.value)}
      <div data-at-faktor={f.value} class="space-y-1">
        <p class={caption}>{f.label} · Faktor <span class="font-at-zahl">{String(f.factor).replace('.', ',')}</span></p>
        <div class="flex min-h-at-optionen flex-wrap items-center gap-x-at-l10 gap-y-at-l4 bg-at-leiste px-at-l8 py-at-l4 text-at-basis shadow-[0_1px_0_var(--at-rand)]">
          <span class="inline-flex items-center gap-at-l6 font-semibold"><Icon name="arrows-up-down-left-right" />Verschieben</span>
          <Divider orientation="vertical" />
          <NumberField label="X:" value={612} unit="px" min={-5000} max={5000} width="b62" />
          <NumberField label="Y:" value={400} unit="px" min={-5000} max={5000} width="b62" />
          <NumberField label="Drehen:" value={0} unit="°" min={-180} max={180} width="b50" />
          <Button size="sm" icon="rotate-left">Zurücksetzen</Button>
          <IconButton label="Ausrichten" icon="align-center" />
          <Badge plain icon="microchip" class="ml-auto">Im Browser</Badge>
        </div>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="atelier/spacing-scale">
  <div data-el="atelier/spacing-scale" class="space-y-1">
    {#each GAPS as gap (gap.token)}
      <p class={['flex items-center gap-at-l12 py-at-l4', row]}>
        <span class="w-12 shrink-0 font-at-zahl text-at-status">{gap.px} px</span>
        <code class={[token, 'w-20 shrink-0']}>{gap.token}</code>
        <span class="flex h-4 w-14 shrink-0 items-center"><span class={['block h-4 bg-at-akzent', gap.w]}></span></span>
        <span class="text-at-status text-at-text-2">{gap.use}</span>
      </p>
    {/each}
  </div>
</Specimen>

<Specimen id="atelier/size-scale">
  <div data-el="atelier/size-scale" class="space-y-6">
    <div>
      <p class={[HEADLINE, 'mb-2']}>Höhen</p>
      <table class="w-full border-collapse">
        <tbody>
          {#each SIZES as size (size.token)}
            <tr class={row}>
              <td class={[td, 'w-40 font-semibold']}>{size.name}</td>
              <td class="w-32 py-at-l4 pr-at-l12"><span class={['flex w-28 items-center justify-center bg-at-flaeche font-at-zahl text-at-status shadow-[0_0_0_1px_var(--at-rand)]', size.h]}>{size.px} px</span></td>
              <td class={[td, 'whitespace-nowrap']}><code class={token}>{size.token}</code></td>
              <td class={[td, 'text-at-status text-at-text-2']}>{size.use}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    <div>
      <p class={[HEADLINE, 'mb-2']}>Breiten</p>
      <table class="w-full border-collapse">
        <tbody>
          {#each WIDTHS as w (w.token)}
            <tr class={row}>
              <td class={td}>{w.name}</td>
              <td class={td}><code class={token}>{w.token}</code></td>
              <td class={[td, 'text-right font-at-zahl whitespace-nowrap']}>{w.px} px</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/radius-scale">
  <div data-el="atelier/radius-scale" class="flex flex-wrap gap-6">
    {#each RADII as r (r.token)}
      <span class="flex w-40 flex-col gap-at-l4">
        <span class={['block h-14 w-full border border-at-rand-stark bg-at-flaeche', r.cls]}></span>
        <span class="font-semibold">{r.value}</span>
        <code class={token}>{r.token}</code>
        <span class="text-at-status text-at-text-2">{r.use}</span>
      </span>
    {/each}
  </div>
</Specimen>

<Specimen id="atelier/line-styles">
  <div data-el="atelier/line-styles" class="space-y-4">
    <Grid min={16} gap={12}>
      {#each LINES as line (line.name)}
        <span class="flex h-full flex-col gap-at-l4">
          <span class={['block h-10', line.cls]}></span>
          <span class="font-semibold">{line.name}</span>
          <code class={token}>{line.token}</code>
          <span class="text-at-status text-at-text-2">{line.use}</span>
        </span>
      {/each}
    </Grid>
    <p class="text-at-basis text-at-text-2">
      Ringe, Outlines und farbige Ränder gibt es an keinem Bedienelement. Gewählt zeigt sich über
      <span class={['px-1', SELECTED]}>--at-wahl</span>, Fokus über <span class="bg-at-hover px-1">--at-hover</span>. Hilfslinien und
      Anfasser auf der Arbeitsfläche sind Bildinhalt und behalten ihre Linien.
    </p>
  </div>
</Specimen>

<Specimen id="atelier/shadows">
  <div data-el="atelier/shadows" class="flex flex-wrap gap-8">
    {#each SHADOWS as s (s.token)}
      <span class="flex w-48 flex-col gap-at-l4">
        <span class={['block h-16 w-full', s.token === '--at-schleier' ? 'bg-at-schleier' : ['bg-at-flaeche', s.cls]]}></span>
        <code class={token}>{s.token}</code>
        <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Hell</span> {s.hell}</span>
        <span class="text-at-status whitespace-nowrap"><span class="text-at-text-3">Dunkel</span> {s.dunkel}</span>
        <span class="text-at-status text-at-text-2">{s.use}</span>
      </span>
    {/each}
  </div>
</Specimen>

<Specimen id="atelier/surface">
  <Grid min={16} gap={12}>
    {#each recipes as r (r.recipe)}
      <span class="flex h-full flex-col gap-at-l6">
        <Surface recipe={/** @type {any} */ (r.recipe)} class="flex h-16 items-center px-at-l12 font-semibold">{r.name}</Surface>
        <code class={token}>recipe="{r.recipe}"</code>
        <span class="text-at-status text-at-text-2">{r.use}</span>
      </span>
    {/each}
  </Grid>
</Specimen>

<Specimen id="atelier/icon">
  <div class="space-y-4">
    <div class="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-at-l4">
      {#each icons as [name, variant, label] (name)}
        <span class="flex h-at-ebene items-center gap-at-l8 bg-at-flaeche px-at-l8 shadow-[0_0_0_1px_var(--at-rand)]">
          <Icon {name} variant={/** @type {'solid' | 'regular'} */ (variant)} fixed spin={name === 'spinner'} class="text-at-text-2" />
          <span class="truncate text-at-status">{label}</span>
        </span>
      {/each}
    </div>
    <p class={caption}>Stil solid; regular nur für Gruppe, Neue Ebene, Papierkorb, Quadrat, Kreis mit Punkt und Fensterskizze. Nur der laufende Auftrag dreht.</p>
  </div>
</Specimen>

<Specimen id="atelier/motion-tokens">
  <div data-el="atelier/motion-tokens" class="space-y-4">
    <table class="w-full border-collapse">
      <thead><tr><th class={th}>Stelle</th><th class={th}>Wert</th><th class={th}>Einsatz</th></tr></thead>
      <tbody>
        {#each MOTION as m (m.token)}
          <tr class={row}><td class={[td, 'font-semibold']}>{m.token}</td><td class={[td, 'whitespace-nowrap']}>{m.value}</td><td class={[td, 'text-at-status text-at-text-2']}>{m.use}</td></tr>
        {/each}
      </tbody>
    </table>
    <p class="flex items-center gap-at-l8 text-at-flieder"><Icon name="spinner" spin />Auftrag an die Leitstelle läuft</p>
  </div>
</Specimen>

<Specimen id="atelier/breakpoints">
  <div data-el="atelier/breakpoints" class="space-y-6">
    <table class="w-full border-collapse">
      <thead><tr><th class={th}>Grenze</th><th class={th}>Wirkung</th></tr></thead>
      <tbody>
        {#each BREAKPOINTS as b (b.rule)}
          <tr class={row}><td class={[td, 'font-at-zahl whitespace-nowrap']}>{b.rule}</td><td class={[td, 'text-at-text-2']}>{b.use}</td></tr>
        {/each}
      </tbody>
    </table>
    <div>
      <p class={[HEADLINE, 'mb-2']}>Containerabfragen der Bauteile</p>
      {#each CONTAINER_QUERIES as q (q.container)}
        <p class={['flex items-baseline gap-at-l12 py-at-l4', row]}><span class="w-20 shrink-0 font-semibold">{q.container}</span><span class="font-at-zahl text-at-status">{q.rule}</span><span class="ml-auto text-at-status text-at-text-2">{q.use}</span></p>
      {/each}
    </div>
  </div>
</Specimen>

<Specimen id="atelier/layers">
  <table data-el="atelier/layers" class="w-full border-collapse">
    <thead><tr><th class={th}>Ebene</th><th class={th}>Klasse</th><th class={th}>Element</th></tr></thead>
    <tbody>
      {#each LAYERS as l (l.z)}
        <tr class={row}><td class={[td, 'font-at-zahl']}>{l.z}</td><td class={td}><code class={token}>{l.cls}</code></td><td class={[td, 'text-at-text-2']}>{l.use}</td></tr>
      {/each}
    </tbody>
  </table>
</Specimen>
