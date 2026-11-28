<script>
  // Ressorts im Überblick: je Ressort eine Zeile mit Erscheinungsbild im Farbton, Zahl der Meldungen und der neuesten.
  import { EntryList, EntryRow, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { sections, inSection, styleOf } from '../stories.js';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
</script>

{#if phone}
  <div class="grid gap-1"><Heading level={1}>Ressorts</Heading><Lead><b>{sections.length}</b> Bereiche der Ausgabe</Lead></div>
{/if}
<EntryList variant={phone ? 'zeilen' : 'kompakt'} label="Ressorts">
  {#each sections as section (section)}
    {@const list = inSection(section)}
    <EntryRow name={section} icon={styleOf(section).icon} tone={styleOf(section).tone} sub="{list.length} {list.length === 1 ? 'Meldung' : 'Meldungen'} · {list[0]?.time ?? ''}" href={href({ seite: 'ressort', id: section })} />
  {/each}
</EntryList>
