<script>
  import { Container, Grid, Stack, Spacer, Divider, AspectRatio, Section, Surface, Stat, Button, Badge, Chip, CodeStamp, Amount, Segmented, EYEBROW } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const token = 'font-ki-code text-ki-klein text-ki-tinte-leise';
  const caption = 'text-ki-klein text-ki-tinte-leise';
  const box = 'flex h-full min-h-12 items-center rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 text-ki-klein shadow-ki-hub';

  const things = [
    { name: 'Geschirrtabs', code: 'T9B5', parts: [{ value: 3, unit: 'Karton' }, { value: 89, unit: 'Tabs' }] },
    { name: 'Spülmittel', code: 'P1R7', parts: [{ value: 1, unit: 'Flasche' }, { value: 320, unit: 'ml' }] },
    { name: 'Butter', code: 'B6K2', empty: true },
    { name: 'Ein sehr langer Name, der in der Karte umbricht', code: 'E9C4', parts: [{ value: 2, unit: 'Schachteln' }, { value: 16, unit: 'Eier' }] },
  ];

  let width = $state('voll');
  const widths = [
    { value: 'voll', label: 'Volle Breite' },
    { value: 'halb', label: 'Halbe Breite' },
    { value: 'schmal', label: 'Schmal' },
  ];
  const widthCls = { voll: 'w-full', halb: 'w-1/2', schmal: 'w-[22rem]' };
  const widthLabel = $derived(widths.find((w) => w.value === width)?.label);

  const containers = [
    ['anmeldung', '420 px'],
    ['fenster', '460 px'],
    ['fenster-mittel', '640 px'],
    ['fenster-breit', '920 px'],
    ['seite', '1180 px'],
  ];
  const ratios = [
    ['square', 'b6', '1:1 (Bildwahl am Handy)'],
    ['photo', 'b1', '4:3 (Bilder am Rechner)'],
    ['video', 'b3', '16:9'],
    ['wide', 'b4', '21:9'],
  ];
</script>

