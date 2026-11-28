<script>
  import { Icon, Surface, Paper, Grid, Button, Badge, CodeStamp, Chip, Segmented, EYEBROW } from '@designkatalog/kiste';
  import {
    ROLE_GROUPS,
    STATE_COLORS,
    SCORE_COLORS,
    CONTRAST_PAIRS,
    FONTS,
    TYPE_PATTERNS,
    WEIGHTS,
    DEVICES,
    TYPE_STEPS,
    ICON_STEPS,
    SIZE_LADDER,
    SPACING,
    COLUMNS,
    RADII,
    LINES,
    SHADOWS,
    MOTION,
    LAYERS,
  } from '@designkatalog/kiste/tokens';
  import Specimen from '../Specimen.svelte';

  const token = 'font-ki-code text-ki-klein text-ki-tinte-leise';
  const caption = 'text-ki-klein text-ki-tinte-leise';
  const th = 'ki-beschriftung py-2 pr-4 text-left align-bottom';
  const td = 'py-2 pr-4 align-middle';
  const row = 'border-t border-ki-papier-linie';

  // Balkenbreiten der Abstandsstufen (ganze Klassen)
  const spaceBar = { '--ki-a1': 'w-1', '--ki-a2': 'w-2', '--ki-a3': 'w-3', '--ki-a4': 'w-4', '--ki-a5': 'w-5', '--ki-a6': 'w-6', '--ki-a7': 'w-8', '--ki-a8': 'w-10', '--ki-a9': 'w-12' };
  // Balken der Größenleiter: Höhe aus der Marke, je Oberfläche über data-oberflaeche belegt
  const ladderBar = {
    '--ki-griff': 'h-ki-griff',
    '--ki-griff-klein': 'h-ki-griff-klein',
    '--ki-haupt': 'h-ki-haupt',
    '--ki-pille': 'h-ki-pille',
    '--ki-zustand': 'h-ki-zustand',
    '--ki-zeichen': 'h-ki-zeichen',
    '--ki-kachel': 'h-ki-kachel',
    '--ki-z-mass': 'h-ki-z-mass',
    '--ki-haltering': 'h-ki-haltering',
    '--ki-leuchte': 'h-ki-leuchte',
  };

  const icons = [
    ['table-cells-large', 'Markenzeichen, Karten'],
    ['house', 'Lager'],
    ['magnifying-glass', 'Suche'],
    ['qrcode', 'Scannen, Etiketten'],
    ['circle-minus', 'Verbrauch'],
    ['cart-shopping', 'Einkauf'],
    ['hourglass-half', 'Haltbarkeit, Warnung'],
    ['bell', 'Erinnerungen'],
    ['inbox', 'Ablage'],
    ['clock-rotate-left', 'zuletzt bewegt'],
    ['book-open', 'Katalog'],
    ['shapes', 'Kategorien'],
    ['list-check', 'Vorgänge'],
    ['circle-info', 'Hilfe'],
    ['gear', 'Einstellungen'],
    ['screwdriver-wrench', 'Verwaltung'],
    ['plus', 'Anlegen'],
    ['pen', 'Bearbeiten'],
    ['up-down-left-right', 'Bewegen'],
    ['trash-can', 'Löschen'],
    ['xmark', 'Schließen'],
    ['ellipsis-vertical', 'Mehr Aktionen'],
    ['brain', 'KI schlägt vor'],
    ['camera', 'Foto'],
    ['calendar-days', 'Kalender'],
    ['check', 'gut'],
    ['triangle-exclamation', 'Gefahr'],
    ['circle-exclamation', 'Fehler im Feld'],
    ['rotate', 'läuft'],
    ['plug-circle-xmark', 'keine Verbindung'],
    ['box-open', 'leer'],
    ['snowflake', 'Kühlschrank'],
    ['box', 'Karton'],
    ['jar', 'Vorrat'],
    ['seedling', 'Garten'],
    ['lock', 'gesperrt'],
  ];

  // Hell und Dunkel: welche Themen das Muster zeigt
  let theme = $state('beide');
  const themeOptions = [
    { value: 'beide', label: 'Beide' },
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];
  const shownThemes = $derived(
    [
      ['ki-hell', 'Hell', 'hell'],
      ['ki-dunkel', 'Dunkel', 'dunkel'],
    ].filter(([, , key]) => theme === 'beide' || theme === key),
  );

  // Kontraste: Thema der Liste
  let contrastTheme = $state('hell');
  const contrastOptions = [
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];
  const fmt = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const deviceIndex = { telefon: 0, tablet: 1, rechner: 2 };
  /** Ebene: Zahl als z-index, sonst das Wort */
  const layerName = (z) => (/^\d+$/.test(z) ? `z-index ${z}` : z);
