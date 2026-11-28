<script>
  // Bereich Netzwerk: Verbindungen mit Zustand, Funknetz ein und aus, Rechnername mit Prüfung und die Adresse
  // automatisch oder von Hand (Felder gesperrt mit Grund, solange automatisch; Prüfung der Schreibweise).
  import { Alert, FormRow, FormTable, Heading, ListGroup, RadioGroup, StatusDot, Switch, TextInput, QUIET } from '@designkatalog/atelier';
  import Eintrag from '../parts/Eintrag.svelte';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { AUSWAHL } from '../data.js';

  const w = $derived(e.werte);
  const NAME = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  const IP = /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;

  // Entwürfe der Textfelder: übernommen wird nur, was die Prüfung besteht
  let name = $state(e.werte.rechnername);
  let ip = $state({ ipAdresse: e.werte.ipAdresse, ipMaske: e.werte.ipMaske, ipRouter: e.werte.ipRouter });
  $effect(() => {
    name = w.rechnername;
  });
  $effect(() => {
    ip = { ipAdresse: w.ipAdresse, ipMaske: w.ipMaske, ipRouter: w.ipRouter };
  });

  const nameFehler = $derived(NAME.test(name) ? '' : 'Nur Kleinbuchstaben, Ziffern und Bindestrich, nicht am Rand, höchstens 63 Zeichen. Der alte Name bleibt, bis es passt.');
  /** @param {'ipAdresse' | 'ipMaske' | 'ipRouter'} k */
  const ipFehler = (k) => (IP.test(ip[k]) ? '' : 'Vier Zahlen von 0 bis 255 mit Punkt, etwa 192.0.2.24');
  const manuell = $derived(w.ipModus === 'manuell');
  const grundAuto = 'Wird vom Router vergeben: erst "Von Hand" wählen';

  const verbindungen = $derived([
    { id: 'kabel', label: 'Kabel', icon: 'ethernet', meta: 'verbunden', sub: `1 Gbit/s · ${w.ipAdresse}` },
    { id: 'funk', label: 'Funknetz', icon: 'wifi', meta: w.funk ? 'verbunden' : 'aus', sub: w.funk ? 'Werkstatt, 5 GHz, Signal gut' : 'eingeschaltet sucht es bekannte Netze', muted: !w.funk },
  ]);
</script>

<Heading level={1} icon="network-wired">Netzwerk</Heading>
<p class={QUIET}>
  <StatusDot tone="gut">Verbunden über Kabel</StatusDot>{#if w.funk}<span> · </span><StatusDot tone="gut">Funknetz Werkstatt</StatusDot>{/if}
</p>

<FormTable title="Verbindungen" labelWidth="breit" gap="dialog" line>
  <ListGroup items={verbindungen} label="Verbindungen" />
  <Eintrag key="funk">
    <FormRow label="Funknetz" group>
      {#snippet children()}<Switch label="Funknetz verwenden" checked={w.funk} onchange={(v) => e.setze('funk', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="rechnername">
    <FormRow label="Rechnername" error={nameFehler} help="So erscheint der Rechner im Netz.">
      {#snippet children({ id, describedby, invalid })}
        <TextInput {id} {describedby} error={invalid} width="b200" bind:value={name} oninput={(v) => NAME.test(v) && e.setze('rechnername', v)} />
        <span class="font-at-zahl text-at-zahl text-at-text-3 whitespace-nowrap">{w.rechnername}.lan</span>
      {/snippet}
    </FormRow>
  </Eintrag>
</FormTable>

<FormTable title="Adresse" labelWidth="breit" gap="dialog" line>
  <Eintrag key="ipModus">
    <FormRow label="Adresse beziehen" group align="start">
      {#snippet children()}<RadioGroup label="Adresse beziehen" options={AUSWAHL.ipModus} value={w.ipModus} orientation="horizontal" onchange={(v) => e.setze('ipModus', v)} />{/snippet}
    </FormRow>
  </Eintrag>
  {#each [['ipAdresse', 'Adresse'], ['ipMaske', 'Teilnetzmaske'], ['ipRouter', 'Router']] as [k, label] (k)}
    {@const key = k}
    <Eintrag {key}>
      <FormRow {label} error={manuell ? ipFehler(key) : undefined}>
        {#snippet children({ id, describedby, invalid })}
          <TextInput {id} {describedby} numeric width="b150" error={invalid} bind:value={ip[key]} disabled={!manuell} reason={grundAuto} oninput={(v) => IP.test(v) && e.setze(key, v)} />
        {/snippet}
      </FormRow>
    </Eintrag>
  {/each}
  {#if manuell}
    <Alert tone="warn" compact>Falsche Angaben trennen die Verbindung. Zurück kommt sie über "Automatisch" oder die Liste der Änderungen.</Alert>
  {/if}
  <Eintrag key="proxy">
    <FormRow label="Proxy" group>
      {#snippet children()}<Switch label="Proxy verwenden" checked={w.proxy} onchange={(v) => e.setze('proxy', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
</FormTable>
