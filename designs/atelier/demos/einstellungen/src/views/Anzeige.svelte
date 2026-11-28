<script>
  // Bereich Anzeige: Bildschirm mit Vorschau, Auflösung, Wiederholrate, Skalierung, Helligkeit (gesperrt, solange sie
  // automatisch geregelt wird) und Nachtmodus mit Farbwärme (gesperrt ohne Nachtmodus) und Zeitplan.
  import { Alert, FormRow, FormTable, Heading, Segmented, Select, SliderRow, Switch, QUIET } from '@designkatalog/atelier';
  import Eintrag from '../parts/Eintrag.svelte';
  import Bildschirm from '../parts/Bildschirm.svelte';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { AUSWAHL } from '../data.js';

  const w = $derived(e.werte);
</script>

<Heading level={1} icon="display">Anzeige</Heading>
<p class={QUIET}>Eingebauter Bildschirm, 27 Zoll. Änderungen wirken sofort.</p>

<FormTable title="Bild" labelWidth="breit" gap="dialog" line>
  <div class="grid items-start gap-at-l12 @[40rem]:grid-cols-[minmax(0,1fr)_auto]">
    <div class="grid min-w-0 content-start gap-at-l6">
      <Eintrag key="aufloesung">
        <FormRow label="Auflösung">
          {#snippet children({ id })}<Select {id} size="md" width="b200" value={w.aufloesung} options={AUSWAHL.aufloesung} onchange={(v) => e.setze('aufloesung', v)} />{/snippet}
        </FormRow>
      </Eintrag>
      <Eintrag key="rate">
        <FormRow label="Bildwiederholrate">
          {#snippet children({ id })}<Select {id} size="md" width="b150" value={w.rate} options={AUSWAHL.rate} onchange={(v) => e.setze('rate', v)} />{/snippet}
        </FormRow>
      </Eintrag>
      <Eintrag key="skalierung">
        <FormRow label="Skalierung" group>
          {#snippet children()}<Segmented options={AUSWAHL.skalierung} value={w.skalierung} label="Skalierung" onchange={(v) => e.setze('skalierung', v)} />{/snippet}
        </FormRow>
      </Eintrag>
      {#if w.aufloesung !== '2560x1440'}
        <Alert tone="hinweis" icon="circle-info" compact>Bei einer anderen Auflösung ordnen sich offene Fenster neu an; Texte können unscharf wirken.</Alert>
      {/if}
    </div>
    <Bildschirm aufloesung={w.aufloesung} rate={w.rate} skalierung={w.skalierung} helligkeit={w.helligkeit} nacht={w.nachtmodus} waerme={w.waerme} />
  </div>
</FormTable>

<FormTable title="Helligkeit" labelWidth="breit" gap="dialog" line>
  <Eintrag key="autoHelligkeit">
    <FormRow label="Automatisch" group>
      {#snippet children()}<Switch label="Helligkeit nach Umgebungslicht" checked={w.autoHelligkeit} onchange={(v) => e.setze('autoHelligkeit', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="helligkeit">
    <SliderRow
      label="Helligkeit"
      value={w.helligkeit}
      min={0}
      max={100}
      vorgabe={70}
      unit="%"
      track="helligkeit"
     
      disabled={w.autoHelligkeit}
      reason="Wird nach dem Umgebungslicht geregelt: erst Automatisch ausschalten"
      onchange={(v) => e.setze('helligkeit', v)}
    />
  </Eintrag>
</FormTable>

<FormTable title="Nachtmodus" labelWidth="breit" gap="dialog" line>
  <Eintrag key="nachtmodus">
    <FormRow label="Nachtmodus" group>
      {#snippet children()}<Switch label="Abends wärmere Farben" checked={w.nachtmodus} onchange={(v) => e.setze('nachtmodus', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="waerme">
    <SliderRow
      label="Farbwärme"
      value={w.waerme}
      min={0}
      max={100}
      vorgabe={40}
      unit="%"
      track="waerme"
     
      disabled={!w.nachtmodus}
      reason="Erst den Nachtmodus einschalten"
      onchange={(v) => e.setze('waerme', v)}
    />
  </Eintrag>
  <Eintrag key="zeitplan">
    <FormRow label="Zeitplan">
      {#snippet children({ id })}
        <Select {id} size="md" width="b200" value={w.zeitplan} options={AUSWAHL.zeitplan} disabled={!w.nachtmodus} reason="Erst den Nachtmodus einschalten" onchange={(v) => e.setze('zeitplan', v)} />
      {/snippet}
    </FormRow>
  </Eintrag>
</FormTable>
