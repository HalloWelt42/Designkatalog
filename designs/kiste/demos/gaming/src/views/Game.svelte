<script>
  // Spiel als Detail (Vorgabe 5.7): Titelbild eingepasst, Spielzeit als Mengenblock mit Weiterspielen (verliehen:
  // Zurückbekommen, der Fuß nennt den Grund) und Erfolg eintragen, Fortschritt in Kapiteln, Verlauf der Sitzungen;
  // rechts (schmaler darunter) Wertung als vierstufige Marke, Eigenschaften, Verleih und Erfolge.
  import { Figure, Grid, Log, LogRow, Panel, Properties, QuantityBlock, Score, Section } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { coverOf, friendName, grade, hoursText, places, series } from '../data.js';
  import { clock, shelf } from '../lib/store.svelte.js';
  import Achievements from '../parts/Achievements.svelte';
  import ChapterProgress from '../parts/ChapterProgress.svelte';
  import Lending from '../parts/Lending.svelte';

  /** @type {{ game: import('../data.js').Game }} */
  let { game } = $props();

  let achieveOpen = $state(false);
  const running = $derived(shelf.session?.game === game.id);
  const g = $derived(grade(game.rating));
  const place = $derived(places.find((p) => p.id === game.place));
  const row = $derived(series.find((s) => s.id === game.series));
  const badge = $derived(
    game.lentTo
      ? { tone: /** @type {const} */ ('warn'), label: `bei ${friendName(game.lentTo)}`, icon: 'handshake' }
      : running
        ? { tone: /** @type {const} */ ('gut'), label: `läuft ${clock(shelf.session?.secs ?? 0)}`, icon: 'gamepad' }
        : game.progress >= 100
          ? { tone: /** @type {const} */ ('gut'), label: 'durchgespielt', icon: 'flag-checkered' }
          : undefined,
  );
  const props = $derived([
    { key: 'Genre', value: game.genre },
    { key: 'Spieler', value: game.players },
    { key: 'Ort', value: place?.label ?? '', note: row?.label },
    { key: 'Bewertung', value: `${game.rating.toLocaleString('de-DE')} von 5` },
    game.progress >= 100
      ? { key: 'Restzeit', value: 'keine, durchgespielt' }
      : { key: 'Restzeit', value: `etwa ${hoursText((game.hours / Math.max(1, game.progress)) * (100 - game.progress))} Std.`, computed: true, note: 'aus Spielzeit und Fortschritt' },
    { key: 'Code', value: game.code, note: 'steht auf dem Etikett der Hülle' },
  ]);
</script>

<Grid pattern="detail">
  <Figure ratio="video" caption="{game.title} · {game.tags.join(', ')}" credit={game.genre}>
    {#snippet cover()}<Bild bild={coverOf(game.id)} alt="Bild zu {game.title}" eager />{/snippet}
  </Figure>
  <QuantityBlock
    value={hoursText(game.hours)}
    unit="Stunden"
    detail="{game.sessions.length === 1 ? '1 Sitzung' : `${game.sessions.length} Sitzungen`} eingetragen · zuletzt {game.sessions[0]?.when ?? 'noch nie'}"
    {badge}
    buttons={[
      running
        ? { label: 'Sitzung beenden', icon: 'stop', primary: true, onclick: () => shelf.stop() }
        : game.lentTo
          ? { label: 'Zurückbekommen', icon: 'rotate-left', primary: true, onclick: () => shelf.giveBack(game.id) }
          : { label: 'Weiterspielen', icon: 'play', primary: true, onclick: () => shelf.start(game.id) },
      { label: 'Erfolg eintragen', icon: 'trophy', onclick: () => (achieveOpen = true) },
    ]}
    note={game.lentTo ? `Verliehen an ${friendName(game.lentTo)}, erst nach dem Zurückbekommen spielbar.` : 'Gebucht wird beim Beenden der Sitzung.'}
  />
  <ChapterProgress {game} />
  <Section title="Verlauf der Sitzungen" count="{game.sessions.length} Einträge">
    <Log label="Sitzungen von {game.title}">
      {#each game.sessions as session, i (session.when + i)}
        <LogRow level="gut" icon="gamepad" levelLabel="Gespielt" text={session.text} time={session.when} detail={session.who} />
      {/each}
    </Log>
  </Section>
  {#snippet side()}
    <Panel title="Wertung">
      <Score system="verarbeitung" stufe={g.stufe} word={g.word} label="Wertung {g.stufe} von 4: {g.word}" class="text-ki-gross" />
      <p class="text-ki-klein text-ki-tinte-leise">Vier Stufen aus der Bewertung {game.rating.toLocaleString('de-DE')} von 5; Stufe 1 ist die beste.</p>
    </Panel>
    <Panel title="Eigenschaften">
      <Properties items={props} label="Eigenschaften von {game.title}" />
    </Panel>
    <Lending {game} />
    <Achievements {game} bind:open={achieveOpen} />
  {/snippet}
</Grid>
