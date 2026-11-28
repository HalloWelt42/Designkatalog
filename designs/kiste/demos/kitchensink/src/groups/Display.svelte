<script>
  import { Badge, CodeStamp, Chip, Counter, Stat, Amount, Score, StatusLight, Surface, Grid, Icon, EYEBROW } from '@designkatalog/kiste';
  import {
    Appearance,
    Avatar,
    AvatarGroup,
    EntryList,
    EntryRow,
    EntryCard,
    Panel,
    QuantityBlock,
    FillLevel,
    Properties,
    History,
    ImageGrid,
    Carousel,
    LabelTag,
    DataTable,
    Accordion,
    Collapse,
    MediaObject,
    Testimonial,
    Log,
    LogRow,
    Button,
    IconButton,
  } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const row = 'flex flex-wrap items-center gap-3';
  const caption = 'text-ki-klein text-ki-tinte-leise';
  const token = 'font-ki-code text-ki-klein text-ki-tinte-leise';

  let categories = $state(['Haushaltsmittel', 'Küche']);
  let opened = $state('');

  // Stufe 2
  const fassung = 'grid min-w-0 content-start gap-2';
  const tones = ['keiner', 'messing', 'moos', 'ochsenblut', 'tinte'];
  const toneNames = { keiner: 'kein Farbton', messing: 'Messing', moos: 'Moos', ochsenblut: 'Ochsenblut', tinte: 'Tinte' };
  let rowPicked = $state(['milch']);
  let rowOpened = $state('');
  let level = $state(60);
  let levelSet = $state(60);
  let used = $state(89);

  // Protokoll
  let log = $state([
    { id: 'l3', icon: 'barcode', level: 'info', text: 'Unbekannter Code', detail: 'nichts gebucht', time: '10:04', quiet: true },
    { id: 'l2', icon: 'check', level: 'gut', text: 'Milch eingebucht', detail: '+1 · Kühlschrank', time: '10:03' },
    { id: 'l1', icon: 'triangle-exclamation', level: 'warn', text: 'Joghurt läuft in 2 Tagen ab', detail: 'Kühlschrank', time: '10:01' },
  ]);
  let logCount = 3;
  function addLog() {
    logCount++;
    log = [{ id: `l${logCount}`, icon: 'check', level: 'gut', text: `Haferflocken eingebucht (${logCount})`, detail: '+1 · Vorrat', time: `10:${String(logCount + 2).padStart(2, '0')}` }, ...log];
  }
  let imagesPicked = $state(['g2']);
  let viewed = $state('');
  let tablePicked = $state(['joghurt']);
  let bought = $state(['milch']);
  let openFaq = $state(['haltbar']);
  let openMany = $state(['menge', 'ort']);
  let moreOpen = $state(false);
  const fridge = [
    { id: 'milch', name: 'Milch', code: 'M3T7', icon: 'cow', amount: [{ value: 3, unit: 'Tetrapack' }, { value: '2,8', unit: 'l' }], mark: { tone: 'warn', label: 'Läuft in 7 Tagen ab' } },
    { id: 'joghurt', name: 'Joghurt', code: 'Y2G6', icon: 'jar', amount: [{ value: 4, unit: 'Becher' }], mark: { tone: 'warn', label: 'Läuft in 3 Tagen ab' } },
    { id: 'kaese', name: 'Käse', code: 'C5R8', icon: 'cheese', amount: [{ value: 1, unit: 'Stück' }], mark: { tone: 'gefahr', label: 'Abgelaufen' } },
    { id: 'butter', name: 'Butter', code: 'B6H2', icon: 'cube', amount: [], state: 'leer' },
    { id: 'eier', name: 'Eier', code: 'E9C4', icon: 'egg', amount: [{ value: 2, unit: 'Schachteln' }, { value: 16, unit: 'Eier' }] },
  ];
  const props = [
    { key: 'Inhalt je Karton', value: '30 Tabs', note: 'Kosmetik- und Haushaltsdatenbank' },
    { key: 'Mindestbestand', value: '1 Karton' },
    { key: 'Bestandswert', value: '16,29 EUR', computed: true },
    { key: 'Seriennummer', value: 'BM-2024-00071-A-7731-0042-DE' },
  ];
  const history = [
    { when: 'heute 09:58', who: 'Alex', text: '1 Tab verbraucht, 89 übrig' },
    { when: 'gestern 18:12', who: 'Kim', text: 'Bewegt', from: 'Vorratsschrank', to: 'Spülenschrank' },
    { when: '12.09.2026', who: 'Alex', text: '3 Karton eingekauft für 5,49 EUR je Karton, gebucht im Haushalt Zuhause mit Beleg aus dem Markt an der Ecke' },
  ];
  const images = [
    { id: 'g1', alt: 'Werkbank mit Werkzeug', bild: 'b4', cover: true },
    { id: 'g2', alt: 'Becher am Fenster', bild: 'b6' },
    { id: 'g3', alt: 'Orangen in der Kiste', bild: 'n8' },
  ];
  const slides = [
    { id: 's1', alt: 'Werkbank mit Werkzeug', bild: 'b4', caption: 'Werkbank in der Garage' },
    { id: 's2', alt: 'Orangen in der Kiste', bild: 'n8', caption: 'Obstkiste im Keller' },
    { id: 's3', alt: 'Brot auf dem Brett', bild: 'v7', caption: 'Brotkasten in der Küche' },
    { id: 's4', alt: 'Bücherregal', bild: 'b3', caption: 'Regal im Arbeitszimmer' },
  ];
  const columns = [
    { key: 'ort', label: 'Ort' },
    { key: 'menge', label: 'Menge', numeric: true },
    { key: 'haltbar', label: 'Haltbar bis', nowrap: true },
  ];
  const tableRows = [
    { id: 'joghurt', name: 'Joghurt', icon: 'jar', ort: 'Kühlschrank', menge: { amount: [{ value: 4, unit: 'Becher' }] }, haltbar: { badge: { tone: 'warn', label: '06.10.2026' } } },
    { id: 'milch', name: 'Milch', icon: 'cow', ort: 'Kühlschrank', menge: { amount: [{ value: '2,8', unit: 'l' }] }, haltbar: { badge: { tone: 'warn', label: '10.10.2026' } } },
    { id: 'kaese', name: 'Käse', icon: 'cheese', ort: 'Kühlschrank', menge: { amount: [{ value: 1, unit: 'Stück' }] }, haltbar: { badge: { tone: 'gefahr', label: 'abgelaufen' } } },
    { id: 'butter', name: 'Butter', icon: 'cube', ort: 'Kühlschrank', menge: { amount: [] }, haltbar: 'kein Datum', empty: true },
  ];
