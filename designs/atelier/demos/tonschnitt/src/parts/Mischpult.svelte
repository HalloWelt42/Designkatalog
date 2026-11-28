<script>
  // Mischpult der Tafelspalte: je Spur ein Kanalzug, rechts fest die Summe mit Linie davor. Reicht die Breite der
  // Tafel nicht (viele Spuren, große Schrift), rollen die Spurkanäle waagrecht, die Summe bleibt stehen.
  import { SCROLLBARS } from '@designkatalog/atelier';
  import Kanalzug from './Kanalzug.svelte';
  import { projekt } from '../lib/projekt.svelte.js';
</script>

<div data-el="atelier/tonschnitt-mischpult" class="flex min-w-0 items-stretch">
  <div class={['flex min-w-0 flex-1 overflow-x-auto', SCROLLBARS]} role="group" aria-label="Spuren">
    {#each projekt.spuren as spur (spur.id)}
      <Kanalzug
        name={spur.name}
        fader={spur.fader}
        pan={spur.pan}
        mute={spur.mute}
        solo={spur.solo}
        gewaehlt={spur.id === projekt.spur?.id}
        pegel={projekt.pegel[spur.id]}
        spitze={projekt.spitze[spur.id]}
        onfader={(v) => projekt.setzeSpur(spur, 'fader', v)}
        onpan={(v) => projekt.setzeSpur(spur, 'pan', v)}
        onmute={(v) => projekt.setzeSpur(spur, 'mute', v)}
        onsolo={(v) => projekt.setzeSpur(spur, 'solo', v)}
        onreset={() => projekt.spitzeZurueck(spur.id)}
      />
    {/each}
  </div>
  <div class="flex flex-none shadow-[-1px_0_0_var(--at-rand)]">
    <Kanalzug
      name="Summe"
      summe
      fader={projekt.summe}
      pegel={projekt.pegel.summe}
      spitze={projekt.spitze.summe}
      onfader={(v) => (projekt.summe = v)}
      onreset={() => projekt.spitzeZurueck('summe')}
    />
  </div>
</div>
