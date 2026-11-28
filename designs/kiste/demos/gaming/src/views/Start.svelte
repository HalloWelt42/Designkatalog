<script>
  // Startansicht: Titelbild, vier Kennzahl-Kacheln (Spiele, Stunden, Erfolge, Verliehen in Messing), Weiterspielen als
  // Karten mit Bild und Fortschritt, die Woche als Verlauf. Am Rechner rechts Rangliste und Freunde.
  import { EntryCard, Figure, Grid, History, Link, Panel, Section, Stat } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { coverOf, hoursText, week } from '../data.js';
  import { shelf } from '../lib/store.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Friends from '../parts/Friends.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';

  /** @type {{ withSide?: boolean }} */
  let { withSide = true } = $props();

  const going = $derived([...shelf.games].filter((g) => g.progress < 100).sort((a, b) => b.progress - a.progress).slice(0, 4));
  const done = $derived(shelf.achievements.filter((a) => a.done).length);
</script>

{#snippet main()}
  <Figure ratio="wide" caption="Das Spielregal im Haus: jedes Spiel mit Code, Ort und Stand, wer es gerade hat und wie weit es ist." credit="Regal">
    {#snippet cover()}<Bild bild={titelbild('kiste', 'gaming')} alt="Vogel aus Messing und Zahnrädern" eager />{/snippet}
  </Figure>
  <Grid cols={{ base: 2, '@xl': 4 }}>
    <Stat value={shelf.games.length} label="Spiele" icon="gamepad" href={hrefFor('bibliothek')} />
    <Stat value={hoursText(shelf.totalHours)} label="Stunden" icon="clock" href={hrefFor('bibliothek')} />
    <Stat value="{done}/{shelf.achievements.length}" label="Erfolge" icon="trophy" href={hrefFor('erfolge')} />
    <Stat value={shelf.lent.length} label="Verliehen" icon="handshake" tone={shelf.lent.length ? 'warn' : 'normal'} href={hrefFor('freunde')} />
  </Grid>
  <Section title="Weiterspielen" count="{going.length} angefangen">
    <Grid min={16}>
      {#each going as g (g.id)}
        <EntryCard
          name={g.title}
          sub="Kapitel {g.chapter + 1} von {g.chapters} · {g.genre}"
          icon={g.icon}
          tone={g.tone}
          code={g.code}
          amount={[{ value: g.progress, unit: '%' }]}
          href={hrefFor('spiel', g.id)}
          badge={g.lentTo ? { tone: 'warn', label: 'verliehen', icon: 'handshake' } : undefined}
        >
          {#snippet cover()}<Bild bild={coverOf(g.id)} alt="" eager />{/snippet}
        </EntryCard>
      {/each}
    </Grid>
  </Section>
  <Section title="Diese Woche" count="{week.length} Sitzungen">
    <History items={week} label="Sitzungen dieser Woche" />
  </Section>
{/snippet}

{#if withSide}
  <Grid pattern="detail">
    {@render main()}
    {#snippet side()}
      <Panel title="Rangliste">
        <Leaderboard dense />
        {#snippet footer()}<Link href={hrefFor('freunde')} iconRight="chevron-right">Ganze Rangliste</Link>{/snippet}
      </Panel>
      <Friends />
    {/snippet}
  </Grid>
{:else}
  {@render main()}
  <Leaderboard />
  <Friends />
{/if}