</script>

<Specimen id="kiste/badge">
  <div class="space-y-4">
    <div class={row}>
      <Badge tone="gut">vorhanden</Badge>
      <Badge tone="warn">läuft in 3 Tagen ab</Badge>
      <Badge tone="gefahr">abgelaufen</Badge>
      <Badge tone="hilfe">neu im Katalog</Badge>
      <Badge>leer</Badge>
      <Badge tone="warn" icon="calendar-days">10.10.2026</Badge>
    </div>
    <div class={row}>
      <code class={token}>messing-voll (Auszeichnung auf getöntem Grund)</code>
      <Badge tone="messing-voll">Empfohlen</Badge>
      <span class="inline-flex items-center gap-2 rounded-ki-2 bg-ki-messing-flaeche px-3 py-2"><Badge tone="warn" icon="star">warn</Badge><Badge tone="messing-voll">messing-voll</Badge></span>
    </div>
    <div class={row}>
      <code class={token}>round (Zeichen am Zeilenende)</code>
      <Badge round tone="gut" label="Bestand reicht" />
      <Badge round tone="warn" label="Läuft in 7 Tagen ab" />
      <Badge round tone="gefahr" label="Abgelaufen" />
      <Badge round label="Leer" />
    </div>
    <div class="ki-dunkel ki-karo flex flex-wrap items-center gap-3 rounded-ki-2 border border-ki-papier-linie p-4">
      <span class={EYEBROW}>Dunkel</span>
      <Badge tone="gut">vorhanden</Badge>
      <Badge tone="warn">läuft in 3 Tagen ab</Badge>
      <Badge tone="gefahr">abgelaufen</Badge>
      <Badge>leer</Badge>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/code-stamp">
  <div class="space-y-4">
    <div class={row}>
      <CodeStamp code="T9B5" />
      <CodeStamp code="R4K2" />
      <CodeStamp code="W7K2" large />
      <span class="text-ki-titel-2 ki-titelschrift">Im Titel <CodeStamp code="S6P1" /></span>
    </div>
    <div class={row}>
      <span class="inline-grid gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-etikett p-4 text-ki-etikett-tinte">
        <span class="font-ki-code text-[0.6875rem] tracking-[0.12em] uppercase">Etikett</span>
        <CodeStamp code="T9B5" large printed />
      </span>
      <span class={caption}>gedruckt: dunkel auf Weiß, in beiden Themen gleich</span>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/chip">
  <div class="space-y-4">
    <div class={row}>
      <Chip label="Behälter" tone="messing" />
      <Chip label="Lebensmittel" tone="moos" />
      <Chip label="Gefahrstoff" tone="ochsenblut" icon="triangle-exclamation" />
      <Chip label="Schrank" />
      <Chip label="Bücher" count={30} />
    </div>
    <div class={row}>
      <code class={token}>mit Entfernen</code>
      {#each categories as c (c)}
        <Chip label={c} onremove={() => (categories = categories.filter((x) => x !== c))} />
      {/each}
      {#if categories.length < 2}
        <button type="button" class="text-ki-klein font-semibold text-ki-messing-schrift underline" onclick={() => (categories = ['Haushaltsmittel', 'Küche'])}>zurücksetzen</button>
      {/if}
    </div>
    <p class={caption}>Als Wahl (Filter): Wahlreihe mit look pills oder Umschalter als Pille, beide in der Gruppe Aktionen.</p>
  </div>
</Specimen>

<Specimen id="kiste/counter">
  <div class="space-y-3">
    <div class={row}>
      <span class="flex items-center gap-2 text-ki-klein">Küche <Counter value={34} tone="leise" /></span>
      <span class="flex items-center gap-2 text-ki-klein">Wohnung <Counter value={1148} tone="leise" label="Gegenstände" /></span>
      <span class="flex items-center gap-2 rounded-ki-voll border border-ki-papier-linie px-3 py-1 text-ki-klein">Alle <Counter value={50} tone="pille" /></span>
      <span class="flex items-center gap-2 rounded-ki-2 bg-ki-tinte px-3 py-1 text-ki-klein text-ki-auf-tinte">Spülenschrank <Counter value={4} tone="pille" /></span>
      <span class="text-ki-klein"><Counter value={2} tone="stark" /> Einträge, <Counter value={4} tone="stark" /> Gegenstände</span>
    </div>
    <div class={row}>
      <span class="flex items-center gap-2 text-ki-klein">Ungelesen <Counter value={3} tone="marke" label="neu" /></span>
      <span class="flex items-center gap-2 text-ki-klein">Viele <Counter value="99+" tone="marke" label="neu" /></span>
      <span class="flex items-center gap-2 rounded-ki-2 bg-ki-tinte px-3 py-1 text-ki-klein text-ki-auf-tinte">Gewählt <Counter value={12} tone="marke-auf-tinte" label="neu" /></span>
    </div>
    <p class={caption}>Tausenderpunkt, Tabellenziffern, nie umbrochen.</p>
  </div>
</Specimen>

<Specimen id="kiste/stat">
  <div class="space-y-5">
    <Grid pattern="kacheln">
      <Stat value={4} label="Einkauf" icon="cart-shopping" href="#el-kiste-stat" />
      <Stat value={3} label="bald fällig" icon="hourglass-half" tone="warn" href="#el-kiste-stat" />
      <Stat value={3} label="in der Ablage" icon="inbox" onclick={() => (opened = 'Ablage')} />
      <Stat value={1148} label="Gegenstände im Lager insgesamt" icon="box" />
    </Grid>
    <p class={caption}>Zuletzt geöffnet: {opened || 'nichts'} · Hover eine Papierstufe tiefer, Fokus Messing, bald fällig ohne Messingrand</p>
    <div data-oberflaeche="handy" class="grid max-w-[22.5rem] gap-2">
      <span class={EYEBROW}>Telefon: drei je Reihe, 96 hoch</span>
      <Grid pattern="handy-kacheln">
        <Stat value={4} label="Einkauf" icon="cart-shopping" />
        <Stat value={3} label="bald fällig" icon="hourglass-half" tone="warn" />
        <Stat value={3} label="Ablage" icon="inbox" />
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/amount">
  <div class="space-y-3">
    <div class={row}>
      <Amount parts={[{ value: 89, unit: 'Tabs' }]} />
      <Amount parts={[{ value: 3, unit: 'Karton' }, { value: 89, unit: 'Tabs' }]} />
      <Amount parts={[{ value: '2,5', unit: 'kg' }]} />
      <Amount empty />
      <Amount parts={[{ value: 1250, unit: 'ml' }]} class="text-ki-gross" />
    </div>
    <Surface class="flex items-center gap-3 p-3">
      <Icon name="jar" class="text-ki-tinte-leise" />
      <span class="min-w-0 flex-1 font-medium">Geschirrtabs</span>
      <Amount parts={[{ value: 3, unit: 'Karton' }, { value: 89, unit: 'Tabs' }]} class="text-ki-klein text-ki-tinte-weich" />
    </Surface>
  </div>
</Specimen>

<Specimen id="kiste/score">
  <div class="space-y-4">
    <div class={row}>
      {#each ['a', 'b', 'c', 'd', 'e'] as s (s)}<Score stufe={s} />{/each}
    </div>
    <div class={row}>
      {#each [1, 2, 3, 4] as s (s)}<Score system="verarbeitung" stufe={s} />{/each}
    </div>
    <div class="grid max-w-xl gap-2">
      <Score stufe="c" class="text-ki-gross" />
      <p class="text-ki-klein text-ki-tinte-weich">Stufe C von A bis E: mittlere Nährwerte im Vergleich zu ähnlichen Lebensmitteln. Herkunft: Lebensmitteldatenbank.</p>
    </div>
    <div class="ki-dunkel ki-karo flex flex-wrap items-center gap-3 rounded-ki-2 border border-ki-papier-linie p-4">
      <span class={EYEBROW}>Dunkel</span>
      <Score stufe="b" />
      <Score system="verarbeitung" stufe={1} />
    </div>
  </div>
</Specimen>

<Specimen id="kiste/status-light">
  <div class="space-y-3">
    <div class={row}>
      <StatusLight state="verbunden">verbunden</StatusLight>
      <StatusLight state="last">hohe Last</StatusLight>
      <StatusLight state="getrennt">getrennt</StatusLight>
      <StatusLight state="verbunden" label="Verbunden" />
    </div>
    <div class="flex w-56 items-center gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-2 font-ki-code text-ki-klein text-ki-tinte-leise">
      <StatusLight state="verbunden" label="Verbunden" />v1.0.117
    </div>
  </div>
</Specimen>

<Specimen id="kiste/appearance">
  <div class="space-y-5">
    <div class="flex flex-wrap items-start gap-4">
      {#each tones as tone (tone)}
        <span class="grid justify-items-center gap-1"><Appearance icon="snowflake" {tone} /><span class={caption}>{toneNames[tone]}</span></span>
      {/each}
      <span class="grid justify-items-center gap-1"><Appearance /><span class={caption}>nichts</span></span>
      <span class="grid justify-items-center gap-1">
        <Appearance label="Foto der Werkbank">{#snippet image()}<Bild bild={bildFuer('b4')} />{/snippet}</Appearance>
        <span class={caption}>Bild</span>
      </span>
      <span class="grid justify-items-center gap-1"><Appearance icon="cube" dim /><span class={caption}>leer, 55 %</span></span>
      <span class="grid justify-items-center gap-1"><Appearance icon="cow" selected /><span class={caption}>gewählt</span></span>
    </div>
    <div class="flex flex-wrap items-end gap-6">
      <span class="grid justify-items-center gap-1"><Appearance icon="box" tone="moos" size="kompakt" /><code class={token}>kompakt 24</code></span>
      <span class="grid justify-items-center gap-1"><Appearance icon="box" tone="moos" /><code class={token}>Leiter</code></span>
      <span class="grid justify-items-center gap-1"><Appearance icon="box" tone="moos" size="gross" /><code class={token}>groß 64</code></span>
    </div>
    <div class="grid grid-cols-3 gap-4">
      {#each [['handy', 'Telefon 44'], ['tablet', 'Tablet 40'], ['rechner', 'Rechner 34']] as [o, t] (o)}
        <div data-oberflaeche={o} class="flex items-center gap-3"><Appearance icon="kitchen-set" tone="messing" /><span class={caption}>{t}</span></div>
      {/each}
    </div>
  </div>
</Specimen>

<Specimen id="kiste/avatar">
  <div class="space-y-4">
    <div class={row}>
      <Avatar name="Alex" size="sm" />
      <Avatar name="Alex" />
      <Avatar name="Alex" size="lg" />
      <Avatar name="Kim" tone="moos" size="lg" status="verbunden" />
      <Avatar name="Robin" tone="ochsenblut" status="last" />
      <Avatar name="Sam" tone="tinte" status="getrennt" />
      <Avatar name="Jo" tone="papier" />
      <Avatar name="Werkstatt" size="lg">{#snippet image()}<Bild bild={bildFuer('b4')} />{/snippet}</Avatar>
    </div>
    <p class={caption}>Größen 24, 30, 44; Leuchte für angemeldet, beschäftigt, abwesend; Bild eingepasst</p>
  </div>
</Specimen>

<Specimen id="kiste/avatar-group">
  <div class={row}>
    <AvatarGroup people={[{ name: 'Alex' }, { name: 'Kim', tone: 'moos' }, { name: 'Robin', tone: 'ochsenblut' }]} />
    <AvatarGroup size="lg" max={3} people={[{ name: 'Alex' }, { name: 'Kim', tone: 'moos' }, { name: 'Robin', tone: 'ochsenblut' }, { name: 'Sam', tone: 'tinte' }, { name: 'Jo' }, { name: 'Lea', tone: 'moos' }]} />
    <AvatarGroup size="sm" people={[{ name: 'Alex' }, { name: 'Kim', tone: 'moos' }]} />
  </div>
</Specimen>

<Specimen id="kiste/entry-list">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class={fassung}>
      <span class={EYEBROW}>Telefon: Zeilen</span>
      <EntryList label="Inhalt Kühlschrank">
        {#each fridge.slice(0, 3) as e (e.id)}<EntryRow name={e.name} code={e.code} icon={e.icon} amount={e.amount} mark={e.mark} href="#el-kiste-entry-list" />{/each}
      </EntryList>
    </div>
    <div data-oberflaeche="rechner" class={fassung}>
      <span class={EYEBROW}>Rechner: kompakt</span>
      <EntryList variant="kompakt" label="Inhalt Kühlschrank kompakt">
        {#each fridge as e (e.id)}<EntryRow name={e.name} code={e.code} icon={e.icon} amount={e.amount} mark={e.mark} state={e.state} href="#el-kiste-entry-list" />{/each}
      </EntryList>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/entry-row">
  <div class="space-y-5">
    <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
      <div data-oberflaeche="handy" class={fassung}>
        <span class={EYEBROW}>Telefon: Zustände</span>
        <EntryList label="Zustände">
          <EntryRow name="Kühlschrank" code="R2D5" icon="snowflake" tone="messing" sub="5 Einträge, 10 Gegenstände" mark={{ tone: 'warn', label: 'Läuft in 7 Tagen ab' }} href="#el-kiste-entry-row" />
          <EntryRow name="Butter" code="B6H2" icon="cube" amount={[]} state="leer" href="#el-kiste-entry-row" />
          <EntryRow name="Eier aus dem Hofladen am Ortsrand, Freilandhaltung" code="E9C4" icon="egg" amount={[{ value: 2, unit: 'Schachteln' }, { value: 16, unit: 'Eier' }]} href="#el-kiste-entry-row" />
          <EntryRow name="Vorratsschrank" code="V4K8" icon="box" state="ziel" sub="Hierhin bewegen" onclick={() => (rowOpened = 'Vorratsschrank')} />
        </EntryList>
      </div>
      <div data-oberflaeche="handy" class={fassung}>
        <span class={EYEBROW}>Mehrfachauswahl, bedienbar</span>
        <EntryList label="Auswahl">
          {#each fridge.slice(0, 3) as e (e.id)}
            <EntryRow
              name={e.name}
              code={e.code}
              icon={e.icon}
              amount={e.amount}
              state={rowPicked.includes(e.id) ? 'gewaehlt' : 'normal'}
              onclick={() => (rowPicked = rowPicked.includes(e.id) ? rowPicked.filter((x) => x !== e.id) : [...rowPicked, e.id])}
            />
          {/each}
          <EntryRow name="Geschirrtabs" code="T9B5" icon="jar" amount={[{ value: 89, unit: 'Tabs' }]} href="#el-kiste-entry-row">
            {#snippet actions()}<IconButton label="Aktionen zu Geschirrtabs" icon="ellipsis-vertical" variant="bare" size="sm" onclick={() => (rowOpened = 'Aktionen Geschirrtabs')} />{/snippet}
          </EntryRow>
        </EntryList>
        <p class={caption}>Gewählt: {rowPicked.length ? rowPicked.map((id) => fridge.find((f) => f.id === id).name).join(', ') : 'keine'} · Zuletzt: {rowOpened || 'nichts'}</p>
      </div>
    </div>
    <div data-oberflaeche="rechner" class="grid max-w-[34rem] gap-2">
      <span class={EYEBROW}>Rechner: kompakt mit Zuständen</span>
      <EntryList variant="kompakt" label="Kompakt">
        <EntryRow name="Milch" code="M3T7" icon="cow" amount={[{ value: 3, unit: 'Tetrapack' }]} href="#el-kiste-entry-row" />
        <EntryRow name="Butter" code="B6H2" icon="cube" amount={[]} state="leer" href="#el-kiste-entry-row" />
        <EntryRow name="Käse" code="C5R8" icon="cheese" amount={[{ value: 1, unit: 'Stück' }]} state="gewaehlt" href="#el-kiste-entry-row" />
        <EntryRow name="Spülenschrank" code="S6P1" icon="sink" state="ziel" sub="Ziel" href="#el-kiste-entry-row" />
      </EntryList>
    </div>
    <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
      <div data-oberflaeche="rechner" class="grid min-w-0 gap-2">
        <span class={EYEBROW}>Kompakt, Unterzeile unter dem Namen, Datum in Mono</span>
        <EntryList variant="kompakt" label="Beiträge">
          <EntryRow subBelow name="Ordnung im Vorratsschrank: drei Fächer, ein Code" sub="Haushalt · 6 Min. Lesezeit" stamp="12.11.2026" datetime="2026-11-12" icon="book-open" href="#el-kiste-entry-row" />
          <EntryRow subBelow name="Etiketten drucken, die lange halten" sub="Werkstatt · 4 Min. Lesezeit" stamp="08.11.2026" datetime="2026-11-08" icon="tag" state="gewaehlt" href="#el-kiste-entry-row" />
          <EntryRow subBelow name="Wintersachen im Keller" sub="Keller · 3 Min. Lesezeit" stamp="02.11.2026" datetime="2026-11-02" icon="box" href="#el-kiste-entry-row" />
        </EntryList>
      </div>
      <div data-oberflaeche="rechner" class="grid min-w-0 gap-2">
        <span class={EYEBROW}>Mit Nutzerbild, Zeit und Zahl ungelesen</span>
        <EntryList variant="kompakt" label="Unterhaltungen">
          <EntryRow subBelow name="Kim" avatar={{ name: 'Kim', tone: 'moos', status: 'verbunden' }} sub="Die Leiter steht wieder im Keller." stamp="09:42" count={2} countLabel="ungelesen" href="#el-kiste-entry-row" />
          <EntryRow subBelow name="Robin" avatar={{ name: 'Robin', tone: 'ochsenblut' }} sub="Danke für die Liste!" stamp="gestern" state="gewaehlt" count={1} countLabel="ungelesen" href="#el-kiste-entry-row" />
          <EntryRow subBelow name="Alex" avatar={{ name: 'Alex' }} sub="Bis morgen" stamp="Mo" href="#el-kiste-entry-row" />
        </EntryList>
      </div>
    </div>
    <div data-oberflaeche="handy" class={[fassung, 'max-w-[22.5rem]']}>
      <span class={EYEBROW}>Telefon: Karte mit Nutzerbild und Zahl</span>
      <EntryList label="Unterhaltungen am Telefon">
        <EntryRow name="Kim" avatar={{ name: 'Kim', tone: 'moos' }} sub="Die Leiter steht wieder im Keller." stamp="09:42" count={2} countLabel="ungelesen" href="#el-kiste-entry-row" />
      </EntryList>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/entry-card">
  <div class="space-y-5">
    <Grid pattern="karten">
      <EntryCard name="Wohnung" code="W7K2" icon="house" sub="6 Räume, 148 Gegenstände" href="#el-kiste-entry-card" />
      <EntryCard name="Garten" code="N2H7" icon="seedling" tone="moos" sub="9 Gegenstände" href="#el-kiste-entry-card" />
      <EntryCard name="Milch" code="M3T7" icon="cow" badge={{ tone: 'warn', label: 'haltbar bis 10.10.2026' }} amount={[{ value: 3, unit: 'Tetrapack' }, { value: '2,8', unit: 'l' }]} href="#el-kiste-entry-card" />
      <EntryCard name="Butter" code="B6H2" icon="cube" sub="aufgebraucht" amount={[]} state="leer" href="#el-kiste-entry-card" />
      <EntryCard name="Käse" code="C5R8" icon="cheese" badge={{ tone: 'gefahr', label: 'abgelaufen' }} amount={[{ value: 1, unit: 'Stück' }]} state="gewaehlt" href="#el-kiste-entry-card" />
    </Grid>
    <span class={EYEBROW}>Gegenstandskarte mit Foto</span>
    <Grid pattern="karten">
      <EntryCard name="Bohrmaschine" code="B8W3" icon="hammer" sub="Werkbank, Garage" amount={[{ value: 1, unit: 'Stück' }]} href="#el-kiste-entry-card">
        {#snippet cover()}<Bild bild={bildFuer('b4')} />{/snippet}
      </EntryCard>
      <EntryCard name="Orangen" code="R4K2" icon="seedling" tone="moos" badge={{ tone: 'gut', label: 'vorhanden' }} amount={[{ value: '1,5', unit: 'kg' }]} href="#el-kiste-entry-card">
        {#snippet cover()}<Bild bild={bildFuer('n8')} />{/snippet}
      </EntryCard>
      <EntryCard name="Kaffeebecher" code="K7P4" icon="mug-hot" sub="Küche" amount={[{ value: 6, unit: 'Stück' }]} photo href="#el-kiste-entry-card" />
    </Grid>
  </div>
</Specimen>

<Specimen id="kiste/panel">
  <Grid cols={3} gap={4}>
    <Panel title="Eigenschaften">
      <Properties items={props.slice(0, 2)} />
    </Panel>
    <Panel title="Sorte">
      {#snippet actions()}<Button size="sm" variant="quiet" icon="pen">Ändern</Button>{/snippet}
      <div class="flex flex-wrap gap-2"><Chip label="Haushaltsmittel" /><Chip label="Behälter" tone="messing" /></div>
    </Panel>
    <Panel title="Kategorien">
      <p class="text-ki-klein text-ki-tinte-weich">Ein Behälter kann anderes enthalten. Ein Ding liegt nur irgendwo.</p>
      {#snippet footer()}<span class={caption}>2 gesetzt</span><Button size="sm">Verwalten</Button>{/snippet}
    </Panel>
  </Grid>
</Specimen>

<Specimen id="kiste/quantity-block">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class={fassung}>
      <span class={EYEBROW}>Telefon: einspaltig</span>
      <QuantityBlock
        value={used}
        unit="Tabs"
        detail="2 Karton ungeöffnet, 1 angebrochen mit 29 Tabs"
        badge={{ tone: 'gut', label: 'vorhanden' }}
        buttons={[
          { label: '1 Tab', icon: 'minus', primary: true, ariaLabel: '1 Tab verbrauchen', onclick: () => (used = Math.max(0, used - 1)) },
          { label: '1 Karton', icon: 'minus', ariaLabel: '1 Karton verbrauchen', onclick: () => (used = Math.max(0, used - 30)) },
          { label: '1 Karton', icon: 'plus', ariaLabel: '1 Karton einkaufen', onclick: () => (used += 30) },
        ]}
        note="Mindestens 1 Karton"
      >
        {#snippet link()}<a href="#el-kiste-quantity-block" class="inline-flex items-center gap-1 font-semibold text-ki-messing-schrift no-underline">Menge ändern <Icon name="chevron-right" /></a>{/snippet}
      </QuantityBlock>
      <span class={EYEBROW}>Telefon: gesperrt mit Grund</span>
      <QuantityBlock value={0} unit="Becher" empty badge={{ tone: 'neutral', label: 'leer' }} buttons={[{ label: '1 Becher', icon: 'minus', disabled: true, reason: 'Nichts mehr da' }, { label: '1 Becher', icon: 'plus' }]} />
    </div>
    <div data-oberflaeche="rechner" class="grid min-w-0 content-start gap-4">
      <span class={EYEBROW}>Rechner: Knöpfe rechts</span>
      <QuantityBlock
        value={used}
        unit="Tabs"
        detail="2 Karton ungeöffnet, 1 angebrochen mit 29 Tabs"
        badge={{ tone: 'gut', label: 'vorhanden' }}
        buttons={[
          { label: '1 Tab', icon: 'minus', primary: true, onclick: () => (used = Math.max(0, used - 1)) },
          { label: '1 Karton', icon: 'minus', onclick: () => (used = Math.max(0, used - 30)) },
          { label: '1 Karton', icon: 'plus', onclick: () => (used += 30) },
        ]}
        note="Mindestens 1 Karton, gekauft am 12.09.2026 für 5,49 EUR je Karton"
      >
        {#snippet link()}<a href="#el-kiste-quantity-block" class="inline-flex items-center gap-1 font-semibold text-ki-messing-schrift no-underline">Menge ändern <Icon name="chevron-right" /></a>{/snippet}
      </QuantityBlock>
      <QuantityBlock value={0} unit="Becher" empty badge={{ tone: 'neutral', label: 'leer' }} buttons={[{ label: '1 Becher', icon: 'minus', disabled: true, reason: 'Nichts mehr da' }, { label: '1 Becher', icon: 'plus' }]} note="Mindestens 2 Becher">
        {#snippet levels()}<FillLevel label="Angebrochener Becher" value={0} readonly caption="angebrochen" />{/snippet}
      </QuantityBlock>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/fill-level">
  <div class="space-y-4">
    <div class="flex flex-wrap items-end gap-8">
      <FillLevel label="Füllstand Spülmittel" bind:value={level} onchange={(v) => (levelSet = v)} caption="ziehen oder Pfeiltasten" />
      <FillLevel label="Füllstand Olivenöl" value={25} readonly caption="nur Anzeige" />
      <FillLevel label="Füllstand Reis" value={100} readonly caption="voll" />
      <FillLevel label="Füllstand Essig" value={10} disabled reason="Im Archiv, nicht änderbar" />
    </div>
    <p class={caption}>Übernommen: {levelSet} % · Fokus: Pegellinie 6 px und Wert 700, Rand bleibt neutral</p>
  </div>
</Specimen>

<Specimen id="kiste/properties">
  <Grid cols={2} gap={6}>
    <div data-oberflaeche="handy" class={fassung}><span class={EYEBROW}>Telefon</span><Properties items={props} label="Eigenschaften" /></div>
    <div data-oberflaeche="rechner" class={fassung}><span class={EYEBROW}>Rechner</span><Panel title="Eigenschaften"><Properties items={props} /></Panel></div>
  </Grid>
</Specimen>

<Specimen id="kiste/history">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class={fassung}><span class={EYEBROW}>Telefon</span><History items={history} /></div>
    <div data-oberflaeche="rechner" class={fassung}><span class={EYEBROW}>Rechner</span><History items={history} /></div>
  </div>
</Specimen>

<Specimen id="kiste/log">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class={fassung}>
      <span class={EYEBROW}>Papier, schmal</span>
      <Log label="Vorgänge">
        <LogRow level="gut" text="Belege ausgewertet, 14 Einträge angelegt" time="09:14" />
        <LogRow level="warn" text="Zwei Codes doppelt vergeben" time="09:12" detail="Keller" />
        <LogRow text="Bilder hochgeladen" time="09:10" quiet />
      </Log>
    </div>
    <div class="grid min-w-0 gap-2">
      <span class={EYEBROW}>Nacht, breit, gestrichelt, Ansage neuer Zeilen</span>
      <Surface recipe="nacht" class="ki-dunkel p-4">
        <Log label="Scanner" tone="nacht" dashed live>
          {#each log as row (row.id)}<LogRow icon={row.icon} level={row.level} text={row.text} detail={row.detail} time={row.time} quiet={row.quiet} />{/each}
        </Log>
      </Surface>
      <div class={row}>
        <Button size="sm" icon="plus" onclick={addLog}>Zeile dazu</Button>
        <span class={caption}>{log.length} Zeilen, das Jüngste oben</span>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/log-row">
  <div class="grid max-w-[40rem] gap-4">
    <Log label="Stufen">
      <LogRow level="info" text="Info: leise Stufe, Symbol circle-info" time="10:02" />
      <LogRow level="gut" text="Erledigt: Moos mit Haken" time="10:01" detail="+1" />
      <LogRow level="warn" text="Warnung: Messing mit Dreieck" time="10:00" />
      <LogRow level="gefahr" text="Gefahr: Ochsenblut mit Ausrufezeichen" time="09:58" />
      <LogRow icon="barcode" text="Nichts gebucht: leise Zeile" detail="unbekannt" quiet />
      <LogRow level="gut" text="Ein sehr langer Satz in einer Protokollzeile bricht um, statt abgeschnitten zu werden, auch bei großer Schrift" time="09:55" detail="Speisekammer" />
    </Log>
  </div>
</Specimen>

<Specimen id="kiste/image-grid">
  <div class="space-y-5">
    <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
      <div data-oberflaeche="handy" class={fassung}>
        <span class={EYEBROW}>Telefon: Bildwahl</span>
        <ImageGrid items={images} mode="waehlen" ratio="square" bind:selected={imagesPicked} onadd={() => (viewed = 'Kamera')}>
          {#snippet image(item)}<Bild bild={bildFuer(item.bild)} />{/snippet}
        </ImageGrid>
      </div>
      <div data-oberflaeche="rechner" class={fassung}>
        <span class={EYEBROW}>Rechner: ansehen, Titelbild</span>
        <ImageGrid items={images} onopen={(item) => (viewed = item.alt)} onadd={() => (viewed = 'Weiteres Foto')}>
          {#snippet image(item)}<Bild bild={bildFuer(item.bild)} />{/snippet}
        </ImageGrid>
        <ImageGrid items={[{ id: 'x', alt: 'Noch ohne Bild' }]} />
      </div>
    </div>
    <p class={caption}>Gewählt: {imagesPicked.length} · Zuletzt: {viewed || 'nichts'} · nie beschnitten, immer eingepasst</p>
  </div>
</Specimen>

<Specimen id="kiste/carousel">
  <Grid cols={2} gap={6}>
    <div class={fassung}><span class={EYEBROW}>ein Bild je Fläche</span>
      <Carousel items={slides} label="Fotos im Lager">{#snippet slide(item)}<Bild bild={bildFuer(item.bild)} />{/snippet}</Carousel>
    </div>
    <div class={fassung}><span class={EYEBROW}>Reihe</span>
      <Carousel items={slides} look="reihe" ratio="square" label="Fotoreihe">{#snippet slide(item)}<Bild bild={bildFuer(item.bild)} />{/snippet}</Carousel>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/label-tag">
  <div class="flex flex-wrap items-start gap-8">
    <div data-oberflaeche="handy" class={fassung}><span class={EYEBROW}>Telefon</span><LabelTag code="T9B5" ean="201234500012" name="Geschirrtabs" /></div>
    <div data-oberflaeche="rechner" class={fassung}>
      <span class={EYEBROW}>Rechner</span>
      <LabelTag code="T9B5" ean="201234500012">
        {#snippet footer()}<Button icon="download">Etikett herunterladen</Button>{/snippet}
      </LabelTag>
    </div>
    <div data-oberflaeche="rechner" class="ki-dunkel ki-karo grid gap-2 rounded-ki-2 border border-ki-papier-linie p-4">
      <span class={EYEBROW}>Dunkel: gleich gedruckt</span>
      <LabelTag code="W7K2" />
    </div>
  </div>
</Specimen>

<Specimen id="kiste/data-table">
  <div class="space-y-5">
    <div data-oberflaeche="rechner" class={fassung}>
      <span class={EYEBROW}>Rechner: bald fällig, wählbar</span>
      <DataTable {columns} rows={tableRows} caption="Bald fällig" selectable bind:selected={tablePicked} />
      <p class={caption}>Gewählt: {tablePicked.length ? tablePicked.map((id) => tableRows.find((r) => r.id === id).name).join(', ') : 'keine'}</p>
    </div>
    <div data-oberflaeche="rechner" class={fassung}>
      <span class={EYEBROW}>Rechner: Einkaufsliste mit Kästchen</span>
      <DataTable columns={[{ key: 'ort', label: 'Ort' }, { key: 'menge', label: 'Menge', numeric: true }]} rows={tableRows.slice(0, 3)} caption="Einkaufsliste" checkable checkLabel="Gekauft" bind:checked={bought} sticky={false} />
      <p class={caption}>Gekauft: {bought.length ? bought.map((id) => tableRows.find((r) => r.id === id).name).join(', ') : 'nichts'}</p>
    </div>
    <div data-oberflaeche="handy" class="grid max-w-[22.5rem] gap-2">
      <span class={EYEBROW}>Telefon: wird zur Zeilenliste</span>
      <DataTable {columns} rows={tableRows.slice(0, 3).map((r) => ({ ...r, href: '#el-kiste-data-table' }))} />
    </div>
  </div>
</Specimen>

<Specimen id="kiste/accordion">
  <Grid cols={2} gap={6}>
    <div class={fassung}>
      <span class={EYEBROW}>einzeln offen, Gewicht 600 (Vorgabe)</span>
      <Accordion
        bind:open={openFaq}
        items={[
          { id: 'haltbar', title: 'Wann gilt etwas als bald fällig?' },
          { id: 'code', title: 'Wozu dient der Code?', count: '4 Zeichen' },
          { id: 'archiv', title: 'Archiv', disabled: true, reason: 'Erst nach dem ersten Eintrag' },
        ]}
      >
        {#snippet content(item)}
          <p class="text-ki-tinte-weich">{item.id === 'haltbar' ? 'Sieben Tage vor dem Datum steht der Eintrag unter Haltbarkeit und auf dem Start.' : 'Er steht auf dem Etikett; der Scanner findet den Eintrag darüber.'}</p>
        {/snippet}
      </Accordion>
    </div>
    <div class={fassung}>
      <span class={EYEBROW}>mehrere offen, Gewicht 500</span>
      <Accordion multiple weight="medium" bind:open={openMany} items={[{ id: 'menge', title: 'Menge' }, { id: 'ort', title: 'Ort', count: '3 Stufen' }, { id: 'bilder', title: 'Bilder' }]}>
        {#snippet content(item)}<p class="text-ki-tinte-weich">Inhalt des Teils {item.title}.</p>{/snippet}
      </Accordion>
      <p class={caption}>Offen: {openMany.length ? openMany.join(', ') : 'keiner'}</p>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/collapse">
  <div class="grid max-w-md gap-3">
    <Surface class="grid gap-1 p-4"><span class="ki-beschriftung">Name</span><span>Geschirrtabs</span></Surface>
    <Collapse bind:open={moreOpen} count={3}>
      <Surface class="grid gap-3 p-4">
        <span class="grid gap-1"><span class="ki-beschriftung">Hersteller</span><span class="text-ki-tinte-leise">aus dem Katalog</span></span>
        <span class="grid gap-1"><span class="ki-beschriftung">Inhalt je Karton</span><span>30 Tabs</span></span>
        <span class="grid gap-1"><span class="ki-beschriftung">Notiz</span><span class="text-ki-tinte-leise">keine</span></span>
      </Surface>
    </Collapse>
    <p class={caption}>Zustand: {moreOpen ? 'offen' : 'zu'}</p>
  </div>
</Specimen>

<Specimen id="kiste/media-object">
  <div class="grid max-w-xl gap-4">
    <MediaObject title="Alex" sub="Haushalt Zuhause, Verwaltung">
      {#snippet media()}<Avatar name="Alex" />{/snippet}
      {#snippet aside()}<IconButton label="Abmelden" icon="right-from-bracket" variant="bare" size="sm" />{/snippet}
    </MediaObject>
    <MediaObject title="Kühlschrank" sub="Küche, 5 Einträge" align="start">
      {#snippet media()}<Appearance icon="snowflake" tone="messing" />{/snippet}
      Kalt gelagert; der Verlauf zeigt jede Buchung mit Zeit und Person.
    </MediaObject>
    <div class="grid w-[13rem] gap-1">
      <span class={EYEBROW}>wrap: schmal umbrechend</span>
      <MediaObject title="Mara Lindholm" sub="@mara.l · Redaktion, Kiel" wrap>
        {#snippet media()}<Avatar name="Mara Lindholm" />{/snippet}
        {#snippet aside()}<IconButton label="Mehr" icon="ellipsis-vertical" variant="bare" size="sm" />{/snippet}
      </MediaObject>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/testimonial">
  <Grid cols={3} gap={4}>
    <Testimonial quote="Seit alles einen Code hat, finden wir die Winterreifen ohne Suchen." name="Kim" household="Haushalt am Hang" tone="moos" />
    <Testimonial quote="Die Haltbarkeit auf dem Start reicht mir." name="Alex" household="Haushalt Zuhause" />
    <Testimonial quote="Wir zählen die Vorräte jetzt einmal im Monat, und die Einkaufsliste schreibt sich fast von selbst." name="Robin" household="Wohngemeinschaft" tone="ochsenblut" />
  </Grid>
</Specimen>
