<script>
  import { FocusArea, VisuallyHidden, Truncate, StretchedLink, HoverLift, Counter, Surface, Icon, CodeStamp, Amount, STRETCHED_SURFACE, FOCUS, EYEBROW } from '@designkatalog/kiste';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-ki-klein text-ki-tinte-leise';
  let lifts = $state(0);
</script>

<Specimen id="kiste/focus">
  <div class="grid gap-4">
    <p class={caption}>Mit der Tabulatortaste durchgehen: Fokus ist nie ein Ring, sondern eine Fläche.</p>
    <div class="flex flex-wrap items-center gap-3">
      <FocusArea class="flex items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-4 py-3 text-left shadow-ki-hub">
        <Icon name="box" class="text-ki-tinte-leise" /><span><span class="block font-medium">Zeile</span><span class="block text-ki-klein">Fokus Messing, Schrift dunkel</span></span>
      </FocusArea>
      <FocusArea variant="ink" class="flex items-center gap-3 rounded-ki-2 bg-ki-tinte px-4 py-3 text-left text-ki-auf-tinte">
        <Icon name="check" /><span><span class="block font-semibold">gewählt</span><span class="block text-ki-klein">Fokus weiche Tinte</span></span>
      </FocusArea>
      <FocusArea as="label" variant="field" class="group/feld grid gap-1 rounded-ki-2 border border-ki-feld-rand bg-ki-papier px-3 py-2">
        <span class="ki-beschriftung group-focus-within/feld:font-bold group-focus-within/feld:text-ki-messing-schrift">Feld</span>
        <input type="text" class="border-0 bg-transparent p-0 shadow-none focus:shadow-none" value="Geschirrtabs" aria-label="Beispielfeld" />
      </FocusArea>
    </div>
    <div class="grid gap-1 text-ki-klein text-ki-tinte-weich">
      <p>Ruhe, Fokus und Fokus auf Tinte als Standbild:</p>
      <div class="flex flex-wrap gap-2">
        <span class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-2">Ruhe</span>
        <span class="rounded-ki-2 bg-ki-messing px-3 py-2 text-ki-auf-messing">Fokus</span>
        <span class="rounded-ki-2 bg-ki-tinte-weich px-3 py-2 text-ki-auf-tinte">Fokus auf Tinte</span>
        <span class="rounded-ki-2 border border-ki-feld-rand bg-ki-messing-flaeche px-3 py-2">Feld im Fokus</span>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/visually-hidden">
  <div class="flex flex-wrap items-center gap-3 text-ki-klein">
    <span class="inline-grid size-ki-griff place-items-center rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich text-ki-tinte-weich">
      <Icon name="ellipsis-vertical" /><VisuallyHidden>Mehr Aktionen</VisuallyHidden>
    </span>
    <span class={caption}>Das Symbol trägt für Vorleser den Text "Mehr Aktionen".</span>
  </div>
</Specimen>

<Specimen id="kiste/truncate">
  <div class="grid max-w-[28rem] gap-4">
    <div class="grid gap-1">
      <p class={EYEBROW}>Name am Ende gekürzt</p>
      <Surface class="flex w-80 items-center gap-3 p-3">
        <Icon name="box" class="text-ki-tinte-leise" />
        <Truncate text="Ein sehr langer Name, der in der Zeile keinen Platz findet" class="font-medium" />
        <CodeStamp code="E9C4" class="ml-auto" />
      </Surface>
    </div>
    <div class="grid gap-1">
      <p class={EYEBROW}>Pfad vorn gekürzt</p>
      <Surface class="w-72 p-3"><Truncate from="start" mono text="Wohnung / Küche / Vorratsschrank / Oberes Fach / Dosen" class="text-ki-klein" /></Surface>
    </div>
    <div class="grid gap-1">
      <p class={EYEBROW}>Wert bricht um</p>
      <Surface class="w-48 p-3"><Truncate from="wrap" text="Seriennummer 4006381333931-A7K2-0099" class="text-ki-klein ki-wert" /></Surface>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/stretched-link">
  <div class="grid max-w-[26rem] gap-2">
    <div class={[STRETCHED_SURFACE, 'flex items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-3 shadow-ki-hub hover:bg-ki-papier-tief']}>
      <Icon name="jar" class="text-ki-icon" />
      <span class="min-w-0 flex-1">
        <StretchedLink href="#el-kiste-stretched-link" class="block font-medium">Geschirrtabs</StretchedLink>
        <Amount parts={[{ value: 3, unit: 'Karton' }, { value: 89, unit: 'Tabs' }]} class="text-ki-klein text-ki-tinte-weich" />
      </span>
      <Icon name="chevron-right" class="text-ki-tinte-blass" />
    </div>
    <p class={caption}>Die ganze Zeile führt zum Eintrag; Fokus färbt die ganze Zeile Messing.</p>
    <a href="#el-kiste-stretched-link" class={[FOCUS, 'w-fit rounded-ki-1 px-1 font-semibold text-ki-messing-schrift underline']}>Verweis im Fließtext</a>
  </div>
</Specimen>

<Specimen id="kiste/hover-lift">
  <div class="grid gap-5">
    <div class="grid grid-cols-3 gap-3">
      <HoverLift surface="papier" href="#el-kiste-hover-lift" class="grid gap-1 p-4">
        <span class="font-medium">Papier</span><span class={caption}>Überfahren: Papier weich</span>
      </HoverLift>
      <HoverLift href="#el-kiste-hover-lift" class="grid gap-1 p-4">
        <span class="font-medium">Papier weich</span><span class={caption}>Überfahren: Papier tief</span>
      </HoverLift>
      <HoverLift surface="tief" onclick={() => lifts++} class="grid gap-1 p-4">
        <span class="font-medium">Papier tief, Taste</span><span class={caption}>Überfahren: Papierlinie</span>
      </HoverLift>
    </div>
    <p class={caption} role="status">Taste gedrückt: <Counter value={lifts} /></p>
    <div class="grid grid-cols-2 items-start gap-6">
      <div class="grid gap-2">
        <p class={EYEBROW}>Standbild: Ruhe und Überfahren am Rechner, Fokus</p>
        <div class="flex flex-wrap gap-2 text-ki-klein">
          <span class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-2 shadow-ki-hub">Ruhe</span>
          <span class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier-tief px-3 py-2 shadow-ki-hub">Überfahren</span>
          <span class="rounded-ki-2 border border-ki-papier-linie bg-ki-messing px-3 py-2 text-ki-auf-messing shadow-ki-hub">Fokus</span>
          <span class="scale-[0.98] rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-2 shadow-ki-hub">gedrückt am Handy (0,98)</span>
        </div>
      </div>
      <div class="grid gap-2" data-oberflaeche="handy">
        <p class={EYEBROW}>Handy-Fassung: Drücken schrumpft, kein Anheben</p>
        <HoverLift href="#el-kiste-hover-lift" class="grid gap-1 p-4">
          <span class="font-medium">Geschirrtabs</span><span class={caption}>Gedrückt halten: 0,98</span>
        </HoverLift>
        <HoverLift disabled href="#el-kiste-hover-lift" class="grid gap-1 p-4">
          <span class="font-medium">Butter</span><span class="inline-flex items-center gap-1.5 text-ki-klein text-ki-tinte-leise"><Icon name="lock" />Gesperrt: im Archiv</span>
        </HoverLift>
      </div>
    </div>
    <p class={caption}>Bei verringerter Bewegung ohne Übergang und ohne Schrumpfen.</p>
  </div>
</Specimen>
