<script>
  // dateiregie/gaming-friends-view - Freunde: Titelzeile, am Telefon die Tafel Spielerin, Aktionsleiste mit online,
  // abwesend und eingeladen, Umschalter "Nur erreichbare" und die Freundesliste in einer Tafel.
  import { ActionBar, Panel, TitleRow, ToggleButton } from '@designkatalog/dateiregie';
  import { friends } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { invited } from '../lib/store.svelte.js';
  import Friends from '../parts/Friends.svelte';
  import PlayerCard from '../parts/PlayerCard.svelte';

  let onlyOnline = $state(false);
  const phone = $derived(layout.mode === 'phone');
</script>

<div data-el="dateiregie/gaming-friends-view" class="grid min-w-0 gap-4">
  <TitleRow title="Freunde" text="Wer gerade da ist, und wen du zur nächsten Runde einlädst." />
  {#if phone}<PlayerCard />{/if}
  <ActionBar
    layout={layout.bar}
    stats={[
      { label: 'Online', value: friends.filter((f) => f.status === 'online').length, tone: 'gut' },
      { label: 'Abwesend', value: friends.filter((f) => f.status === 'abwesend').length, tone: 'warn' },
      { label: 'Eingeladen', value: invited.ids.length, tone: 'akzent' },
    ]}
  >
    {#snippet actions()}
      <ToggleButton bind:pressed={onlyOnline} size={phone ? 'lg' : 'md'} icon="filter">Nur erreichbare</ToggleButton>
    {/snippet}
  </ActionBar>
  <Panel title="Freundesliste" icon="user-group">
    <Friends {onlyOnline} size={phone ? 'lg' : 'md'} />
  </Panel>
</div>
