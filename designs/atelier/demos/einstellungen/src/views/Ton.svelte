<script>
  // Bereich Ton: Ausgabe (Gerät, Lautstärke, Balance, Ton aus, Testton mit echter Musik), Eingabe (Gerät, Pegel)
  // und Systemklänge. Lautstärke und Balance wirken auf einen laufenden Testton sofort.
  import { Button, FormRow, FormTable, Heading, Select, Slider, SliderRow, Switch, FieldMessage, QUIET } from '@designkatalog/atelier';
  import Eintrag from '../parts/Eintrag.svelte';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { testton } from '../lib/testton.svelte.js';
  import { AUSWAHL } from '../data.js';

  const w = $derived(e.werte);

  $effect(() => {
    const lautstaerke = w.tonStumm ? 0 : w.lautstaerke;
    testton.stelle({ lautstaerke, balance: w.balance });
  });
  $effect(() => () => testton.halt());

  const balanceText = $derived(w.balance === 0 ? 'Mitte' : w.balance < 0 ? `${-w.balance} links` : `${w.balance} rechts`);
</script>

<Heading level={1} icon="volume-high">Ton</Heading>
<p class={QUIET}>Ausgabe und Eingabe des Rechners. Der Testton spielt vier Sekunden Musik mit der gewählten Lautstärke.</p>

<FormTable title="Ausgabe" labelWidth="breit" gap="dialog" line>
  <Eintrag key="ausgabe">
    <FormRow label="Ausgabegerät">
      {#snippet children({ id })}<Select {id} size="md" width="b200" value={w.ausgabe} options={AUSWAHL.ausgabe} onchange={(v) => e.setze('ausgabe', v)} />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="lautstaerke">
    <SliderRow label="Lautstärke" value={w.lautstaerke} min={0} max={100} vorgabe={55} unit="%" disabled={w.tonStumm} reason="Ton ist aus: erst Ton aus abschalten" onchange={(v) => e.setze('lautstaerke', v)} />
  </Eintrag>
  <Eintrag key="balance">
    <FormRow label="Balance" group>
      {#snippet children()}
        <span class="text-at-einheit text-at-text-3">L</span>
        <span class="min-w-0 flex-1"><Slider label="Balance" value={w.balance} min={-50} max={50} vorgabe={0} onchange={(v) => e.setze('balance', v)} /></span>
        <span class="text-at-einheit text-at-text-3">R</span>
        <span class="w-[calc(4.5rem*var(--at-faktor))] font-at-zahl text-at-zahl whitespace-nowrap text-at-text-2">{balanceText}</span>
      {/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="tonStumm">
    <FormRow label="Ton aus" group>
      {#snippet children()}<Switch label="Ausgabe stumm schalten" checked={w.tonStumm} onchange={(v) => e.setze('tonStumm', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <FormRow label="Probe" group>
    {#snippet children()}
      <Button
        icon={testton.laeuft ? 'stop' : 'play'}
        disabled={w.tonStumm}
        reason="Ton ist aus: erst Ton aus abschalten"
        onclick={() => (testton.laeuft ? testton.halt() : testton.spiele({ lautstaerke: w.lautstaerke, balance: w.balance, stumm: w.tonStumm }))}
      >{testton.laeuft ? 'Testton anhalten' : 'Testton abspielen'}</Button>
      {#if testton.laeuft}<span class={QUIET}>spielt Musik, {w.lautstaerke} %, Balance {balanceText}</span>{/if}
      {#if testton.fehler}<FieldMessage text={testton.fehler} tone="warn" />{/if}
    {/snippet}
  </FormRow>
</FormTable>

<FormTable title="Eingabe" labelWidth="breit" gap="dialog" line>
  <Eintrag key="eingang">
    <FormRow label="Eingabegerät">
      {#snippet children({ id })}<Select {id} size="md" width="b200" value={w.eingang} options={AUSWAHL.eingang} onchange={(v) => e.setze('eingang', v)} />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="eingangspegel">
    <SliderRow label="Eingangspegel" value={w.eingangspegel} min={0} max={100} vorgabe={60} unit="%" onchange={(v) => e.setze('eingangspegel', v)} />
  </Eintrag>
</FormTable>

<FormTable title="Klänge" labelWidth="breit" gap="dialog" line>
  <Eintrag key="systemklaenge">
    <FormRow label="Systemklänge" group>
      {#snippet children()}<Switch label="Klänge bei Hinweisen" checked={w.systemklaenge} onchange={(v) => e.setze('systemklaenge', v)} state />{/snippet}
    </FormRow>
  </Eintrag>
  <Eintrag key="warnton">
    <FormRow label="Warnton">
      {#snippet children({ id })}
        <Select {id} size="md" width="b150" value={w.warnton} options={AUSWAHL.warnton} disabled={!w.systemklaenge} reason="Erst die Systemklänge einschalten" onchange={(v) => e.setze('warnton', v)} />
      {/snippet}
    </FormRow>
  </Eintrag>
</FormTable>
