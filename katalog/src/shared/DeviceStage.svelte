<script>
  // Gerätebühne: die Gerätrahmen des Bereichs in Metalloptik, als CSS gezeichnet (Vorbild: Gerätebild der Wetterwarte).
  // Welche Rahmen wo stehen, sagt die Szene zu den Geräten des Designs (geraete/szenen.js, Geräte aus tools/bereiche.json):
  // für Webdesigns Notebook und Telefon, für Desktop der Monitor allein. In den Bildschirmen läuft die echte Seite des
  // Designs als eingebettete, verkleinerte Ansicht, also immer der aktuelle Stand, hell oder dunkel, ohne gebaute Bilder.
  // Die Bühne hat die feste Größe ihrer Szene und wird als Ganzes auf die verfügbare Fläche skaliert, damit Geräte,
  // Rahmen und Inhalt nie auseinanderlaufen oder abgeschnitten werden.
  import { szeneFuer } from './geraete/szenen.js';

  /**
   * @type {{
   *   src: string,            // Adresse der Seite (ohne Parameter)
   *   geraete: Array<{ id: string, title: string }>, // Geräte des Bereichs (bereich.js), daraus die Szene
   *   theme?: 'light' | 'dark' | null, // erzwungenes Erscheinungsbild, sonst das des Katalogs
   *   title: string,
   *   lazy?: boolean,
   * }}
   */
  let { src, geraete, theme = null, title, lazy = false } = $props();

  const szene = $derived(szeneFuer(geraete.map((g) => g.id)));
  const titelVon = (id) => geraete.find((g) => g.id === id)?.title ?? id;

  let boxW = $state(0);
  let boxH = $state(0);
  const scale = $derived(szene && boxW && boxH ? Math.min(boxW / szene.breite, boxH / szene.hoehe) : 0);

  const url = $derived(`${src}?aufnahme${theme ? `&thema=${theme}` : ''}`);
</script>

<div class="fit" bind:clientWidth={boxW} bind:clientHeight={boxH}>
  {#if szene && scale}
    <div class="buehne" style:width="{szene.breite}px" style:height="{szene.hoehe}px" style:transform="scale({scale})" aria-hidden="true">
      <span class="boden" style:left="{szene.boden.x}px" style:top="{szene.boden.y}px" style:width="{szene.boden.w}px" style:height="{szene.boden.h}px"></span>
      {#each szene.plaetze as platz (platz.geraet)}
        <div class="platz" style:left="{platz.x}px" style:top="{platz.y}px">
          <platz.rahmen {url} {lazy} title="{title} im {titelVon(platz.geraet)}" />
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  /* Fläche, auf die die Bühne passt; die Bühne steht mittig und wird nie beschnitten */
  .fit {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
  }
  .buehne {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    transform-origin: center;
  }
  .boden {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0));
    filter: blur(6px);
  }
  .platz {
    position: absolute;
  }
</style>
