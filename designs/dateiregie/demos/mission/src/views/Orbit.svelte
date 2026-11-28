<script>
  // Bahn: Bahnansicht mit Legende, Bahnelemente und das Ziel als Bild. Die gewählte Phase (Seitenleiste, am Telefon die
  // Schrittfolge hier) steht als Hinweis über der Bahn.
  import { TitleRow, Panel, DescriptionList, Figure, Alert, Stepper } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import OrbitView from '../parts/OrbitView.svelte';
  import { orbit, phases } from '../data.js';
  import { currentPhase, phaseSteps } from '../lib/control.svelte.js';
  import { href, navigate } from '../lib/router.svelte.js';

  /** @type {{ id: string, phone?: boolean }} */
  let { id, phone = false } = $props();

  const running = $derived(currentPhase());
  const shown = $derived(phases.find((p) => p.id === id && phases.indexOf(p) <= running.index) ?? running.phase);
  const past = $derived(phases.indexOf(shown) < running.index);
  const target = bildFuer('mission');
</script>

<TitleRow title="Bahn" text="Lage der Sonde auf der Transferbahn und die Elemente der Bahn." />

{#if phone}
  <Panel title="Phasen" icon="list-ol">
    <Stepper steps={phaseSteps()} current={shown.id} label="Phasen der Mission" onselect={(p) => navigate(href('bahn', p))} />
  </Panel>
{/if}

<Alert tone={past ? 'gut' : 'info'} title="Phase {shown.label}:">{shown.text} {past ? 'Abgeschlossen.' : `${Math.floor(running.share)} % der Phase sind vorbei.`}</Alert>

<div class="@container min-w-0">
  <div class="grid items-start gap-3 @min-[52rem]:grid-cols-[minmax(0,1fr)_20rem]">
    <Panel title="Transferbahn" icon="route">
      <OrbitView />
    </Panel>
    <div class="grid content-start gap-3 @min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-1">
      <Panel title="Bahnelemente" icon="compass-drafting">
        <DescriptionList items={orbit} />
      </Panel>
      <Figure caption="Ziel der Mission: die Mondbahn." source="Aufnahme der Bordkamera, nachbearbeitet" ratio="photo">
        {#snippet cover()}<Bild bild={target} />{/snippet}
      </Figure>
    </div>
  </div>
</div>
