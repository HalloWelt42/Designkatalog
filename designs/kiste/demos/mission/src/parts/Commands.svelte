<script>
  // kiste/mission-commands - Befehle des Leitstands: alltägliche Befehle als Knöpfe (gesperrt mit sichtbarem Grund,
  // wenn sie gerade nichts bewirken), darunter abgesetzt der folgenreiche Befehl "Bahnkorrektur 2 abbrechen" mit
  // seiner Folge in Worten und dem Halten-Knopf "Halten zum Abbrechen". Jeder Befehl schreibt ins Protokoll und meldet
  // sich mit Rückgängig.
  import { Panel, Button, HoldButton, ButtonGroup, Divider, Icon } from '@designkatalog/kiste';
  import { ctrl, startJob, coolDown, abortBurn } from '../lib/control.svelte.js';

  /** @type {{ bare?: boolean }} */
  let { bare = false } = $props();

  const backup = $derived(ctrl.jobs.find((j) => j.id === 'j1'));
  const prep = $derived(ctrl.jobs.find((j) => j.id === 'j2'));
  const burn = $derived(ctrl.events.find((e) => e.id === 'e1'));
</script>

{#snippet content()}
  <div data-el="kiste/mission-commands" class="grid grid-cols-[minmax(0,1fr)] gap-4">
    <ButtonGroup layout="column" label="Befehle">
      <Button icon="floppy-disk" block disabled={backup?.state === 'laeuft'} reason="Sicherung läuft schon" onclick={() => startJob('j1')}>Telemetrie sichern</Button>
      <Button
        icon="route"
        block
        disabled={prep?.state !== 'wartet' || burn?.cancelled}
        reason={burn?.cancelled ? 'Bahnkorrektur abgebrochen' : prep?.state === 'laeuft' ? 'Vorbereitung läuft' : 'Schon vorbereitet'}
        onclick={() => startJob('j2')}>Bahnkorrektur freigeben</Button
      >
      <Button icon="snowflake" block disabled={!!ctrl.cooling} reason="Kühlung ist schon erhöht" onclick={coolDown}>Kühlung erhöhen</Button>
    </ButtonGroup>
    <Divider label="Folgenreich" />
    <div class="grid grid-cols-[minmax(0,1fr)] gap-2">
      <p class="flex items-start gap-2 text-ki-klein text-ki-tinte-weich">
        <Icon name="triangle-exclamation" class="mt-0.5 text-ki-gefahr" />
        <span><strong class="font-semibold text-ki-tinte">Bahnkorrektur 2 abbrechen.</strong> Der Termin entfällt, die Bahn muss neu geplant werden.</span>
      </p>
      <HoldButton label="Halten zum Abbrechen" holdingLabel="Weiter halten" block disabled={!!burn?.cancelled} reason="Schon abgebrochen" onconfirm={abortBurn} />
    </div>
  </div>
{/snippet}

{#if bare}
  {@render content()}
{:else}
  <Panel title="Befehle">{@render content()}</Panel>
{/if}
