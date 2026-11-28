<script>
  // kiste/gaming-session - Band der laufenden Sitzung (Band der Vorlage, Ton Messing wie "neue Fassung"): Spiel, die
  // Uhr in Tabellenziffern und Beenden; Beenden bucht die Zeit auf das Spiel (Meldung mit Rückgängig). Steht am
  // Telefon unter dem Kopf, am Tablet und Rechner über dem Inhalt. Ohne Sitzung zeigt es nichts.
  import { Banner, Button } from '@designkatalog/kiste';
  import { clock, shelf } from '../lib/store.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const game = $derived(shelf.session ? shelf.game(shelf.session.game) : undefined);
</script>

{#if shelf.session && game}
  <div data-el="kiste/gaming-session" class={['min-w-0', className]}>
    <Banner tone="fassung" icon="gamepad">
      <span class="min-w-0 ki-umbruch">
        Sitzung läuft: <a href={hrefFor('spiel', game.id)} class="font-semibold text-inherit underline">{game.title}</a>
        <b class="ml-1 font-ki-code font-semibold whitespace-nowrap ki-zahl">{clock(shelf.session.secs)}</b>
      </span>
      {#snippet action()}<Button size="sm" icon="stop" onclick={() => shelf.stop()}>Beenden</Button>{/snippet}
    </Banner>
  </div>
{/if}
