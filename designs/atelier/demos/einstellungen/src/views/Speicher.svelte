<script>
  // Bereich Speicher: Belegung als Balken mit Legende, Kennzahlen, Papierkorb (Frist gesperrt, solange er nicht
  // selbst leert) und temporäre Dateien entfernen mit Rückfrage am Fenster samt Folgenvorschau.
  import { Button, FormRow, FormTable, Heading, Select, SheetDialog, Stat, Switch, STAT_ROW, QUIET } from '@designkatalog/atelier';
  import Eintrag from '../parts/Eintrag.svelte';
  import Belegung from '../parts/Belegung.svelte';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { AUSWAHL, BELEGUNG, SPEICHER_GESAMT, TEMP_INHALT, gb } from '../data.js';

  let rueckfrage = $state(false);
  const teile = $derived(BELEGUNG.map((t) => (t.id === 'temp' && e.tempEntfernt ? { ...t, gb: 0 } : t)));
  const belegt = $derived(Math.round(teile.reduce((n, t) => n + t.gb, 0) * 10) / 10);
  const temp = BELEGUNG.find((t) => t.id === 'temp')?.gb ?? 0;
</script>

<Heading level={1} icon="hard-drive">Speicher</Heading>
<p class={QUIET}>Eingebauter Speicher, {gb(SPEICHER_GESAMT)}.</p>

<FormTable title="Belegung" labelWidth="breit" gap="dialog" line>
  <Belegung {teile} gesamt={SPEICHER_GESAMT} />
  <div class={STAT_ROW}>
    <Stat label="Belegt" value={belegt.toLocaleString('de-DE')} unit="GB" />
    <Stat label="Frei" value={(Math.round((SPEICHER_GESAMT - belegt) * 10) / 10).toLocaleString('de-DE')} unit="GB" tone="gut" />
    <Stat label="Gesamt" value={SPEICHER_GESAMT.toLocaleString('de-DE')} unit="GB" />
  </div>
</FormTable>

<FormTable title="Aufräumen" labelWidth="breit" gap="dialog" line>
  <Eintrag key="papierkorbLeeren">
    <FormRow label="Papierkorb" group>
      {#snippet children()}<Switch label="Selbst leeren" checked={e.werte.papierkorbLeeren} onchange={(v) => e.setze('papierkorbLeeren', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="papierkorbFrist">
    <FormRow label="Leeren">
      {#snippet children({ id })}
        <Select {id} size="md" width="b150" value={e.werte.papierkorbFrist} options={AUSWAHL.papierkorbFrist} disabled={!e.werte.papierkorbLeeren} reason="Erst Selbst leeren einschalten" onchange={(v) => e.setze('papierkorbFrist', v)} />
      {/snippet}
    </FormRow>
  </Eintrag>
  <FormRow label="Temporär" group>
    {#snippet children()}
      <Button icon="broom" disabled={e.tempEntfernt} reason="Keine temporären Dateien mehr" onclick={() => (rueckfrage = true)}>Temporäre Dateien entfernen …</Button>
      <span class="font-at-zahl text-at-zahl text-at-text-3">{gb(e.tempEntfernt ? 0 : temp)}</span>
    {/snippet}
  </FormRow>
</FormTable>

<SheetDialog
  bind:open={rueckfrage}
  title="Temporäre Dateien entfernen?"
  message="{gb(temp)} werden entfernt: Zwischenspeicher, alte Protokolle und Vorschaubilder. Programme legen sie bei Bedarf neu an."
  items={TEMP_INHALT}
  confirmLabel="{gb(temp)} entfernen"
  onconfirm={() => {
    e.tempEntfernt = true;
    e.melde(`${gb(temp)} temporäre Dateien entfernt.`);
  }}
/>