<Specimen id="kiste/container">
  <div class="grid gap-2">
    {#each containers as [size, px] (size)}
      <Container {size} class="rounded-ki-2 border border-dashed border-ki-tinte-blass py-2">
        <span class="flex items-center justify-between gap-3 text-ki-klein">
          <code class="font-ki-code">size="{size}"</code><span class="ki-zahl whitespace-nowrap text-ki-tinte-leise">höchstens {px}</span>
        </span>
      </Container>
    {/each}
  </div>
</Specimen>

<Specimen id="kiste/grid">
  <div class="space-y-8">
    <div class="flex flex-wrap items-center gap-3">
      <Segmented label="Breite des Felds" bind:value={width} options={widths} />
      <span class={caption}>Gewählt: {widthLabel}. Die Raster schalten nach dieser Breite, nicht nach dem Fenster.</span>
    </div>
    <div class={['grid gap-8', widthCls[width]]}>
      <div class="grid gap-2">
        <p class={EYEBROW}>pattern="kacheln" · ab 200 px</p>
        <Grid pattern="kacheln">
          <Stat value={4} label="Einkauf" icon="cart-shopping" href="#el-kiste-grid" />
          <Stat value={3} label="bald fällig" icon="hourglass-half" tone="warn" href="#el-kiste-grid" />
          <Stat value={3} label="in der Ablage" icon="inbox" href="#el-kiste-grid" />
          <Stat value={148} label="Gegenstände" icon="box" href="#el-kiste-grid" />
        </Grid>
      </div>
      <div class="grid gap-2">
        <p class={EYEBROW}>pattern="karten" · ab 208 px, gleich hoch</p>
        <Grid pattern="karten">
          {#each things as t (t.code)}
            <Surface class="flex h-full flex-col gap-2 p-3">
              <p class="font-medium leading-tight">{t.name}</p>
              <div class="mt-auto flex items-center justify-between gap-2">
                <CodeStamp code={t.code} />
                <Amount parts={t.parts} empty={t.empty} class="text-ki-klein" />
              </div>
            </Surface>
          {/each}
        </Grid>
      </div>
      <div class="grid gap-2">
        <p class={EYEBROW}>pattern="zwei" · unter 520 px untereinander</p>
        <Grid pattern="zwei">
          <div class={box}>vorher</div>
          <div class={box}>nachher</div>
        </Grid>
      </div>
      <div class="grid gap-2">
        <p class={EYEBROW}>pattern="drei" · unter 520 px untereinander</p>
        <Grid pattern="drei">
          <div class={box}>Ein Ding</div>
          <div class={box}>Ein Behälter</div>
          <div class={box}>Ein Ort</div>
        </Grid>
      </div>
      <div class="grid gap-2">
        <p class={EYEBROW}>pattern="detail" · Seitenspalte 280 px, unter 760 px darunter</p>
        <Grid pattern="detail">
          <Surface class="grid min-h-32 content-start gap-2 p-4">
            <p class="font-medium">Hauptteil</p>
            <p class="text-ki-klein text-ki-tinte-weich">Mengenblock, Verlauf, Bilder. Der Hauptteil ist selbst Container für seine Bausteine.</p>
          </Surface>
          {#snippet side()}
            <Surface class="grid gap-2 p-4">
              <p class={EYEBROW}>Eigenschaften</p>
              <p class="text-ki-klein">Bauart <b class="ki-wert">Schlagbohrmaschine</b></p>
            </Surface>
            <Surface class="grid gap-2 p-4">
              <p class={EYEBROW}>Codes</p>
              <CodeStamp code="T9B5" />
            </Surface>
          {/snippet}
        </Grid>
      </div>
      <div data-oberflaeche="handy" class="grid max-w-[22.5rem] gap-2">
        <p class={EYEBROW}>pattern="handy-kacheln" · drei je Reihe</p>
        <Grid pattern="handy-kacheln">
          <Stat value={4} label="Einkauf" icon="cart-shopping" />
          <Stat value={3} label="bald fällig" icon="hourglass-half" tone="warn" />
          <Stat value={3} label="Ablage" icon="inbox" />
        </Grid>
      </div>
      <div data-oberflaeche="handy" class="grid w-[15rem] gap-2">
        <p class={EYEBROW}>handy-kacheln schmal (große Schrift): alle drei untereinander</p>
        <Grid pattern="handy-kacheln">
          <Stat value={4} label="Einkauf" icon="cart-shopping" />
          <Stat value={3} label="bald fällig" icon="hourglass-half" tone="warn" />
          <Stat value={3} label="Ablage" icon="inbox" />
        </Grid>
      </div>
      <div class="grid gap-2">
        <p class={EYEBROW}>frei: cols je Feldbreite · base 1, @md 2, @3xl 4</p>
        <Grid cols={{ base: 1, '@md': 2, '@3xl': 4 }}>
          {#each [1, 2, 3, 4] as n (n)}<div class={box}>Spalte {n}</div>{/each}
        </Grid>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/gutters">
  <div class="grid gap-6">
    {#each [[2, '8 px · Kacheln am Handy, Knopfreihen'], [3, '12 px · Kacheln, Karten, Drei'], [6, '24 px · Zwei'], [7, '32 px · Detail']] as [gap, text] (gap)}
      <div class="grid gap-2">
        <code class={token}>gap={gap} · {text}</code>
        <Grid cols={4} {gap}>
          {#each [1, 2, 3, 4] as n (n)}<div class="h-10 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich"></div>{/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="kiste/stack">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={6}>
    <div class="grid content-start gap-2">
      <code class={token}>direction="vertical" · gap 12 (Stapel)</code>
      <Stack>
        <div class={box}>Name</div>
        <div class={box}>Beschreibung</div>
        <div class={box}>Inhalt je Karton</div>
      </Stack>
    </div>
    <div class="grid content-start gap-2">
      <code class={token}>direction="horizontal" · gap 8 (Reihe)</code>
      <Stack direction="horizontal">
        <CodeStamp code="S6P1" />
        <Chip label="Behälter" tone="messing" />
        <Chip label="Schrank" />
        <span class="text-ki-klein"><b class="font-semibold">2</b> Einträge</span>
      </Stack>
      <code class={[token, 'mt-4']}>justify="between" wrap (verteilt)</code>
      <Stack direction="horizontal" justify="between" wrap>
        <Badge tone="gut">vorhanden</Badge>
        <Button size="sm" icon="pen">Menge ändern</Button>
      </Stack>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/spacer">
  <div class="grid gap-4">
    <div class="flex flex-wrap items-end gap-4">
      {#each [1, 2, 3, 4, 5, 6, 7, 8, 9] as size (size)}
        <div class="grid justify-items-center gap-1">
          <div class="w-10 rounded-ki-1 bg-ki-papier-tief"><Spacer {size} /></div>
          <code class={token}>{size}</code>
        </div>
      {/each}
    </div>
    <div class="flex items-center rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-2">
      <Button size="sm" variant="quiet">Abbrechen</Button>
      <Spacer grow />
      <Button size="sm" variant="primary">Speichern</Button>
    </div>
    <p class={caption}>grow schiebt die folgenden Teile an den Rand.</p>
  </div>
</Specimen>

<Specimen id="kiste/divider">
  <div class="grid gap-5">
    <Divider />
    <Divider dashed />
    <Divider label="Stammdaten" />
    <div class="flex h-10 items-center gap-3 text-ki-klein">
      <span>Wohnung</span><Divider orientation="vertical" /><span>Küche</span><Divider orientation="vertical" dashed /><span>Spülenschrank</span>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/aspect-ratio">
  <Grid min={13} gap={4}>
    {#each ratios as [ratio, image, text] (ratio)}
      <div class="flex h-full flex-col gap-2">
        <AspectRatio {ratio}>
          {#snippet cover()}<Bild bild={bildFuer(image)} />{/snippet}
        </AspectRatio>
        <code class={token}>ratio="{ratio}"</code>
        <span class={caption}>{text}, eingepasst</span>
      </div>
    {/each}
    <div class="flex h-full flex-col gap-2">
      <AspectRatio ratio="photo" label="Noch kein Foto" />
      <code class={token}>ohne cover</code>
      <span class={caption}>Platzhalter</span>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/section">
  <div class="grid gap-8">
    <Section title="Inhalt" count="5 Einträge">
      <Grid pattern="karten">
        <Surface class="p-3 text-ki-klein">Geschirrtabs</Surface>
        <Surface class="p-3 text-ki-klein">Spülmittel</Surface>
      </Grid>
    </Section>
    <Section title="Verlauf">
      {#snippet actions()}<Button size="sm" variant="quiet" iconRight="chevron-right">Alle ansehen</Button>{/snippet}
      <p class="text-ki-klein text-ki-tinte-weich"><span class="font-ki-code">heute 09:58</span> 1 Tab verbraucht, 89 übrig</p>
    </Section>
  </div>
</Specimen>
