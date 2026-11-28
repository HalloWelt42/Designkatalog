<script>
  // Startansicht der Spielhalle. Rechner: Inhalt links, klebende Seitenleiste rechts (Spielerkarte, Freunde).
  // Tablet und Telefon: Spielerstreifen oben, Weiterspielen, Freunde ausklappbar, Bibliothek,
  // Rangliste und Erfolge (Tablet nebeneinander). section meldet den Bereich im Blick an die untere Leiste.
  import { Container, Button } from '@designkatalog/mirage';
  import PlayerCard from '../parts/PlayerCard.svelte';
  import ContinueHero from '../parts/ContinueHero.svelte';
  import FriendsPanel from '../parts/FriendsPanel.svelte';
  import Library from '../parts/Library.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';
  import Achievements from '../parts/Achievements.svelte';
  import { continueGame, recentAchievements } from '../data.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ section?: string, friendsOpen?: boolean }} */
  let { section = $bindable('start'), friendsOpen = $bindable(false) } = $props();

  const SECTIONS = ['start', 'freunde', 'bibliothek', 'rangliste'];

  // Bereich im Blick: der oberste Abschnitt, der die obere Hälfte des Fensters berührt
  $effect(() => {
    const targets = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id);
        section = SECTIONS.find((id) => visible.has(id)) ?? section;
      },
      { rootMargin: '-80px 0px -50% 0px' },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  });
</script>

<Container class="pt-2 pb-36 lg:pb-20">
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
    <div id="start" class="flex min-w-0 scroll-mt-24 flex-col gap-5">
      <PlayerCard compact class="lg:hidden" />
      <ContinueHero game={continueGame} />
      <FriendsPanel collapsible bind:open={friendsOpen} class="lg:hidden" />
      <Library class="mt-5" />
      <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Leaderboard />
        <Achievements items={recentAchievements} title="Zuletzt erreicht" showGame>
          {#snippet footer()}
            <Button variant="text" href={href('spiel', continueGame.id, 'erfolge')} arrow>Alle Erfolge in {continueGame.title}</Button>
          {/snippet}
        </Achievements>
      </div>
    </div>

    <aside class="hidden lg:block" aria-label="Spieler und Freunde">
      <div class="sticky top-24 flex flex-col gap-5">
        <PlayerCard />
        <FriendsPanel id="freunde-seite" />
      </div>
    </aside>
  </div>
</Container>
