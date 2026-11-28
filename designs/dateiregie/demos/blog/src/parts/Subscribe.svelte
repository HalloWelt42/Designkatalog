<script>
  // dateiregie/blog-subscribe - Bezug neuer Beiträge: Schalter, Häufigkeit als Optionsgruppe und Schlagworte als
  // Haken; Speichern übernimmt die Wahl in die Sitzung (nichts wird gesendet), Abbrechen verwirft sie.
  // Steht am Rechner und Tablet in einem Fenster, am Telefon in einer Tafel von unten.
  import { Switch, RadioGroup, CheckLabel, Button, FormTable, FormRow, Alert } from '@designkatalog/dateiregie';
  import { tags } from '../posts.js';
  import { subscription } from '../lib/state.svelte.js';

  /** @type {{ phone?: boolean, onsave: (active: boolean) => void, oncancel: () => void }} */
  let { phone = false, onsave, oncancel } = $props();

  let active = $state(subscription.active || true);
  let often = $state(subscription.weekly ? 'woche' : 'sofort');
  let chosen = $state(/** @type {string[]} */ ([...subscription.tags]));

  /** @param {string} tag @param {boolean} on */
  function pick(tag, on) {
    chosen = on ? [...chosen, tag] : chosen.filter((t) => t !== tag);
  }
  function save() {
    subscription.active = active;
    subscription.weekly = often === 'woche';
    subscription.tags = chosen;
    onsave(active);
  }
</script>

<div data-el="dateiregie/blog-subscribe" class="grid gap-4">
  <Alert tone="info">Hinweise erscheinen hier im Notizbuch. Es wird nichts gesendet und keine Adresse gebraucht.</Alert>
  <FormTable label="Bezug neuer Beiträge">
    <FormRow label="Bezug" labelAs="span">
      {#snippet children()}<Switch bind:checked={active}>{active ? 'Neue Beiträge melden' : 'Aus'}</Switch>{/snippet}
    </FormRow>
    <FormRow label="Häufigkeit" labelAs="span" top>
      {#snippet children()}
        <RadioGroup
          label="Häufigkeit"
          bind:value={often}
          disabled={!active}
          options={[
            { value: 'sofort', label: 'Sofort', help: 'Ein Hinweis je neuem Beitrag' },
            { value: 'woche', label: 'Wöchentlich', help: 'Eine Übersicht am Montag' },
          ]}
        />
      {/snippet}
    </FormRow>
    <FormRow label="Schlagworte" labelAs="span" top help={chosen.length ? `${chosen.length} gewählt` : 'Ohne Wahl gelten alle Schlagworte.'}>
      {#snippet children()}
        <div class="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-x-3 gap-y-1">
          {#each tags as t (t)}
            <CheckLabel checked={chosen.includes(t)} disabled={!active} onchange={(on) => pick(t, on)} class={phone ? 'min-h-dr-h3' : ''}>{t}</CheckLabel>
          {/each}
        </div>
      {/snippet}
    </FormRow>
  </FormTable>
  <div class="flex flex-wrap justify-end gap-2">
    <Button size={phone ? 'lg' : 'md'} onclick={oncancel}>Abbrechen</Button>
    <Button variant="primary" icon="bell" size={phone ? 'lg' : 'md'} onclick={save}>Speichern</Button>
  </div>
</div>
