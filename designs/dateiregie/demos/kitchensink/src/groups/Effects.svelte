<script>
  // Muster der Gruppe Effekte: stiltreuer Ersatz für Effekte, die dem flachen Stil fremd sind (Vorgabe 4).
  // Alles ist ohne Rollen sofort sichtbar (Lehre 7).
  import {
    EdgeLine,
    GlowTint,
    AccentText,
    FadeMask,
    Reveal,
    DotPattern,
    HoverTint,
    Panel,
    FileKindBadge,
    StateBadge,
    Button,
    Icon,
    DisplayHeading,
    Lead,
    Understood,
  } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-dr-marke text-dr-text-3';
  const sub = 'text-dr-marke text-dr-text-2';

  const ENDINGS = ['jpg', 'png', 'mp4', 'm4a', 'pdf', 'docx', 'xlsx', 'pptx', 'epub', 'zip', 'json', 'yaml', 'log', 'heic', 'mov', 'flac', 'csv', 'md'];
  const SHORT = ['jpg', 'pdf', 'epub'];
  const LONG_LIST = Array.from({ length: 14 }, (_, i) => `Scan ${String(i + 1).padStart(3, '0')}.pdf`);

  let shown = $state(true);
  let clicks = $state(0);
</script>

<Specimen id="dateiregie/edge-line">
  <div class="grid gap-4">
    <div class="grid gap-1">
      <span class={caption}>Linie unten an der Kopfleiste, oben an der Statuszeile; dazwischen der Seitengrund</span>
      <div class="overflow-hidden rounded-dr-r3 border border-dr-rand">
        <EdgeLine edges={['bottom']} class="flex min-h-dr-h3 items-center gap-2 px-3 font-bold"><Icon name="folder-open" class="text-dr-ordner" />Kopfleiste</EdgeLine>
        <div class="h-16 bg-dr-hg"></div>
        <EdgeLine edges={['top']} class="flex min-h-dr-h2 items-center px-3 text-dr-marke text-dr-text-2">Statuszeile</EdgeLine>
      </div>
    </div>
    <div class="grid grid-cols-3 gap-3">
      <div class="grid gap-1"><span class={caption}>Fläche Bereich, Linie rechts</span><EdgeLine edges={['end']} surface="bereich" class="h-20 rounded-dr-r2 p-3 text-dr-klein">Seitenleiste</EdgeLine></div>
      <div class="grid gap-1"><span class={caption}>kräftig (stark), oben und unten</span><EdgeLine edges={['top', 'bottom']} tone="stark" class="h-20 p-3 text-dr-klein">Trennung, die mehr trägt</EdgeLine></div>
      <div class="grid gap-1"><span class={caption}>ohne eigene Fläche, auf einer Tafel</span><Panel><EdgeLine edges={['bottom']} surface="keine" class="pb-2 text-dr-klein">Kopf der Tafel</EdgeLine><span class="dr-klein">Inhalt</span></Panel></div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/glow-tint">
  <div class="grid gap-4">
    <div class="grid grid-cols-2 gap-2">
      <GlowTint tone="gut">Leitstelle bereit, Modell geladen.</GlowTint>
      <GlowTint tone="info">Die Leitstelle wird geprüft.</GlowTint>
      <GlowTint tone="warn">Zwei Dateien liegen unter Zwischennamen.</GlowTint>
      <GlowTint tone="fehler">Leitstelle fehlt; alles bleibt von Hand nutzbar.</GlowTint>
    </div>
    <div class="grid gap-1">
      <span class={caption}>Tönung der Dateiart (14 %) mit Artsymbol, wie die gewählte Endungskachel, ohne Ring</span>
      <div class="grid grid-cols-4 gap-2">
        <GlowTint art="bild">47 Bilder</GlowTint>
        <GlowTint art="video">3 Videos</GlowTint>
        <GlowTint art="buch">12 E-Books</GlowTint>
        <GlowTint art="tabelle">5 Tabellen</GlowTint>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/accent-text">
  <div class="grid gap-3">
    <DisplayHeading>Dateien <AccentText>gezielt</AccentText> umbenennen</DisplayHeading>
    <Lead>Erst die Vorschau, dann der Name: <AccentText>nichts ändert sich ungesehen.</AccentText></Lead>
    <p class="text-dr-klein">In der Farbe einer Art: <AccentText art="bild">Bilder</AccentText>, <AccentText art="audio">Musik</AccentText>, <AccentText art="dokument">Artikel</AccentText>.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/fade-mask">
  <div class="grid gap-4">
    <div class="grid gap-1">
      <span class={caption}>Reihe länger als das Feld: Ende ausgeblendet, nach dem Rollen auch der Anfang (Mausrad, Wischen, Pfeiltasten nach dem Fokus)</span>
      <FadeMask label="Endungen im Ordner">
        <ul class="m-0 flex w-max list-none gap-1.5 p-0">{#each ENDINGS as e (e)}<li><FileKindBadge ending={e} /></li>{/each}</ul>
      </FadeMask>
    </div>
    <div class="grid gap-1">
      <span class={caption}>passt hinein: keine Maske, kein Tab-Halt</span>
      <FadeMask label="Drei Endungen">
        <ul class="m-0 flex w-max list-none gap-1.5 p-0">{#each SHORT as e (e)}<li><FileKindBadge ending={e} /></li>{/each}</ul>
      </FadeMask>
    </div>
    <div class="grid gap-1">
      <span class={caption}>senkrecht (axis y) in einer Tafel</span>
      <Panel title="Scans" icon="file-lines" class="w-[20rem]">
        <FadeMask label="Liste der Scans" axis="y" class="h-40">
          <ul class="m-0 grid list-none gap-1 p-0 text-dr-klein">{#each LONG_LIST as n (n)}<li class="dr-code">{n}</li>{/each}</ul>
        </FadeMask>
      </Panel>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/reveal">
  <div class="grid gap-3">
    <div class="flex flex-wrap items-center gap-3">
      <Button size="sm" icon={shown ? 'eye-slash' : 'eye'} onclick={() => (shown = !shown)}>{shown ? 'Ergebnis ausblenden' : 'Ergebnis zeigen'}</Button>
      <span class={sub}>Gewählt: {shown ? 'sichtbar' : 'ausgeblendet'}</span>
    </div>
    <div class="min-h-24">
      <Reveal show={shown}>
        <Panel title="Ergebnis" icon="circle-check">
          <div class="flex flex-wrap items-center gap-2"><StateBadge state="bestaetigt" label="4 umbenannt" /><StateBadge state="konflikt" label="2 Konflikte" /></div>
          <Understood>Blendet nur über die Deckkraft in 120 ms ein, ohne Versatz; beim Laden steht es sofort da.</Understood>
        </Panel>
      </Reveal>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/dot-pattern" bleed>
  <div class="grid grid-cols-2 gap-4 p-6">
    <div class="grid gap-1">
      <span class={caption}>Punkte je 16 px auf dem Seitengrund, Tafel darauf</span>
      <DotPattern class="grid h-48 place-items-center rounded-dr-r3 border border-dr-rand p-6">
        <div class="w-[16rem]"><Panel title="Stammordner" icon="folder-open" iconVariant="regular"><span class="dr-code">/Users/beispiel/Ablage</span></Panel></div>
      </DotPattern>
    </div>
    <div class="grid gap-1">
      <span class={caption}>Linienraster je 24 px</span>
      <DotPattern variant="linien" class="grid h-48 place-items-center rounded-dr-r3 border border-dr-rand p-6">
        <div class="w-[16rem]"><Panel title="Leer" icon="folder"><span class="dr-klein">Noch keine Dateien.</span></Panel></div>
      </DotPattern>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/hover-tint">
  <div class="grid gap-4">
    <div class="grid grid-cols-4 gap-3">
      <div class="grid gap-1"><span class={caption}>Tafel als Verweis</span><HoverTint href="#vorlage" class="grid gap-1 px-4 py-3"><b class="text-dr-gross">Bücher ordnen</b><span class="dr-klein">Vorlage, 3 Eingaben</span></HoverTint></div>
      <div class="grid gap-1"><span class={caption}>Knopffläche</span><HoverTint recipe="knopf" onclick={() => clicks++} class="flex min-h-dr-h3 items-center gap-2 px-3 text-dr-klein font-semibold"><Icon name="folder-open" variant="regular" />Ordner öffnen</HoverTint></div>
      <div class="grid gap-1"><span class={caption}>Eintrag</span><HoverTint recipe="eintrag" onclick={() => clicks++} class="flex min-h-dr-h2 items-center gap-2 px-2 text-dr-klein font-medium"><Icon name="folder" class="text-dr-ordner" />Belege</HoverTint></div>
      <div class="grid gap-1"><span class={caption}>gesperrt: reagiert nicht</span><HoverTint recipe="knopf" disabled onclick={() => clicks++} class="flex min-h-dr-h3 items-center gap-2 px-3 text-dr-klein font-semibold"><Icon name="lock" />Gesperrt</HoverTint><span class="text-dr-marke text-dr-text-2">Erst einen Stammordner wählen.</span></div>
    </div>
    <div class="grid gap-1">
      <span class={caption}>Zeilen</span>
      <Panel pad="sm">
        {#each ['Atlas der Welt.epub', 'Der Prozess.epub', 'Märchen Band 2.epub'] as n (n)}
          <HoverTint recipe="zeile" onclick={() => clicks++} class="flex w-full min-h-dr-h2 items-center gap-3 px-2 text-dr-klein [&+&]:border-t [&+&]:border-dr-rand"><FileKindBadge ending="epub" />{n}</HoverTint>
        {/each}
      </Panel>
    </div>
    <span class={sub}>Nichts hebt sich, kein Schatten wächst; nur der Grund wechselt sofort. Geklickt: <span class="dr-zahl">{clicks}</span></span>
  </div>
</Specimen>
