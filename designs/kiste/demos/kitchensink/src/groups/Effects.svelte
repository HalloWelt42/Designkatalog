<script>
  // Muster der Gruppe Effekte (Stufe 3): stiltreuer Ersatz für Effekte, die dem Lagerbuch fremd sind (Vorgabe 4).
  // Alles steht ohne Rollen sofort sichtbar da; Bewegung nur auf Knopfdruck und nie bei verringerter Bewegung.
  import { InkLine, Lamp, BrassText, FadeMask, Reveal, GridPattern, Chip, Button, ToggleButton, Amount, CodeStamp, Counter, EYEBROW } from '@designkatalog/kiste';
  import Specimen from '../Specimen.svelte';

  const said = 'text-ki-klein text-ki-tinte-weich';
  const fassung = 'grid min-w-0 content-start gap-2';

  let lampOn = $state(true);
  let shown = $state(true);
  let toggles = $state(0);

  const sorts = ['Lebensmittel', 'Behälter', 'Werkzeug', 'Haushaltsmittel', 'Gefahrstoff', 'Kleidung', 'Bücher', 'Garten', 'Elektronik', 'Ersatzteile', 'Papiere', 'Spielzeug'];
  const tones = { Lebensmittel: 'moos', Behälter: 'messing', Gefahrstoff: 'ochsenblut', Garten: 'moos' };
  const shelf = [
    ['Milch', 'M3T7', '3 Tetrapack'],
    ['Eier', 'E9C4', '16 Eier'],
    ['Käse', 'C5R8', '1 Stück'],
    ['Butter', 'B7K2', 'leer'],
    ['Joghurt', 'J4N6', '4 Becher'],
    ['Senf', 'S2W9', '1 Glas'],
    ['Saft', 'F8H3', '2 Flaschen'],
    ['Quark', 'Q6P5', '1 Becher'],
  ];
</script>

<Specimen id="kiste/ink-line">
  <div class="grid grid-cols-3 items-start gap-8">
    <div class={fassung}>
      <p class={EYEBROW}>Allein als Trennstrich, drei Töne</p>
      <InkLine />
      <InkLine tone="weich" />
      <InkLine tone="blass" />
    </div>
    <div class={fassung}>
      <p class={EYEBROW}>Doppelter Summenstrich unter der Summe</p>
      <div class="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4 text-ki-klein shadow-ki-hub">
        <span>Kühlschrank</span><span class="ki-zahl text-end">10</span>
        <span>Vorratsschrank</span><span class="ki-zahl text-end">17</span>
        <span>Spülenschrank</span><span class="ki-zahl text-end">4</span>
        <InkLine double class="col-span-2 pt-1"><p class="m-0 flex justify-between font-semibold"><span>Küche</span><span class="ki-zahl">31</span></p></InkLine>
      </div>
    </div>
    <div class={fassung}>
      <p class={EYEBROW}>Oben und unten an einem Block</p>
      <InkLine edge="both" tone="weich">
        <p class="m-0 flex flex-wrap items-center gap-2 ki-titelschrift text-ki-titel-3">Lagerbuch Garage <CodeStamp code="G7R2" /></p>
      </InkLine>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/lamp">
  <div class="grid gap-4">
    <div class="grid grid-cols-3 items-stretch gap-3">
      <Lamp on={lampOn} title={lampOn ? 'Scanner bereit' : 'Scanner aus'} state={lampOn ? 'bereit' : 'aus'}>Der nächste Scan bucht in den Kühlschrank.</Lamp>
      <Lamp tone="moos" title="Sicherung läuft" state="läuft">Zuletzt heute, 06:00 Uhr.</Lamp>
      <Lamp on={false} title="Erinnerung pausiert" state="aus">Meldet sich wieder ab Montag.</Lamp>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <ToggleButton bind:pressed={lampOn} icon="lightbulb">Scanner an</ToggleButton>
      <span class={said} role="status">Leuchte {lampOn ? 'an' : 'aus'}</span>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/brass-text">
  <div class="grid gap-4">
    <p class="m-0 ki-titelschrift text-ki-titel">Was liegt <BrassText>wo</BrassText>, und wie viel davon?</p>
    <p class="m-0 ki-titelschrift text-ki-titel-2">Alles an seinem <BrassText weight="medium">Platz</BrassText></p>
    <p class="m-0 flex flex-wrap items-baseline gap-x-6 gap-y-2">
      <BrassText class="text-ki-zahl">148</BrassText>
      <span class="text-ki-gross"><BrassText weight="normal">normal</BrassText> · <BrassText weight="medium">medium</BrassText> · <BrassText weight="semibold">semibold</BrassText></span>
    </p>
  </div>
