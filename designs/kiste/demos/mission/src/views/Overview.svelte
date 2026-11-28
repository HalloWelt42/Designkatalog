<script>
  // Leitstand (Startansicht): oben die Nachtfläche mit Missionszeit, Abschnitten und Systemen, darunter die
  // Kennzahl-Kacheln der Messwerte (Warnung in Messing getönt), dann das jüngste Protokoll und die Bodenstationen;
  // Seitenspalte mit Befehlen, Steckbrief und Ziel. Schmal rückt die Seitenspalte unter den Hauptteil.
  import { Grid, Stat, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { ctrl, readings, warnings } from '../lib/control.svelte.js';
  import Console from '../parts/Console.svelte';
  import LogList from '../parts/LogList.svelte';
  import Commands from '../parts/Commands.svelte';
  import Stations from '../parts/Stations.svelte';
  import Brief from '../parts/Brief.svelte';

  /** @type {{ phone: boolean }} */
  let { phone } = $props();

  const values = $derived(readings());
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Leitstand</Heading>
    <Lead><b>{values.length}</b> Messwerte, <b>{warnings().length}</b> mit Warnung</Lead>
  </div>
{/if}

<Console />

<Grid cols={{ base: 1, '@xs': 2, '@2xl': 3 }} gap={3}>
  {#each values as m (m.id)}
    <Stat value="{m.text} {m.unit}" label={m.label} icon={m.status === 'gut' ? m.icon : 'hourglass-half'} tone={m.status === 'gut' ? 'normal' : 'warn'} href={href('telemetrie', m.id)} />
  {/each}
</Grid>

<Grid pattern="detail">
  <LogList items={ctrl.log.slice(0, 6)} title="Protokoll, jüngste Meldungen" more={href('protokoll')} />
  {#if !phone}<Stations />{/if}
  {#snippet side()}
    {#if !phone}<Commands />{/if}
    <Brief />
    <Brief variant="ziel" />
    {#if phone}<Stations />{/if}
  {/snippet}
</Grid>
