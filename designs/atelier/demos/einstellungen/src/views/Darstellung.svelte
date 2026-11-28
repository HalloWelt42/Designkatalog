<script>
  // Bereich Darstellung: Erscheinungsbild (Hell, Dunkel, System) und Schriftgröße wirken sofort auf die ganze Seite
  // und auf den Katalog (gemeinsame Darstellung); dazu Bewegung, Transparenz und Rollbalken.
  import { Alert, FormRow, FormTable, Heading, Segmented, Select, SliderRow, Switch, QUIET } from '@designkatalog/atelier';
  import { prefs } from '@designkatalog/demo-kit';
  import Eintrag from '../parts/Eintrag.svelte';
  import Vorschau from '../parts/Vorschau.svelte';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { AUSWAHL } from '../data.js';

  const THEMEN = [
    { value: 'light', label: 'Hell', icon: 'sun' },
    { value: 'dark', label: 'Dunkel', icon: 'moon' },
    { value: 'system', label: 'System', icon: 'circle-half-stroke' },
  ];
</script>

<Heading level={1} icon="circle-half-stroke">Darstellung</Heading>
<p class={QUIET}>Erscheinungsbild und Schrift gelten sofort für alle Fenster, auch für die Werkzeugleiste des Katalogs.</p>

<FormTable title="Erscheinungsbild" labelWidth="breit" gap="dialog" line>
  <Eintrag key="thema">
    <FormRow label="Modus" group>
      {#snippet children()}
        <Segmented options={THEMEN} value={prefs.theme} label="Erscheinungsbild" onchange={(v) => e.setze('thema', v)} />
        <span class={QUIET}>{prefs.theme === 'system' ? 'folgt dem Gerät' : 'fest gewählt'}</span>
      {/snippet}
    </FormRow>
  </Eintrag>
  <FormRow label="Vorschau" group align="start">
    {#snippet children()}<div class="w-full max-w-[calc(30rem*var(--at-faktor))]"><Vorschau wert={prefs.theme} /></div>{/snippet}
  </FormRow>
</FormTable>

<FormTable title="Schrift" labelWidth="breit" gap="dialog" line>
  <Eintrag key="schrift">
    <SliderRow label="Schriftgröße" value={Math.round(prefs.scale * 100)} min={80} max={160} step={10} vorgabe={100} unit="%" onchange={(v) => e.setze('schrift', v / 100)} />
  </Eintrag>
  <p class="text-at-basis leading-[1.45] text-at-text-2">
    Schriftprobe: Barlow in 12,5 px, Zahlen in Chakra Petch <span class="font-at-zahl">1280 x 800</span>. Kürzel <span class="whitespace-nowrap font-at-zahl">⌥⌘+</span> und <span class="whitespace-nowrap font-at-zahl">⌥⌘-</span> stellen die Größe auch ohne dieses Fenster.
  </p>
</FormTable>

<FormTable title="Bewegung und Fläche" labelWidth="breit" gap="dialog" line>
  <Eintrag key="bewegung">
    <FormRow label="Bewegung" group>
      {#snippet children()}<Switch label="Bewegung verringern" checked={e.werte.bewegung} onchange={(v) => e.setze('bewegung', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="transparenz">
    <FormRow label="Transparenz" group>
      {#snippet children()}<Switch label="Transparenz verringern" checked={e.werte.transparenz} onchange={(v) => e.setze('transparenz', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="rollbalken">
    <FormRow label="Rollbalken zeigen">
      {#snippet children({ id })}<Select {id} size="md" width="b200" value={e.werte.rollbalken} options={AUSWAHL.rollbalken} onchange={(v) => e.setze('rollbalken', v)} />{/snippet}
    </FormRow>
  </Eintrag>
  <Alert tone="hinweis" icon="circle-info" compact>Bewegung verringern stillt auch laufende Anzeigen wie Lader und Auswahlameisen.</Alert>
</FormTable>
