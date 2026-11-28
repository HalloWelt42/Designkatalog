<script>
  // Bereich Tastatur: Wiederholung und Verzögerung als Reglerzeilen, ein Feld zum Ausprobieren und die Übersicht der
  // Tastenkürzel mit Suche.
  import { FormRow, FormTable, Heading, ShortcutList, SliderRow, TextInput, QUIET } from '@designkatalog/atelier';
  import Eintrag from '../parts/Eintrag.svelte';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { KUERZEL } from '../data.js';

  let probe = $state('');
</script>

<Heading level={1} icon="keyboard">Tastatur</Heading>
<p class={QUIET}>Wie schnell gehaltene Tasten wiederholen, und welche Kürzel das System kennt.</p>

<FormTable title="Tasten" labelWidth="breit" gap="dialog" line>
  <Eintrag key="wiederholrate">
    <SliderRow label="Tastenwiederholung" value={e.werte.wiederholrate} min={1} max={10} vorgabe={6} onchange={(v) => e.setze('wiederholrate', v)} />
  </Eintrag>
  <Eintrag key="verzoegerung">
    <SliderRow label="Verzögerung" value={e.werte.verzoegerung} min={1} max={6} vorgabe={3} onchange={(v) => e.setze('verzoegerung', v)} />
  </Eintrag>
  <FormRow label="Ausprobieren" help="Eine Taste gedrückt halten, um Wiederholung und Verzögerung zu prüfen.">
    {#snippet children({ id, describedby })}<TextInput {id} {describedby} bind:value={probe} placeholder="Hier tippen" />{/snippet}
  </FormRow>
</FormTable>

<section class="mt-at-l4 grid gap-at-l6 border-t border-at-rand-stark pt-at-l6" aria-label="Tastenkürzel">
  <Heading level={4}>Tastenkürzel</Heading>
  <ShortcutList groups={KUERZEL} />
</section>
