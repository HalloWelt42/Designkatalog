<script>
  // dateiregie/mission-burn - Bahnkorrektur planen: Fenster mit Formtabelle für Schub (Regler in m/s), Richtung und
  // Start; darunter die Folge in Klartext (Brenndauer, Treibstoff danach). Planen setzt das Ereignis in den Ablaufplan.
  // Während der Countdown hält, ist Planen gesperrt und der Grund steht als Satz unter den Knöpfen.
  import { Dialog, Panel, FormTable, FormRow, Range, RadioGroup, Select, Alert, Button } from '@designkatalog/dateiregie';
  import { ctrl, planBurn, reading, metricById } from '../lib/control.svelte.js';

  /** @type {{ open?: boolean }} */
  let { open = $bindable(false) } = $props();

  let dv = $state(0.6);
  let direction = $state('vor');
  let lead = $state('600');

  const fuel = $derived(reading(metricById('fuel')));
  const seconds = $derived(Math.round(dv * 38));
  const after = $derived(Math.max(0, fuel.current - dv * 1.9));
  const directions = [
    { value: 'vor', label: 'Vorwärts', help: 'hebt den erdfernen Punkt an' },
    { value: 'rueck', label: 'Rückwärts', help: 'senkt den erdfernen Punkt' },
  ];
  const leads = [
    { value: '600', label: 'in 10 Minuten' },
    { value: '1800', label: 'in 30 Minuten' },
    { value: '3600', label: 'in 1 Stunde' },
  ];

  function submit() {
    planBurn({ dv, direction, lead: Number(lead) });
    open = false;
  }
</script>

<Dialog bind:open title="Bahnkorrektur planen" size="narrow">
  <div data-el="dateiregie/mission-burn" class="grid gap-4">
    <Panel title="Schub, Richtung und Start" icon="rocket">
      <FormTable label="Bahnkorrektur">
        <FormRow label="Schub" labelAs="span">
          {#snippet children()}<Range bind:value={dv} min={0.1} max={2} step={0.1} label="Schub in Metern je Sekunde" unit="m/s" format={(v) => v.toLocaleString('de-DE', { minimumFractionDigits: 1 })} />{/snippet}
        </FormRow>
        <FormRow label="Richtung" labelAs="span" top>
          {#snippet children()}<RadioGroup options={directions} bind:value={direction} label="Richtung" />{/snippet}
        </FormRow>
        <FormRow label="Start">
          {#snippet children({ id })}<Select {id} options={leads} bind:value={lead} />{/snippet}
        </FormRow>
      </FormTable>
    </Panel>
    <Alert tone="info">Brenndauer etwa <b class="dr-zahl">{seconds} s</b>, danach bleiben <b class="dr-zahl">{after.toLocaleString('de-DE', { maximumFractionDigits: 1 })} %</b> Treibstoff.</Alert>
  </div>
  {#snippet actions()}
    <Button onclick={() => (open = false)}>Abbrechen</Button>
    <Button variant="primary" icon="rocket" disabled={ctrl.holding} onclick={submit}>Bahnkorrektur planen</Button>
    {#if ctrl.holding}<p class="basis-full text-right text-dr-marke text-dr-text-2">Während der Countdown hält, lässt sich nichts planen.</p>{/if}
  {/snippet}
</Dialog>
