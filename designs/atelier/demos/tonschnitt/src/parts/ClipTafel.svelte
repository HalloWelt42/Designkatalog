<script>
  // Inhalt der Tafel "Clip" und "Projekt": Eigenschaften des gewählten Clips (Name, Spur, Beginn, Verstärkung, Ein- und
  // Ausblenden) mit Befehlen Teilen und Löschen; Angaben zum Projekt. Jede Änderung geht über das Projekt und steht im
  // Verlauf (Ziehen an einem Regler ist ein Schritt).
  import { Button, DescriptionList, FormRow, Inspector, NumberField, Select, SliderRow, TextInput, QUIET } from '@designkatalog/atelier';
  import { projekt } from '../lib/projekt.svelte.js';
  import { AUFNAHME, DAUER, FORMAT, QUELLEN, datei, zeitText } from '../data.js';
  import { ausgabe } from '../lib/ton.svelte.js';

  /** @type {{ ansicht: string }} */
  let { ansicht } = $props();

  const g = $derived(projekt.gewaehlt);
  const spurOptionen = $derived(projekt.spuren.map((s) => ({ value: s.id, label: s.name })));
  const takte = $derived(Math.ceil(DAUER / projekt.takt));
</script>

{#if ansicht === 'projekt'}
  <DescriptionList
    items={[
      { term: 'Datei', value: datei },
      { term: 'Format', value: `${FORMAT.rate} kHz, ${FORMAT.bits} Bit, Stereo` },
      { term: 'Länge', value: zeitText(DAUER, false), numeric: true },
      { term: 'Tempo', value: projekt.tempo, unit: 'BPM', numeric: true },
      { term: 'Takte', value: takte, numeric: true },
      { term: 'Spuren', value: projekt.spuren.length, numeric: true },
      { term: 'Clips', value: projekt.anzahlClips, numeric: true },
      { term: 'Musik', value: `${ausgabe.titel || QUELLEN.musik.name}, ${zeitText(AUFNAHME.dauer, false)}` },
    ]}
  />
  <p class={QUIET}>Nur die Spur Musik spielt hörbaren Ton; die übrigen Spuren sind stumme Beispiele mit Pegeln.</p>
{:else if g}
  <Inspector title="Clip: {g.clip.name}" icon="wave-square">
    <FormRow label="Name">
      {#snippet children({ id })}
        <TextInput {id} size="sm" value={g.clip.name} onchange={(v) => projekt.setzeClip('name', v.trim() || g.clip.name)} />
      {/snippet}
    </FormRow>
    <FormRow label="Spur">
      {#snippet children({ id })}
        <Select {id} value={g.spur.id} options={spurOptionen} onchange={(v) => projekt.clipAufSpur(v)} />
      {/snippet}
    </FormRow>
    <FormRow label="Beginn" group>
      {#snippet children()}
        <NumberField label="Beginn" showLabel={false} value={g.clip.start} unit="s" min={0} max={DAUER - g.clip.length} step={0.1} width="b70" onchange={(v) => projekt.setzeClip('start', v)} />
        <span class="font-at-zahl text-at-einheit text-at-text-3 whitespace-nowrap">Länge {zeitText(g.clip.length)}</span>
      {/snippet}
    </FormRow>
    <SliderRow label="Verstärkung" value={g.clip.gain} min={-24} max={12} step={0.5} vorgabe={0} unit="dB" onchange={(v) => projekt.setzeClip('gain', v)} />
    <SliderRow label="Einblenden" value={g.clip.fadeIn} min={0} max={Math.min(30, g.clip.length / 2)} step={0.5} vorgabe={0} unit="s" onchange={(v) => projekt.setzeClip('fadeIn', v)} />
    <SliderRow label="Ausblenden" value={g.clip.fadeOut} min={0} max={Math.min(30, g.clip.length / 2)} step={0.5} vorgabe={0} unit="s" onchange={(v) => projekt.setzeClip('fadeOut', v)} />
    {#snippet actions()}
      <Button size="sm" icon="scissors" disabled={!!projekt.grund.teilen} reason={projekt.grund.teilen ?? undefined} onclick={() => projekt.teilen()}>Teilen</Button>
      <Button size="sm" variant="danger" icon="trash-can" onclick={() => projekt.clipLoeschen()}>Löschen</Button>
    {/snippet}
  </Inspector>
{:else}
  <Inspector title="Clip" icon="wave-square" empty="Kein Clip gewählt. Einen Clip in der Zeitleiste anklicken." />
{/if}