</script>

<Specimen id="kiste/color-palette">
  <div class="space-y-6">
    {#each ROLE_GROUPS as group (group.name)}
      <div>
        <p class={[EYEBROW, 'mb-2']}>{group.name}</p>
        <Grid min={16} gap={3}>
          {#each group.roles as role (role.token)}
            <Surface class="flex h-full flex-col overflow-hidden">
              <div class={['h-14 shrink-0 border-b border-ki-papier-linie', role.bg]}></div>
              <div class="flex min-w-0 flex-1 flex-col gap-0.5 p-3">
                <code class="font-ki-code text-ki-klein text-ki-tinte">{role.token}</code>
                <span class="font-ki-code text-ki-klein whitespace-nowrap text-ki-tinte-leise">Hell {role.hell} · Dunkel {role.dunkel}</span>
                <span class="mt-1 text-ki-klein text-ki-tinte-weich">{role.use}</span>
              </div>
            </Surface>
          {/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="kiste/state-colors">
  <Grid min={13} gap={3}>
    {#each STATE_COLORS as state (state.name)}
      <Surface class="flex h-full flex-col gap-3 p-4">
        <div class="flex items-center gap-3">
          <span class={['inline-grid size-10 shrink-0 place-items-center rounded-ki-2 text-ki-auf-tinte', state.bg]}><Icon name={state.icon} /></span>
          <div class="min-w-0">
            <p class="font-semibold">{state.label}</p>
            <code class={token}>{state.token}</code>
          </div>
        </div>
        <p class={['flex items-center gap-2 rounded-ki-2 px-3 py-2 text-ki-klein font-semibold', state.softBg, state.text]}>
          <Icon name={state.icon} />Familie {state.family}
        </p>
        <p class="mt-auto text-ki-klein text-ki-tinte-weich">{state.use}</p>
      </Surface>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/score-colors">
  <Grid min={10} gap={3}>
    {#each SCORE_COLORS as score (score.token)}
      <Surface class="flex h-full flex-col overflow-hidden">
        <div class={['h-12 border-b border-ki-papier-linie', score.bg]}></div>
        <div class="flex flex-col gap-0.5 p-3">
          <code class="font-ki-code text-ki-klein">{score.token}</code>
          <span class="font-ki-code text-ki-klein whitespace-nowrap text-ki-tinte-leise">{score.value}</span>
          <span class="text-ki-klein text-ki-tinte-weich">{score.use}</span>
        </div>
      </Surface>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/color-modes">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <Segmented label="Themen zeigen" bind:value={theme} options={themeOptions} />
      <span class={caption}>Gewählt: {themeOptions.find((o) => o.value === theme)?.label}</span>
    </div>
    <Grid cols={{ base: 1, '@3xl': shownThemes.length }} gap={4}>
      {#each shownThemes as [cls, name] (cls)}
        <div class={[cls, 'ki-karo grid gap-4 rounded-ki-2 border border-ki-papier-linie p-5']}>
          <p class={EYEBROW}>{name}</p>
          <h4 class="text-ki-titel-2">Spülenschrank</h4>
          <div class="flex flex-wrap items-center gap-2">
            <CodeStamp code="S6P1" />
            <Chip label="Behälter" tone="messing" />
            <Chip label="Schrank" />
          </div>
          <Surface class="grid gap-2 p-4">
            <p class="font-medium">Geschirrtabs</p>
            <p class="text-ki-klein text-ki-tinte-weich"><b class="font-semibold text-ki-tinte">3</b> Karton, <b class="font-semibold text-ki-tinte">89</b> Tabs</p>
            <div class="flex flex-wrap gap-2">
              <Badge tone="gut">vorhanden</Badge>
              <Badge tone="warn">läuft in 3 Tagen ab</Badge>
            </div>
          </Surface>
          <div class="flex flex-wrap gap-2">
            <Button variant="primary" icon="plus">Hinzufügen</Button>
            <Button icon="up-down-left-right">Bewegen</Button>
          </div>
          <Surface recipe="schwebend" class="p-3 text-ki-klein">Schwebend mit Schatten tief</Surface>
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="kiste/contrast">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <Segmented label="Thema der Messung" bind:value={contrastTheme} options={contrastOptions} />
      <span class={caption}>Gewählt: {contrastOptions.find((o) => o.value === contrastTheme)?.label}; alle {CONTRAST_PAIRS.length} Paarungen bestehen ihr Soll</span>
    </div>
    <div class={[contrastTheme === 'hell' ? 'ki-hell' : 'ki-dunkel', 'rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4']}>
      <Grid min={20} gap={2}>
        {#each CONTRAST_PAIRS as pair, i (i)}
          {@const value = pair[contrastTheme]}
          <div class="flex h-full items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-2">
            <span
              class="inline-grid h-10 w-16 shrink-0 place-items-center rounded-ki-1 border border-ki-papier-linie font-semibold"
              style:background={`var(--ki-${pair.hinter})`}
              style:color={`var(--ki-${pair.vorder})`}
            >Aa</span>
            <span class="min-w-0 flex-1">
              <span class="block text-ki-klein font-medium">{pair.zweck}</span>
              <span class="block font-ki-code text-ki-klein ki-umbruch text-ki-tinte-leise">{pair.vorder} auf {pair.hinter}</span>
            </span>
            <span class="shrink-0 text-right font-ki-code text-ki-klein whitespace-nowrap">
              <b class={value >= pair.soll ? 'text-ki-gut' : 'text-ki-gefahr'}>{fmt(value)}:1</b>
              <span class="block text-ki-tinte-leise">Soll {fmt(pair.soll)}</span>
            </span>
          </div>
        {/each}
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/fonts">
  <div class="grid gap-4">
    {#each FONTS as font (font.name)}
      <Surface class="grid gap-3 p-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <p class="font-semibold">{font.name}</p>
          <code class={token}>{font.token}</code>
        </div>
        <p class={[font.cls, 'text-[2rem] leading-tight']}>{font.sample}</p>
        <div class="flex flex-wrap gap-x-6 gap-y-1">
          {#each font.weights as weight (weight)}
            <span class={[font.cls, 'text-ki-gross']} style:font-weight={weight}>{weight} Haltbar bis</span>
          {/each}
        </div>
        <p class="text-ki-klein text-ki-tinte-weich">{font.use}</p>
      </Surface>
    {/each}
    <Surface recipe="papier" class="p-4">
      <table class="w-full border-collapse text-ki-klein">
        <thead><tr><th class={th}>Gewicht</th><th class={th}>Einsatz</th></tr></thead>
        <tbody>
          {#each WEIGHTS as w (w.weight)}
            <tr class={row}><td class={[td, w.cls, 'whitespace-nowrap']}>{w.weight}</td><td class={td}>{w.use}</td></tr>
          {/each}
        </tbody>
      </table>
    </Surface>
  </div>
</Specimen>

<Specimen id="kiste/type-scale">
  <div class="space-y-6">
    <p class={caption}>Jede Spalte setzt die Größenleiter ihres Geräts (data-oberflaeche); Werte in px bei 100 %.</p>
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class="grid content-start gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
          <p class={EYEBROW}>{device.name} · {device.width}</p>
          {#each TYPE_STEPS as step (step.token)}
            <div class="grid gap-0.5 border-t border-ki-papier-linie pt-2">
              <span class={[step.cls, 'leading-tight']}>Geschirrtabs</span>
              <span class="font-ki-code text-[0.6875rem] text-ki-tinte-leise">{step.token} · {step.px[deviceIndex[device.id]]} px</span>
            </div>
          {/each}
          <div class="flex flex-wrap items-end gap-4 border-t border-ki-papier-linie pt-3">
            {#each ICON_STEPS as step (step.token)}
              <span class="grid justify-items-center gap-1">
                <Icon name="box-open" class={step.cls} />
                <span class="font-ki-code text-[0.6875rem] text-ki-tinte-leise">{step.px[deviceIndex[device.id]]}</span>
              </span>
            {/each}
          </div>
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="kiste/type-patterns">
  <Surface recipe="papier" class="p-4">
    <table class="w-full border-collapse">
      <thead><tr><th class={th}>Muster</th><th class={th}>Beispiel</th><th class={th}>Werte</th></tr></thead>
      <tbody>
        {#each TYPE_PATTERNS as p (p.name)}
          <tr class={row}>
            <td class={[td, 'text-ki-klein font-medium']}>{p.name}</td>
            <td class={td}><span class={p.cls}>{p.sample}</span></td>
            <td class={[td, 'text-ki-klein text-ki-tinte-weich']}>{p.note}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </Surface>
</Specimen>

<Specimen id="kiste/spacing-scale">
  <Surface recipe="papier" class="p-4">
    <table class="w-full border-collapse text-ki-klein">
      <thead><tr><th class={th}>Marke</th><th class={th}>px</th><th class={th}>Tailwind</th><th class={th}>Stufe</th><th class={th}>Hinweis</th></tr></thead>
      <tbody>
        {#each SPACING as s (s.token)}
          <tr class={row}>
            <td class={[td, 'font-ki-code whitespace-nowrap']}>{s.token}</td>
            <td class={[td, 'ki-zahl whitespace-nowrap']}>{s.px}</td>
            <td class={[td, 'font-ki-code whitespace-nowrap']}>{s.tw}</td>
            <td class={td}><span class={['block h-4 rounded-ki-1 bg-ki-messing', spaceBar[s.token]]}></span></td>
            <td class={[td, 'text-ki-tinte-weich']}>{s.note ?? ''}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </Surface>
</Specimen>

<Specimen id="kiste/size-ladder">
  <div class="space-y-6">
    <p class={caption}>Dieselben Marken in drei Belegungen. Die Balken haben die echte Höhe der jeweiligen Fassung.</p>
    <Surface recipe="papier" class="overflow-x-auto p-4">
      <table class="w-full border-collapse text-ki-klein">
        <thead>
          <tr>
            <th class={th}>Marke</th>
            {#each DEVICES as device (device.id)}<th class={th}>{device.name}</th>{/each}
            <th class={th}>Einsatz</th>
          </tr>
        </thead>
        <tbody>
          {#each SIZE_LADDER as s (s.token)}
            <tr class={row}>
              <td class={[td, 'font-ki-code whitespace-nowrap']}>{s.token}</td>
              {#each DEVICES as device, i (device.id)}
                <td class={td} data-oberflaeche={device.surface}>
                  <span class="flex items-center gap-2">
                    <span class={['block w-6 shrink-0 rounded-ki-1 bg-ki-tinte', ladderBar[s.token]]}></span>
                    <span class="ki-zahl whitespace-nowrap">{s.px[i]} px</span>
                  </span>
                </td>
              {/each}
              <td class={[td, 'text-ki-tinte-weich']}>{s.use}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </Surface>
    <div>
      <p class={[EYEBROW, 'mb-2']}>Spalten der Rechner-Hülle</p>
      <div class="grid gap-2">
        {#each COLUMNS as c (c.token)}
          <div class="grid grid-cols-[10rem_minmax(0,1fr)_16rem] items-center gap-3 text-ki-klein">
            <code class="font-ki-code whitespace-nowrap">{c.token} · {c.px}</code>
            <span class="block h-3 max-w-full rounded-ki-1 border border-ki-papier-linie bg-ki-papier-tief" style:width={`${c.px / 16}rem`}></span>
            <span class="text-ki-tinte-weich">{c.use}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/radius-scale">
  <Grid min={12} gap={3}>
    {#each RADII as r (r.token)}
      <div class="flex h-full flex-col gap-2">
        <span class={['block h-16 border border-ki-papier-linie bg-ki-papier-weich shadow-ki-hub', r.cls, r.token === '50 %' && 'w-16']}></span>
        <code class={token}>{r.token} · {r.px}</code>
        <span class="text-ki-klein text-ki-tinte-weich">{r.use}</span>
      </div>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/line-styles">
  <Grid min={13} gap={3}>
    {#each LINES as l (l.name)}
      <div class="flex h-full flex-col gap-2">
        <span class={['block h-16 rounded-ki-2 bg-ki-papier', l.cls]}></span>
        <p class="text-ki-klein font-medium">{l.name}</p>
        <code class={token}>{l.token}</code>
        <span class="text-ki-klein text-ki-tinte-weich">{l.use}</span>
      </div>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/shadows">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={4}>
    {#each ['ki-hell', 'ki-dunkel'] as cls (cls)}
      <div class={[cls, 'ki-karo grid gap-6 rounded-ki-2 border border-ki-papier-linie p-6']}>
        <p class={EYEBROW}>{cls === 'ki-hell' ? 'Hell' : 'Dunkel'}</p>
        {#each SHADOWS as s (s.token)}
          <div class={['grid gap-1 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4', s.cls]}>
            <code class="font-ki-code text-ki-klein">{s.token}</code>
            <span class="text-ki-klein text-ki-tinte-weich">{s.use}</span>
          </div>
        {/each}
      </div>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/surface">
  <Grid min={13} gap={4}>
    {#each [['papier', 'Papier', 'Felder, Knöpfe, Fenster, Blätter'], ['karte', 'Karte', 'Karten, Zeilen, Kacheln, Flächen'], ['tief', 'vertieft', 'Band, Hinweis neutral, Bildgrund'], ['gehoben', 'gehoben', 'Auswahlliste, Kalender, Anmeldung'], ['schwebend', 'schwebend', 'Blatt, Fenster, Schublade'], ['nacht', 'Nacht', 'Scanner, Bildbetrachter']] as [recipe, name, use] (recipe)}
      <Surface recipe={recipe} class="flex h-full min-h-28 flex-col gap-1 p-4">
        <p class="font-semibold">{name}</p>
        <code class="font-ki-code text-ki-klein opacity-80">recipe="{recipe}"</code>
        <span class="mt-auto text-ki-klein opacity-90">{use}</span>
      </Surface>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/paper" bleed>
  <div class="grid gap-0 @container">
    <Grid cols={{ base: 1, '@3xl': 2 }} gap={0}>
      <Paper class="grid min-h-48 content-start gap-2 rounded-tl-ki-2 border-b border-ki-papier-linie p-6">
        <p class={EYEBROW}>grid (Vorgabe)</p>
        <p class="text-ki-titel-2 ki-titelschrift">Papier trägt</p>
        <p class="text-ki-klein text-ki-tinte-weich">Karoraster alle 32 px in --ki-raster-linie</p>
      </Paper>
      <Paper grid={false} class="grid min-h-48 content-start gap-2 rounded-tr-ki-2 border-b border-l border-ki-papier-linie p-6">
        <p class={EYEBROW}>grid=false</p>
        <p class="text-ki-titel-2 ki-titelschrift">Glattes Papier</p>
        <p class="text-ki-klein text-ki-tinte-weich">für Felder, Fenster und Blätter</p>
      </Paper>
    </Grid>
    <div class="ki-dunkel">
      <Paper class="grid min-h-32 content-start gap-2 rounded-b-ki-2 p-6">
        <p class={EYEBROW}>Dunkel</p>
        <p class="text-ki-titel-2 ki-titelschrift">Tinte schreibt</p>
      </Paper>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/icon">
  <div class="space-y-4">
    <Grid min={13} gap={2}>
      {#each icons as [name, use] (name)}
        <div class="flex h-full items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-2">
          <Icon {name} fixed class="text-ki-icon-gross text-ki-tinte-weich" />
          <span class="min-w-0">
            <span class="block text-ki-klein">{use}</span>
            <code class="block truncate font-ki-code text-[0.6875rem] text-ki-tinte-leise">fa-{name}</code>
          </span>
        </div>
      {/each}
    </Grid>
    <div class="flex flex-wrap items-center gap-6 text-ki-klein">
      <span class="flex items-center gap-2"><Icon name="rotate" spin class="text-ki-tinte-leise" />dreht sich (läuft), steht bei verringerter Bewegung</span>
      <span class="flex items-center gap-2"><Icon name="circle-info" label="Hilfe" class="text-ki-hilfe" />mit Namen für Vorleser</span>
      <span class="flex items-center gap-2 text-ki-messing-schrift"><Icon name="bookmark" variant="regular" />regular, erbt die Farbe</span>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/motion-tokens">
  <div class="grid gap-4">
    <Surface recipe="papier" class="p-4">
      <table class="w-full border-collapse text-ki-klein">
        <thead><tr><th class={th}>Stelle</th><th class={th}>Wert</th><th class={th}>Einsatz</th></tr></thead>
        <tbody>
          {#each MOTION as m (m.name)}
            <tr class={row}><td class={[td, 'font-medium']}>{m.name}</td><td class={[td, 'font-ki-code']}>{m.value}</td><td class={[td, 'text-ki-tinte-weich']}>{m.use}</td></tr>
          {/each}
        </tbody>
      </table>
    </Surface>
    <div class="flex flex-wrap items-center gap-4">
      <span class="block h-4 w-40 animate-ki-puls rounded-ki-2 bg-ki-papier-tief" aria-hidden="true"></span>
      <span class={caption}>Skelett-Puls</span>
      <Button>Drücken: schrumpft nur am Handy</Button>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/breakpoints">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={3}>
    {#each DEVICES as device (device.id)}
      <Surface class="flex h-full flex-col gap-2 p-4">
        <p class="flex items-center gap-2 font-semibold">
          <Icon name={device.id === 'telefon' ? 'mobile-screen' : device.id === 'tablet' ? 'tablet-screen-button' : 'display'} />{device.name}
        </p>
        <p class="text-ki-klein"><span class="ki-zahl font-semibold whitespace-nowrap">{device.width}</span> geprüft, {device.range}</p>
        <p class="text-ki-klein text-ki-tinte-weich">{device.shell}, Größenleiter {device.name}</p>
        <code class="mt-auto font-ki-code text-ki-klein text-ki-tinte-leise">data-oberflaeche="{device.surface}"</code>
      </Surface>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/layers">
  <div class="grid gap-1">
    {#each LAYERS as layer, i (layer.z)}
      <div class="grid grid-cols-[8rem_minmax(0,1fr)] items-center gap-3">
        <span class="font-ki-code text-ki-klein whitespace-nowrap">{layerName(layer.z)}</span>
        <span class="block rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-1.5 text-ki-klein shadow-ki-hub" style:margin-left={`${i * 0.75}rem`}>{layer.use}</span>
      </div>
    {/each}
  </div>
</Specimen>
