<script>
  // Schlagworte: je Thema eine Zeile mit Erscheinungsbild im Farbton, Zahl der Beiträge und dem neuesten Titel; ein
  // Druck filtert die Startansicht.
  import { EntryList, EntryRow, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { tags, postsWithTag, styleOf } from '../posts.js';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
</script>

{#if phone}
  <div class="grid gap-1"><Heading level={1}>Schlagworte</Heading><Lead><b>{tags.length}</b> Themen im Notizbuch</Lead></div>
{/if}
<EntryList variant={phone ? 'zeilen' : 'kompakt'} label="Schlagworte">
  {#each tags as tag (tag)}
    {@const list = postsWithTag(tag)}
    <EntryRow
      name={tag}
      icon={styleOf(tag).icon}
      tone={styleOf(tag).tone}
      sub="{list.length} {list.length === 1 ? 'Beitrag' : 'Beiträge'} · zuletzt {list[0]?.title ?? ''}"
      href={href({ tag })}
    />
  {/each}
</EntryList>
