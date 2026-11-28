<script>
  // Ressort: Titelzeile mit Symbol in der Kategoriefarbe, Kennzahlen und alle Meldungen als Karten.
  import { TitleRow, ActionBar, Section, Icon, Button, ART_TEXT } from '@designkatalog/dateiregie';
  import { inSection, todayIn, sectionInfoOf, sections } from '../stories.js';
  import { reading } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import StoryCards from '../parts/StoryCards.svelte';
  import { barLayout } from '../lib/screen.svelte.js';

  /** @type {{ name: string, layout: 'phone' | 'tablet' | 'desktop' }} */
  let { name, layout } = $props();
  const phone = $derived(layout === 'phone');
  const info = $derived(sectionInfoOf(name));
  const list = $derived(inSection(name));
  const next = $derived(sections[(sections.indexOf(name) + 1) % sections.length]);
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <TitleRow title={name} text={info.text}>
    <span data-art={info.art} class={['order-first text-dr-titel', ART_TEXT]}><Icon name={info.icon} /></span>
  </TitleRow>
  <ActionBar
    layout={barLayout()}
    stats={[
      { label: 'Heute', value: todayIn(name).length, tone: 'akzent' },
      { label: 'Gestern', value: list.length - todayIn(name).length },
      { label: 'Gelesen', value: list.filter((s) => reading.read.includes(s.id)).length },
      { label: 'Gemerkt', value: list.filter((s) => reading.saved.includes(s.id)).length },
    ]}
  >
    {#snippet actions()}
      <Button size={phone ? 'lg' : 'md'} iconRight="arrow-right" href={href({ seite: 'ressort', id: next })}>{next}</Button>
    {/snippet}
  </ActionBar>
  <Section title="{list.length} Meldungen" icon="newspaper">
    <StoryCards items={list} {phone} />
  </Section>
</div>