</Specimen>

<Specimen id="kiste/fade-mask">
  <div class="grid grid-cols-2 items-start gap-8">
    <div class={fassung}>
      <p class={EYEBROW}>Waagrecht: Pillen, Ende läuft aus</p>
      <FadeMask label="Sorten">
        <ul class="m-0 flex w-max list-none gap-2 p-0 pb-1">
          {#each sorts as sort (sort)}<li><Chip label={sort} tone={tones[sort] ?? 'neutral'} /></li>{/each}
        </ul>
      </FadeMask>
      <p class="m-0 text-ki-klein text-ki-tinte-leise">Nach dem Rollen läuft auch der Anfang aus; am Ende steht keine Maske mehr.</p>
    </div>
    <div class={fassung}>
      <p class={EYEBROW}>Senkrecht: feste Höhe, unten läuft aus</p>
      <FadeMask label="Kühlschrank" axis="y" height="10rem" class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich">
        <ul class="m-0 grid list-none p-0">
          {#each shelf as [name, code, amount] (code)}
            <li class="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 border-b border-ki-papier-linie px-3 py-2 text-ki-klein last:border-b-0">
              <span class="truncate font-medium">{name}</span><CodeStamp {code} /><span class="ki-zahl whitespace-nowrap text-ki-tinte-weich">{amount}</span>
            </li>
          {/each}
        </ul>
      </FadeMask>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/reveal">
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <Button icon={shown ? 'eye-slash' : 'eye'} onclick={() => { shown = !shown; toggles++; }}>{shown ? 'Hinweis ausblenden' : 'Hinweis einblenden'}</Button>
      <span class={said} role="status">Hinweis {shown ? 'sichtbar' : 'verborgen'} · umgeschaltet: <Counter value={toggles} /></span>
    </div>
    <div class="min-h-[4.5rem]">
      <Reveal show={shown}>
        <div class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4 text-ki-klein shadow-ki-hub">
          Neu hinzugefügt: <b>Senf</b> im Kühlschrank, <Amount parts={[{ value: 1, unit: 'Glas' }]} />.
        </div>
      </Reveal>
    </div>
    <p class="m-0 text-ki-klein text-ki-tinte-leise">Beim Laden steht der Inhalt sofort da; nur ein Wechsel blendet über die Deckkraft in 0,15 s, nie beim Rollen.</p>
  </div>
</Specimen>

<Specimen id="kiste/grid-pattern">
  <div class="grid grid-cols-3 items-stretch gap-3">
    <GridPattern surface="weich" class="grid min-h-40 place-content-center p-6 text-center">
      <p class={EYEBROW}>Papier weich, leise, 32 px</p>
    </GridPattern>
    <GridPattern surface="weich" strength="deutlich" class="grid min-h-40 place-content-center p-6 text-center">
      <p class={EYEBROW}>Papier weich, deutlich</p>
    </GridPattern>
    <GridPattern surface="tief" strength="deutlich" spacing="fein" class="grid min-h-40 place-content-center p-6 text-center">
      <p class={EYEBROW}>Papier tief, fein, 16 px</p>
    </GridPattern>
    <GridPattern strength="deutlich" fade class="col-span-3 grid min-h-48 place-content-center gap-2 p-8 text-center">
      <p class="m-0 ki-titelschrift text-ki-titel-2">Zum Rand <BrassText>auslaufend</BrassText></p>
      <p class="m-0 text-ki-klein text-ki-tinte-leise">Die Maske liegt nur auf dem Raster, der Inhalt bleibt voll.</p>
    </GridPattern>
  </div>
</Specimen>
